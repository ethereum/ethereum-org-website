/**
 * Mirrors Walletbeat ratings into src/data/wallets/walletbeat.json for every
 * wallet with a `walletbeat_slug`. Prints a markdown summary of what changed.
 *
 * Usage: tsx src/scripts/walletbeat-sync.ts [walletbeat checkout]
 * Without a checkout, clones walletbeat/walletbeat into the temp dir.
 */
import { execSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { tsImport } from "tsx/esm/api"

import { WALLET_LICENSES, type WalletLicense } from "../data/wallets/licenses"

const WALLET_DATA = "src/data/wallets/wallet-data.ts"
const OUTPUT = "src/data/wallets/walletbeat.json"
// Walletbeat's data files import these at runtime; the rest of its deps are site-only.
const RUNTIME_DEPS = ["temporal-polyfill", "lucide-static", "@xmldom/xmldom"]
const DEVICES: Record<string, string> = {
  BROWSER: "browser",
  MOBILE: "mobile",
  DESKTOP: "desktop",
  HARDWARE: "hardware",
}

type License =
  | WalletLicense
  | ({ default: WalletLicense } & Record<string, WalletLicense>)
// The slice of Walletbeat's schema this script reads.
type WalletbeatValue = {
  license?: string
  support?: string
  atomicMultiTransactions?: { support?: string }
}
type WalletbeatWallet = {
  features: {
    licensing?: { walletAppLicense?: unknown } | null
    walletCall?: unknown
  }
}
type Synced = { license?: License; erc_5792_support?: boolean }

const run = (cmd: string, cwd?: string) =>
  execSync(cmd, { cwd, stdio: ["ignore", "pipe", "inherit"] })
    .toString()
    .trim()

function checkout(dir?: string) {
  if (dir) return path.resolve(dir)
  const target = path.join(tmpdir(), "walletbeat-sync", "walletbeat")
  if (existsSync(target)) run("git pull --ff-only", target)
  else
    run(
      `git clone --depth 1 https://github.com/walletbeat/walletbeat.git ${target}`
    )
  return target
}

function installRuntimeDeps(walletbeat: string) {
  const pkg = JSON.parse(
    readFileSync(path.join(walletbeat, "package.json"), "utf8")
  )
  const versions = { ...pkg.devDependencies, ...pkg.dependencies }
  const specs = RUNTIME_DEPS.map((dep) => `${dep}@${versions[dep] ?? "latest"}`)
  // Installed one level up: Node finds them from Walletbeat's files without touching its own install.
  run(
    `npm i --no-audit --no-fund --no-save --prefix .. ${specs.join(" ")}`,
    walletbeat
  )
}

/** One value, or `{ device: value }` when Walletbeat rates variants separately. */
function perDevice(
  feature: unknown,
  pick: (value: WalletbeatValue) => unknown
) {
  if (feature == null || typeof feature !== "object") return null
  const entries = Object.entries(feature)
  if (!entries.some(([key]) => key in DEVICES))
    return { default: pick(feature as WalletbeatValue) }
  const out: Record<string, unknown> = {}
  for (const [variant, value] of entries)
    if (value && DEVICES[variant])
      out[DEVICES[variant]] = pick(value as WalletbeatValue)
  return out
}

/** Least open license as the default, more open platforms as overrides. */
function toLicense(byDevice: Record<string, unknown>, slug: string): License {
  for (const value of Object.values(byDevice))
    if (!(String(value) in WALLET_LICENSES))
      throw new Error(
        `${slug}: unknown Walletbeat license "${value}", add it to WALLET_LICENSES`
      )
  const licenses = byDevice as Record<string, WalletLicense>
  const values = [...new Set(Object.values(licenses))]
  if (values.length === 1) return values[0]
  const grade = (license: WalletLicense) =>
    ["open-source", "source-available", "closed-source"].indexOf(
      WALLET_LICENSES[license]
    )
  const fallback = values.reduce((a, b) => (grade(b) > grade(a) ? b : a))
  const overrides = Object.entries(licenses).filter(
    ([device, value]) => device !== "default" && value !== fallback
  )
  return { default: fallback, ...Object.fromEntries(overrides) }
}

/** Our field means atomic batching, not just `wallet_sendCalls`. Mixed variants stay unset. */
function toErc5792(byDevice: Record<string, unknown>) {
  const values = [...new Set(Object.values(byDevice))]
  return values.length === 1 && values[0] !== undefined
    ? values[0] === "SUPPORTED"
    : undefined
}

async function main() {
  const walletbeat = checkout(process.argv[2])
  installRuntimeDeps(walletbeat)
  const commit = run("git rev-parse HEAD", walletbeat)

  const tsconfig = path.join(walletbeat, "..", "tsconfig.walletbeat-sync.json")
  writeFileSync(
    tsconfig,
    JSON.stringify({
      compilerOptions: {
        baseUrl: walletbeat,
        paths: { "@/data/*": ["./data/*"], "@/*": ["./src/*"] },
        module: "esnext",
        moduleResolution: "bundler",
        target: "esnext",
      },
    })
  )
  const load = (file: string) =>
    tsImport(path.join(walletbeat, file), {
      parentURL: import.meta.url,
      tsconfig,
    })
  const { softwareWallets } = await load("data/software-wallets.ts")
  const { hardwareWallets } = await load("data/hardware-wallets.ts")
  const rated: Record<string, WalletbeatWallet | undefined> = {
    ...softwareWallets,
    ...hardwareWallets,
  }

  const slugs = [
    ...readFileSync(WALLET_DATA, "utf8").matchAll(
      /walletbeat_slug: "([^"]+)"/g
    ),
  ].map((m) => m[1])
  const wallets: Record<string, Synced> = {}
  for (const slug of slugs.sort()) {
    const features = rated[slug]?.features
    if (!features)
      throw new Error(`walletbeat_slug "${slug}" is not in Walletbeat`)
    const synced: Synced = {}
    // Hardware entries rate only the firmware, not the companion app we list with it.
    const license =
      slug in softwareWallets &&
      perDevice(features.licensing?.walletAppLicense, (v) => v.license)
    if (license) synced.license = toLicense(license, slug)
    const call = perDevice(features.walletCall, (v) =>
      v.support === "SUPPORTED"
        ? v.atomicMultiTransactions?.support
        : "NOT_SUPPORTED"
    )
    const erc5792 = call ? toErc5792(call) : undefined
    if (erc5792 !== undefined) synced.erc_5792_support = erc5792
    wallets[slug] = synced
  }

  const previous: Record<string, Synced> = existsSync(OUTPUT)
    ? JSON.parse(readFileSync(OUTPUT, "utf8")).wallets
    : {}
  const changes: string[] = []
  for (const slug of new Set([
    ...Object.keys(previous),
    ...Object.keys(wallets),
  ]))
    for (const field of ["license", "erc_5792_support"] as const) {
      const before = JSON.stringify(previous[slug]?.[field])
      const after = JSON.stringify(wallets[slug]?.[field])
      if (before !== after)
        changes.push(
          `| ${slug} | ${field} | \`${before ?? "unset"}\` | \`${after ?? "unset"}\` |`
        )
    }

  if (!changes.length) {
    console.log(`No changes from Walletbeat ${commit.slice(0, 7)}.`)
    return
  }
  writeFileSync(OUTPUT, JSON.stringify({ commit, wallets }, null, 2) + "\n")
  console.log(
    [
      `Values mirrored from [Walletbeat \`${commit.slice(0, 7)}\`](https://github.com/walletbeat/walletbeat/tree/${commit}).`,
      "They override `wallet-data.ts` for these wallets. Check each change against Walletbeat's source link before merging.",
      "",
      "| Walletbeat slug | Field | Before | After |",
      "| --- | --- | --- | --- |",
      ...changes,
    ].join("\n")
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
