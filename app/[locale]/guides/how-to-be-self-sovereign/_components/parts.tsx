import type { ReactNode } from "react"

import InlineLink from "@/components/ui/Link"

// Prototype copy, adapted from "How to be a mountain man on Ethereum"
// (Austin Griffith, draft 3, 2026-12-01). Moves into intl JSON once the
// design is approved.

export type Tool = {
  name: string
  href: string
  unaudited?: boolean
}

export type Option = { name: string; href?: string; note?: string }

export type Command = { label?: string; code: string }

export type Part = {
  id: string
  title: string
  does: ReactNode
  replaces: ReactNode
  needsNode: boolean
  uses: Tool[]
  setup: ReactNode[]
  commands?: Command[]
  needs?: ReactNode
  options: Option[]
  optionsNote?: ReactNode
  learned: ReactNode[]
  prompt?: string
  promptNote?: ReactNode
}

export type LevelInfo = {
  outcome: string
  why: string
  gain: string
  effort: string
}

export type Stage = {
  id: string
  title: string
  intro: string
  parts: Part[]
  groups?: { title: string; parts: Part[] }[]
  level?: LevelInfo
}

const Code = ({ children }: { children: ReactNode }) => <code>{children}</code>

const watcher: Part = {
  id: "leak-watcher",
  title: "A leak watcher",
  does: "Lists every outside server your computer talks to, and which program did it. This is how you know the rest works.",
  replaces: "Guessing, and taking a wallet's word for it.",
  needsNode: false,
  uses: [
    {
      name: "Trainspotter",
      href: "https://github.com/austintgriffith/trainspotter",
      unaudited: true,
    },
  ],
  setup: [
    "One small Go program with no third-party packages. It reads the host names out of connections as they start and draws them as a live map. It decrypts nothing, and works beside any wallet.",
    "Clear the list, do one thing in your wallet, and read what it caused.",
  ],
  commands: [
    {
      code: "git clone https://github.com/austintgriffith/trainspotter\ncd trainspotter && go build -o trainspotter ./cmd/trainspotter && ./trainspotter",
    },
  ],
  options: [
    {
      name: "LuLu",
      href: "https://objective-see.org/products/lulu.html",
      note: "macOS; shows and blocks connections per program",
    },
    {
      name: "OpenSnitch",
      href: "https://github.com/evilsocket/opensnitch",
      note: "Linux; shows and blocks connections per program",
    },
    {
      name: "Wireshark",
      href: "https://www.wireshark.org",
      note: "Records everything; tcpdump does the same on the command line",
    },
    {
      name: "mitmproxy",
      href: "https://github.com/mitmproxy/mitmproxy",
      note: "Decrypts, to see what each request carried",
    },
    {
      name: "Walletbeat",
      href: "https://beta.walletbeat.eth.limo",
      note: "Published wallet ratings, so you don't have to test every wallet yourself",
    },
  ],
  learned: [
    "Not everything on the list is a leak. Your own node and the devices on your home network are fine, and your computer checking in with Apple or Microsoft isn't the wallet. Anything else is a leak.",
    "A request the wallet refuses by itself sends no packet. It only shows up as an error line, so watch errors too.",
    "About a dozen single connections were seen only from outside the machine, with no name and no program. They are not explained yet.",
  ],
  prompt:
    "Write a small read-only program, no third-party packages, that captures this machine's outgoing connections, names each host from the TLS, QUIC, HTTP or DNS it sees (no decryption), finds which local program opened each one, and shows a live list in a local web page. Drop root as soon as the capture is open. Nothing leaves the machine.",
}

const testBox: Part = {
  id: "test-box",
  title: "A test box",
  does: "Runs the whole setup in a throwaway virtual machine, with one page that shows the wallet, every host it reached, and what broke.",
  replaces: "Testing on your real machine with your real wallet.",
  needsNode: true,
  uses: [
    {
      name: "Free Trapper",
      href: "https://github.com/austintgriffith/free-trapper",
      unaudited: true,
    },
  ],
  setup: [
    "On a Mac with tart. Inside the virtual machine: the wallet with a test passkey, the indexer, the simulator and the leak watcher. Outside it: a packet recording, so the wallet can't hide anything.",
    <>
      Its{" "}
      <InlineLink href="https://github.com/austintgriffith/free-trapper/blob/main/FINDINGS.md">
        findings file
      </InlineLink>{" "}
      is the running list of leaks and fixes. Never put a real wallet in it.
    </>,
  ],
  commands: [
    {
      code: 'git clone https://github.com/austintgriffith/free-trapper && cd free-trapper\necho "NODE_URL=http://<your node>:8545" > .env\n./trapper up        # then ./trapper url',
    },
  ],
  needs: (
    <>
      A Mac with{" "}
      <InlineLink href="https://github.com/cirruslabs/tart">tart</InlineLink>{" "}
      and a virtual machine image. Not a one-step install yet.
    </>
  ),
  options: [
    {
      name: "crops-lab",
      href: "https://github.com/austintgriffith/crops-lab",
      note: "The batch lab: decrypts every request, drives real wallets (MetaMask, Rabby, Rainbow, Phantom) through their screens, and can feed a wallet a fake node to see what it believes",
    },
  ],
  learned: [
    "Record from outside the machine under test. From inside, a program can be missed.",
    "Start every run from the same clean image, or yesterday's state hides today's leak.",
    "Without decryption you know where a request went, not what it carried. Decryption means a proxy in the path and its certificate on the machine. Keep both tools.",
  ],
  prompt:
    "Build a test box for a wallet: a virtual machine cloned from a clean image, the wallet and a browser started inside it with a virtual passkey, a packet capture running on the host outside it, and one web page that shows the wallet's screen (tappable), every host contacted with the program that did it, and every error. Sort hosts into: my node, the operating system's own, and leaks. A Clear button, so one action shows only what it caused.",
}

const account: Part = {
  id: "account",
  title: "The account: keys, limits, recovery",
  does: "Decides who can move the money: more than one key, a daily limit for the phone, and a way back in when a key is lost.",
  replaces: "One seed phrase, and a company that can lock you out.",
  needsNode: false,
  uses: [
    { name: "Safe", href: "https://github.com/safe-global/safe-smart-account" },
    {
      name: "Safe passkey signer",
      href: "https://github.com/safe-fndn/safe-modules",
    },
    {
      name: "Zodiac Roles",
      href: "https://github.com/zodiaceco/zodiac-modifier-roles",
    },
    {
      name: "Candide recovery",
      href: "https://github.com/candidelabs/candide-contracts",
    },
  ],
  setup: [
    "A plain Safe with audited add-ons and no new contracts. A phone passkey, or a hardware signer, is an owner through Safe's passkey signer.",
    "Zodiac Roles limits what the phone key alone can send per day. The chain enforces the limit, not the app.",
    "Candide's recovery module sets new keys after a waiting period you can cancel.",
    "Because it's a standard Safe, any Safe tool opens the account if the app you set it up with disappears.",
  ],
  options: [
    {
      name: "Kernel",
      href: "https://github.com/zerodevapp/kernel",
      note: "Open-source smart account",
    },
    {
      name: "Coinbase Smart Wallet",
      href: "https://github.com/coinbase/smart-wallet",
      note: "Open-source smart account",
    },
    {
      name: "Ambire",
      href: "https://github.com/AmbireTech/extension",
      note: "Open-source smart account",
    },
    {
      name: "A plain account on a hardware signer",
      note: "No recovery except your own backup",
    },
  ],
  learned: [
    "Use audited contracts that many tools already speak. If one app is gone, the account still opens elsewhere.",
    "A preview is a promise. A limit on the chain is a guarantee, even if the app is hacked.",
    "Weakening the account should be slow. Protecting it should be instant.",
    "Recovery by one outside party isn't yours.",
  ],
  prompt:
    "Build a passkey wallet on a Safe, with no contracts of my own: the passkey as owner through Safe's passkey signer, a daily spending limit for that key with Zodiac Roles, and recovery with Candide's module after a wait I can cancel. Fork tests for each: a send within the limit, a send over it refused, a recovery cancelled.",
}

const signer: Part = {
  id: "hardware-signer",
  title: "A hardware signer",
  does: "Keeps a key on a chip that can't be copied, and shows the transaction on its own screen.",
  replaces:
    "A key on a phone or laptop, and trusting what the computer's screen says.",
  needsNode: false,
  uses: [
    { name: "wedgie", href: "https://wedgie.dev", unaudited: true },
    {
      name: "wedgie-safe",
      href: "https://github.com/clawdbotatg/wedgie-safe",
      unaudited: true,
    },
  ],
  setup: [
    <>
      The wedgie is built from three off-the-shelf parts: a Pico, a small screen
      and a secure chip. Anyone can order the parts and{" "}
      <InlineLink href="https://wedgie.dev/build">build one</InlineLink>. Site,
      firmware and build guide are in{" "}
      <InlineLink href="https://github.com/clawdbotatg/wedgie-dev">
        wedgie-dev
      </InlineLink>
      ; a clone runs it all without wedgie.dev.
    </>,
    "It signs as a P-256 owner of a Safe, through Safe's audited passkey signer. Add it as a second key, so big moves need both.",
    <>
      Honest limits: not audited, the wires between the chip and the board are
      not encrypted, and whoever holds it can reflash it.{" "}
      <InlineLink href="https://wedgie.dev/security.md">
        The full list
      </InlineLink>
      .
    </>,
  ],
  options: [
    {
      name: "Trezor",
      href: "https://github.com/trezor/trezor-firmware",
      note: "Open-source firmware",
    },
    {
      name: "Keystone",
      href: "https://github.com/KeystoneHQ/keystone3-firmware",
      note: "Open-source firmware",
    },
    {
      name: "A security key",
      note: "A passkey that doesn't sync: a smaller step up from a phone",
    },
  ],
  learned: [
    "The signer must trust nothing plugged into it. The computer sends the transaction's fields, not a hash; the signer works out the hash itself and shows the words from its own copy of the descriptions.",
    "Only a real button press signs. Firmware and apps are signed, and the signer checks that on its own screen.",
    "A phone passkey syncs to a cloud. It's a fine first key, not the strong one.",
    "A lost signer is a lost key. Always keep a second owner or recovery.",
  ],
  promptNote: (
    <>
      Build the device from{" "}
      <InlineLink href="https://wedgie.dev/build">wedgie.dev/build</InlineLink>,
      and use{" "}
      <InlineLink href="https://wedgie.dev/code.md">
        wedgie.dev/code.md
      </InlineLink>{" "}
      as the prompt for writing your own apps for it.
    </>
  ),
}

const node: Part = {
  id: "node",
  title: "Your own node",
  does: "Answers every question about the chain and sends your transactions. Everything else stands on it.",
  replaces: "Hosted node companies.",
  needsNode: true,
  uses: [
    {
      name: "BuidlGuidl Client",
      href: "https://github.com/buidlguidl/buidlguidl-client",
    },
  ],
  setup: [
    "One command installs what's missing and starts reth and Lighthouse with a dashboard in the terminal. Everything a wallet needs is a flag:",
    <ul key="flags">
      <li>
        <Code>--archive</Code>: all history, for the history of plain ETH
        transfers
      </li>
      <li>
        <Code>--debug-trace</Code>: debug and trace calls, for the simulator
      </li>
      <li>
        <Code>--proofs</Code>: proofs for the last 128 blocks, for the light
        client
      </li>
      <li>
        <Code>--tor</Code>: the node&apos;s RPC as a <Code>.onion</Code>{" "}
        address, with no open ports
      </li>
    </ul>,
    <div key="small-disk" className="flow">
      <p>
        <strong>Only have a 1 TB disk?</strong> Run a node that keeps recent
        history and drops the rest. The BuidlGuidl Client can&apos;t do this
        yet, so use one of these:
      </p>
      <ul>
        <li>
          <strong>Nethermind</strong>: about 500 GB with a consensus client, and
          keeps about 5 months. Set it up with{" "}
          <InlineLink href="https://ethdocker.com/Usage/NodeTypes">
            Eth Docker
          </InlineLink>{" "}
          and its <Code>rolling-expiry</Code> node type.
        </li>
        <li>
          <strong>Erigon</strong>: about 525 GB, and keeps about 2 weeks. Start
          it with{" "}
          <InlineLink href="https://docs.erigon.tech/fundamentals/pruning-modes">
            <Code>--prune.mode=minimal</Code>
          </InlineLink>
          . Proofs for the light client need an extra setting and about 32 GB
          more memory.
        </li>
      </ul>
      <p>
        Balances, sending, names and previews only need the current state, so a
        smaller node can serve them. You lose older history: past activity, old
        approvals, and lesser-known tokens and NFTs you received before the
        node&apos;s history starts.
      </p>
      <p>
        If you use Instant Wallet with a smaller node, leave its Alchemy key
        empty. With a key, it sends the history search your node can&apos;t
        answer to Alchemy. The full kit was tested on an archive node, not on a
        1 TB one.
      </p>
    </div>,
  ],
  commands: [
    {
      label: "Install the BuidlGuidl Client (4 TB disk)",
      code: '/bin/bash -c "$(curl -fsSL https://bgclient.io)"',
    },
    {
      label: "Start it, from the buidlguidl-client folder",
      code: "node index.js --archive --debug-trace --proofs --tor",
    },
  ],
  needs: (
    <>
      A computer you leave running, with plenty of memory, a few days to sync,
      and a fast SSD: 4 TB for all history, or 1 TB for recent history only. See{" "}
      <InlineLink href="/run-a-node/">run a node</InlineLink> for current
      hardware. One node per network: Base needs its own.
    </>
  ),
  options: [
    { name: "DAppNode", href: "https://github.com/dappnode/DAppNode" },
    {
      name: "Eth Docker",
      href: "https://github.com/ethstaker/eth-docker",
      note: "Any client pair, and can keep recent history only, for a 1 TB disk",
    },
    { name: "Sedge", href: "https://github.com/NethermindEth/sedge" },
    {
      name: "Execution clients",
      note: "reth, geth, erigon, Nethermind, Besu",
    },
    {
      name: "Consensus clients",
      note: "Lighthouse, Prysm, Teku, Nimbus, Lodestar",
    },
    {
      name: "BuidlGuidl shared RPC",
      href: "https://rpc.buidlguidl.com",
      note: "No node yet: answered by people's home nodes. Still someone else's node, so a step, not the goal",
    },
  ],
  optionsNote:
    "Whichever clients you pick, check the four settings under What we learned.",
  learned: [
    <>
      A stock node isn&apos;t enough for a wallet. Four things need turning on:
      proofs for recent blocks (reth only proves its newest block by default;{" "}
      <Code>--rpc.eth-proof-window 128</Code> fixes it), the light client server
      on the consensus client, the debug API (<Code>debug_traceCall</Code>), and
      wide <Code>eth_getLogs</Code> searches.
    </>,
    "With the proof window set, a proof 8 blocks back took a quarter of a second.",
    "An archive node is only needed for the history of plain ETH transfers.",
    "A wallet on 14 networks needs 14 nodes. This is the biggest cost of doing it properly.",
  ],
  prompt:
    "Set up an Ethereum mainnet node on this machine: reth and Lighthouse. It must serve a wallet, so turn on: the debug API, eth_getProof for the last 128 blocks, wide eth_getLogs ranges, and Lighthouse's light client server. Listen on my home network only. Then write a script that checks each of those from another machine and prints pass or fail for each.",
}

const lightClient: Part = {
  id: "light-client",
  title: "A light client in the wallet",
  does: "Checks each balance and each signing preview against a proof, so even your own node can't show you a wrong number.",
  replaces: "Trusting whoever answers.",
  needsNode: true,
  uses: [
    {
      name: "Colibri",
      href: "https://github.com/corpus-core/colibri-stateless",
    },
  ],
  setup: [
    "A balance is drawn faded, goes solid when its proof lands, and turns red if the proof disagrees.",
    "Built into the wallet as a library, with proofs built in the browser from your own node: no prover service, no checkpoint service.",
    <>
      Using a wallet you didn&apos;t build? Run{" "}
      <InlineLink href="https://github.com/a16z/helios">Helios</InlineLink> on
      your computer and give the wallet its address as a custom RPC.
    </>,
  ],
  needs:
    "Your node with proofs and the light client server turned on. Helios also works against other nodes.",
  options: [
    {
      name: "Helios",
      href: "https://github.com/a16z/helios",
      note: "A local RPC server any wallet can point at; also OP Stack networks. The wallet can't tell which answers were checked",
    },
    {
      name: "Nimbus verified proxy",
      href: "https://github.com/status-im/nimbus-eth1",
      note: "A local RPC proxy from a client team",
    },
    {
      name: "Lodestar prover",
      href: "https://github.com/ChainSafe/lodestar",
      note: "JavaScript library or proxy around a web3 provider",
    },
  ],
  optionsNote: (
    <>
      The trade-off: a proxy works with any wallet today, but the wallet
      doesn&apos;t know what was checked. A library inside the wallet can show
      faded, solid and red, but each wallet has to build it in. Every one of
      them needs a starting checkpoint and a node that serves proofs. If those
      come from a company, you still rely on it to be up, but not for the
      numbers, and it still sees what you ask.{" "}
      <InlineLink href="/developers/docs/nodes-and-clients/light-clients/">
        More on light clients
      </InlineLink>
      .
    </>
  ),
  learned: [
    "By default Colibri asked a hosted prover and a hosted checkpoint server: two more outside parties.",
    "It saved a checkpoint the node could never serve, and balances stayed faded for good. Dropping it and starting from an older one fixed it.",
    "A proof can be 90 seconds old, so a payment that just arrived isn't a lie. The red state waits for two disagreements, two minutes apart.",
    "Dollar values can't be proven: prices aren't on the chain. Solid means the amount is proven.",
    "50 tokens were proven 8 seconds after the screen drew them.",
  ],
  prompt:
    "Add a light client to this wallet. Every balance shown must be checked with a proof built from my own node's execution and beacon APIs, with no outside prover or checkpoint server. Show the number at once, faded; full when proven; red with the proven number when a proof disagrees twice. Write a test with a lying server: a wrong amount and a made-up coin must both turn red.",
}

const wallet: Part = {
  id: "local-wallet",
  title: "The wallet, on your computer",
  does: "Serves the wallet's screens from your own machine, with your own node behind them.",
  replaces: "The wallet's web host, its server, and its secrets.",
  needsNode: true,
  uses: [
    {
      name: "Instant Wallet",
      href: "https://github.com/clawdbotatg/instant-wallet",
      unaudited: true,
    },
  ],
  setup: [
    "A passkey wallet on a Safe, built to run on your own computer with every other part plugged in. One script sets up the certificate and the hosts line, asks for your node, fetches and starts the indexer, simulator, apps and clear signing words, and opens it at local.instantwallet.io.",
    <>
      <Code>--install</Code> keeps it running and starts it at login. Mac,
      desktop Chrome or Safari.
    </>,
    "Then, in Settings: turn on No external traffic, and make Your relay.",
  ],
  commands: [
    {
      code: "git clone https://github.com/clawdbotatg/instant-wallet.git\ncd instant-wallet && ./run-local.sh",
    },
  ],
  needs:
    "A Mac with Homebrew, and your node's address. The script also asks for a free Alchemy key, for networks you have no node for. With your own node you can skip it: press Enter, and the wallet uses only your node's network.",
  options: [
    {
      name: "1. Point any wallet at your node",
      href: "/wallets/find-wallet/?advanced=rpc_importing,open_source,non_custodial",
      note: "Most take a custom RPC. That moves balances and sending, not token lists, prices, history, previews or swaps",
    },
    {
      name: "2. Put a light client in front",
      href: "https://github.com/a16z/helios",
      note: "Give the wallet Helios's address as its RPC",
    },
    {
      name: "3. Watch it",
      note: "The hosts left on the leak watcher's list are what the wallet still depends on",
    },
    {
      name: "4. Block what's left",
      note: "With a firewall, and see which screens still work",
    },
    {
      name: "5. Change it, if it's open source",
      note: "Safe{Wallet}, Rabby, Ambire and the EF desktop wallet are starting points; the services below are plain HTTP",
    },
  ],
  optionsNote: (
    <>
      Most wallets weren&apos;t built for this, so it&apos;s more work and goes
      less far. Measurements of other wallets:{" "}
      <InlineLink href="https://github.com/austintgriffith/crops-lab/blob/main/docs/FINDINGS.md">
        crops-lab findings
      </InlineLink>{" "}
      and the{" "}
      <InlineLink href="https://ethereumtransitauthority.com">
        Ethereum Transit Authority
      </InlineLink>{" "}
      map.
    </>
  ),
  learned: [
    "A passkey belongs to a domain, so a copy on localhost can't use it. A subdomain can use its parent's passkeys, which is why the local copy runs at local.instantwallet.io, pointed at your own computer. The same passkey signs even if the real site is gone.",
    "What the server kept in a hosted database became one file on disk.",
    "Features that need the company's keys hide themselves instead of breaking: card deposits, new names, alerts.",
  ],
  prompt:
    "Make this web wallet run fully on my computer with one script. Serve it over HTTPS at a local. subdomain of its real domain (a local certificate and a hosts line) so the same passkey works. Replace the hosted database with a file on disk. Every feature that needs a company API key must hide itself when the key is missing. Add an end-to-end test on a forked chain: make a wallet, send from it.",
}

const noExternal: Part = {
  id: "no-external-traffic",
  title: "A “no external traffic” switch",
  does: "One setting. When it's on, nothing leaves the computer except calls to your own nodes.",
  replaces: "Hoping nothing leaks.",
  needsNode: true,
  uses: [
    {
      name: "Instant Wallet → Settings",
      href: "https://github.com/clawdbotatg/instant-wallet/blob/main/web/lib/noext.ts",
      unaudited: true,
    },
  ],
  setup: [
    "About 70 lines in three pieces: a guard around the server's fetch that refuses any address that isn't this computer, the home network, a .onion or one of your nodes, with an error naming it; a strict Content-Security-Policy so the browser refuses too; and networks without a node of yours are hidden.",
  ],
  options: [
    {
      name: "LuLu",
      href: "https://github.com/objective-see/LuLu",
      note: "A firewall on a Mac, for any wallet",
    },
    {
      name: "OpenSnitch",
      href: "https://github.com/evilsocket/opensnitch",
      note: "The same on Linux",
    },
  ],
  optionsNote:
    "A firewall blocks the leak but doesn't tell the wallet why a feature stopped.",
  learned: [
    "This switch is how the last leaks were found: with it on, a leak becomes a visible error. One review screen said “No external traffic: api.coinbase.com” where the fee should be. The fee's dollar price came from Coinbase.",
  ],
  prompt:
    'Add a "No external traffic" setting to this wallet. When on: wrap the server\'s fetch so any host that is not localhost, a private network address, or one of my configured node URLs throws an error naming the host; send a Content-Security-Policy that allows only this origin; hide every network that has no node of mine. Add a test that walks every screen with it on and fails on any outside request.',
}

const indexer: Part = {
  id: "indexer",
  title: "Your own indexer",
  does: "Tells the wallet which tokens you hold, and your history.",
  replaces: "Hosted token and history APIs.",
  needsNode: true,
  uses: [
    {
      name: "iw-indexer",
      href: "https://github.com/clawdbotatg/iw-indexer",
      unaudited: true,
    },
  ],
  setup: [
    "A plain HTTP service with /portfolio, /transfers, /nfts and /prices. One process, one SQLite file, no API keys. The wallet's setup script starts it for you; on its own it works for any wallet.",
    "A node can't answer “which tokens does this address hold”, so it starts from a list of well-known tokens, then reads Transfer logs back in time to find the rest. Balances are always read live.",
  ],
  commands: [
    {
      code: "git clone https://github.com/clawdbotatg/iw-indexer && cd iw-indexer && npm install\nRPC_URL_1=http://<your node>:8545 npm start        # http://127.0.0.1:4100",
    },
  ],
  options: [
    {
      name: "TrueBlocks",
      href: "https://github.com/TrueBlocks/trueblocks-core",
      note: "Built for exactly this, local-first",
    },
    {
      name: "Otterscan",
      href: "https://github.com/otterscan/otterscan",
      note: "A whole block explorer on your node (erigon, reth)",
    },
    {
      name: "Blockscout",
      href: "https://github.com/blockscout/blockscout",
      note: "A full explorer; heavy",
    },
    {
      name: "Ponder, Shovel, graph-node",
      note: "General indexers you write handlers for",
    },
  ],
  learned: [
    "A wallet's history is small. The scan back takes minutes, not days.",
    "A wallet with 300 tokens took about 90 requests the first time and 8 after.",
    "A spam token can burn all the gas of a batched call. Ask again in small groups.",
    "Checked against a hosted API on 92 real wallets. The differences were the to-do list.",
  ],
  prompt:
    'Build a small HTTP service that answers "which tokens does this address hold, and what did it send and receive", reading only my own node at <URL>. No API keys, no outside calls. One process, one SQLite file. Start from a well-known token list, find the rest from Transfer logs scanned back in time, read every balance live through Multicall3. Pace the requests. Then write a test that compares it with a hosted API on 50 real wallets and lists every coin that differs.',
}

const prices: Part = {
  id: "prices",
  title: "Prices from the chain",
  does: "A dollar price for each token.",
  replaces: "A price service, which learns which tokens you hold.",
  needsNode: true,
  uses: [
    {
      name: "iw-indexer /prices",
      href: "https://github.com/clawdbotatg/iw-indexer",
      unaudited: true,
    },
  ],
  setup: [
    "Nothing more to run: it's a route of the indexer. Each price comes from the token's deepest pool against a dollar token or wrapped ETH, on Uniswap and similar exchanges. The simulator and the fee line read it too.",
  ],
  options: [
    {
      name: "Chainlink price feeds",
      href: "https://docs.chain.link/data-feeds/price-feeds/addresses",
      note: "One eth_call each: fewer tokens, harder to fake",
    },
  ],
  learned: [
    "Use the pool's 30-minute average, so one block can't fake it.",
    "A pool must hold real money ($50,000 in testing). No real pool means no price, and the token is treated as spam, which also hides airdropped junk.",
    "The simulator and the fee line both had their own hidden price calls.",
  ],
  prompt:
    "Add /prices to the indexer: a dollar price per token read only from my node. Use the deepest Uniswap v3 pool against USDC, USDT, DAI or WETH, as a 30-minute average. Ignore pools holding less than $50,000. No pool means no price.",
}

const simulator: Part = {
  id: "simulator",
  title: "Your own simulator",
  does: "Runs a transaction without sending it, and says what will move in and out of your wallet.",
  replaces:
    "A hosted simulator, which sees every transaction before you sign it.",
  needsNode: true,
  uses: [
    {
      name: "iw-sim",
      href: "https://github.com/clawdbotatg/iw-sim",
      unaudited: true,
    },
  ],
  setup: [
    <>
      Set <Code>PRICES_URL</Code> to your indexer for dollar values. The answer
      format is in its{" "}
      <InlineLink href="https://github.com/clawdbotatg/iw-sim/blob/main/SPEC.md">
        SPEC.md
      </InlineLink>
      , so several simulators can be asked and compared.
    </>,
  ],
  commands: [
    {
      code: "git clone https://github.com/clawdbotatg/iw-sim && cd iw-sim\nRPC_1=http://<your node>:8545 npm start            # http://127.0.0.1:8645",
    },
  ],
  needs: (
    <>
      Your node with <Code>debug_traceCall</Code> (BuidlGuidl Client:{" "}
      <Code>--debug-trace</Code>).
    </>
  ),
  options: [
    {
      name: "eth_simulateV1",
      note: "The node's own, in geth, reth and Nethermind; no extra server",
    },
    {
      name: "anvil",
      href: "https://github.com/foundry-rs/foundry",
      note: "A local fork, from Foundry",
    },
    { name: "A light client", note: "Running the transaction on proven state" },
  ],
  learned: [
    "It counts ETH moved by calls, token Transfer events, and wrapping.",
    "It signs its answer, so a hardware signer can check that the computer in the middle didn't change it. Run it on a different machine from the one the signer is plugged into.",
    "A simulator can lie about names and prices. It can't make the wallet send more than the transaction says: the wallet checks that against the transaction itself.",
  ],
  prompt:
    "Build a small server that takes an unsigned Ethereum transaction, runs it against my own node with debug_traceCall, and returns the sender's net change per token, with dollar values from my indexer's /prices. No outside calls. Sign each answer with a P-256 key made on first run. Include tests that need no network.",
}

const clearSigning: Part = {
  id: "clear-signing",
  title: "Clear signing, on your machine",
  does: "Turns a transaction's bytes into plain words before you sign.",
  replaces:
    "Fetching those words from a hosted registry, which then knows what you're about to sign.",
  needsNode: false,
  uses: [
    {
      name: "ERC-7730 registry",
      href: "https://github.com/ethereum/clear-signing-erc7730-registry",
    },
    {
      name: "clear-signing-safe-kit",
      href: "https://github.com/clawdbotatg/clear-signing-safe-kit",
      unaudited: true,
    },
  ],
  setup: [
    "The registry is cloned to disk (about 300 MB) and read by a decoder the wallet and the hardware signer share. The wallet's setup script clones it and updates it on each run.",
    <>
      For contract teams:{" "}
      <InlineLink href="https://github.com/clawdbotatg/clear-signing-skill">
        clear-signing-skill
      </InlineLink>{" "}
      goes from a deploy to a descriptor pull request.{" "}
      <InlineLink href="https://github.com/clawdbotatg/clear-review">
        clear-review
      </InlineLink>{" "}
      and{" "}
      <InlineLink href="https://github.com/clawdbotatg/clear-score">
        clear-score
      </InlineLink>{" "}
      give every registry descriptor a second look and a score.
    </>,
  ],
  options: [
    {
      name: "Ledger's ERC-7730 tools",
      href: "https://github.com/LedgerHQ/python-erc7730",
    },
    { name: "Sourcify's formatter", note: "Used by the kit's decoder" },
  ],
  learned: [
    "Show where the words came from: an audited descriptor, an unaudited one, the wallet's own code, or nothing.",
    "A call nobody can read gets a new descriptor sent to the shared registry, not special code in one wallet.",
  ],
  prompt:
    "Make this wallet describe every transaction in plain words from a local clone of the ERC-7730 clear signing registry, with no network call at signing time. Mark each description with its source. When nothing can read a call, show the raw call with a warning.",
}

const relay: Part = {
  id: "relay",
  title: "Your own relay, or pay gas yourself",
  does: "Submits the transaction and pays its gas. A passkey can't pay gas, so something holding ETH has to submit.",
  replaces:
    "The wallet company's relay, which sees your IP with your transaction and can refuse it.",
  needsNode: true,
  uses: [
    {
      name: "Instant Wallet → Your relay",
      href: "https://github.com/clawdbotatg/instant-wallet/blob/main/web/lib/safe/relayCore.ts",
      unaudited: true,
    },
  ],
  setup: [
    "Make my relay creates a key on your computer and shows its address. Send it a few dollars of ETH (about $5 on Ethereum). The relay takes its fee back from the wallet in the same transaction, so you only pay gas.",
    "Or use Execute from my wallet, so a browser wallet you already have submits instead: no relay.",
  ],
  options: [
    {
      name: "Run your own ERC-4337 bundler",
      note: "Alto, Rundler, Skandha, Voltaire",
    },
    { name: "A plain account that holds ETH", note: "Pays its own gas" },
  ],
  learned: [
    "Ten cents of ETH sent to an ENS name, signed with a passkey, paid by the relay, executed in 15 seconds, with nothing leaving the computer except calls to the node.",
  ],
  prompt:
    'Add "Your relay" to this smart account wallet: a button that makes a key on my computer, shows its address and balance, and uses it to submit my signed transactions to my own node. Its fee comes back to it in the same transaction. Also add "Execute from my wallet", so a browser wallet can submit instead.',
}

const swaps: Part = {
  id: "swap-quotes",
  title: "Swap quotes from the chain",
  does: "Prices a swap by asking Uniswap's Quoter contract through your node.",
  replaces: "A quote API that learns what you want to trade and how much.",
  needsNode: true,
  uses: [
    {
      name: "Instant Wallet → Swap",
      href: "https://github.com/clawdbotatg/instant-wallet",
      unaudited: true,
    },
  ],
  setup: ["On a local copy, same-network swaps are quoted from your node."],
  options: [
    {
      name: "Uniswap smart-order-router",
      href: "https://github.com/Uniswap/smart-order-router",
      note: "Runs against your node and finds better routes",
    },
  ],
  learned: [
    "Swaps between networks still need an outside router, so they're off when the switch is on.",
    "A quote for $0.50 of ETH to USDC was read from the node. A real swap isn't tested yet.",
  ],
  prompt:
    "Get same-chain swap quotes only from my node: call the Uniswap v3 and v4 Quoter contracts over a few likely pools, pick the best, and build the router call the wallet signs. No quote API.",
}

const apps: Part = {
  id: "apps",
  title: "The apps, locally",
  does: "Earn, borrow, stake and name screens, served from your own copy and reading the chain through the wallet.",
  replaces: "Hosted app pages and portfolio APIs.",
  needsNode: true,
  uses: [
    {
      name: "instant-wallet-apps",
      href: "https://github.com/clawdbotatg/instant-wallet-apps",
      unaudited: true,
    },
  ],
  setup: [
    "Earn, Borrow, Stake ETH, ENS and Morpho, built and served beside the wallet. They're Safe Apps, so they also run inside Safe{Wallet}.",
  ],
  options: [
    {
      name: "Protocols' own front ends",
      note: "Aave and Uniswap publish theirs; you can build and serve them yourself. Watch them first: Aave's sends reads, prices and your address through its own servers",
    },
  ],
  learned: [
    "Works from the node alone: rates and positions for Aave, Compound, Spark and Lido, and registering an ENS name.",
    "Doesn't yet: one lender's full vault list, staking swaps across networks, and finding names that already point at you. Each needs an index someone else runs.",
    "Nothing an API says is signed unchecked. A vault from an API is listed only if the chain says the real factory made it.",
  ],
  prompt:
    'Build an "earn" page that lists the best interest rate for USDC across Aave, Compound and Spark, reading every rate and my position with eth_call through the wallet\'s own node connection. No protocol API, no analytics. Deposit and withdraw. Add a fork test for each protocol.',
}

const names: Part = {
  id: "names",
  title: "Names from your node",
  does: "Turns alice.eth into an address, and shows the name's picture, by reading ENS contracts on your node.",
  replaces: "A hosted node or name API, which learns who you're about to pay.",
  needsNode: true,
  uses: [
    {
      name: "Instant Wallet → Send",
      href: "https://github.com/clawdbotatg/instant-wallet",
      unaudited: true,
    },
  ],
  setup: [
    "On a local copy the lookup goes to your node. A name and its picture resolved with nothing leaving the computer.",
  ],
  options: [
    {
      name: "viem, ethers",
      note: "Every Ethereum library resolves ENS through whatever node you give it",
    },
    {
      name: "ENS app",
      href: "https://github.com/ensdomains/ens-app-v3",
      note: "Open source too",
    },
  ],
  learned: [
    "Resolving a name works from the node. Finding every name that points at you doesn't: that needs an index someone else runs.",
    "Warn when a name points somewhere new since you last paid it.",
  ],
  prompt:
    "Resolve ENS names and avatars in this wallet only through my own node: the registry, the resolver, and off-chain lookups (CCIP-Read) refused unless I allow the host. Show a red warning when a name's address changed since I last paid it.",
}

const tor: Part = {
  id: "tor",
  title: "Your node over Tor",
  does: "Hides your IP from the node, when the node isn't on your own network.",
  replaces: "The node's operator seeing where you are.",
  needsNode: true,
  uses: [
    {
      name: "BuidlGuidl Client --tor",
      href: "https://client.buidlguidl.com",
    },
    {
      name: "Instant Wallet → Your node",
      href: "https://github.com/clawdbotatg/instant-wallet/blob/main/docs/ANON-RPC.md",
      unaudited: true,
    },
  ],
  setup: [
    <>
      On the node: start with <Code>--tor</Code>. It serves the RPC as a{" "}
      <Code>.onion</Code> address, shown in the dashboard, with no open ports.
    </>,
    "In the wallet: paste the .onion address. A local copy runs Tor itself and reaches the node directly, with no gateway.",
  ],
  options: [
    {
      name: "anon-rpc",
      href: "https://github.com/ethereum/anon-rpc",
      note: "For a browser wallet with no local server; needs a gateway",
    },
    { name: "tor-js", href: "https://github.com/ethereum/tor-js" },
    {
      name: "Tails, Whonix",
      note: "Send the whole machine's traffic through Tor",
    },
  ],
  learned: [
    "The first call starts Tor, which can take up to a minute. After that, about a second per request.",
    "This hides reads. Sending is what most needs hiding, and that isn't solved yet.",
    "Over Tor, the BuidlGuidl Client allows only read calls and sending, and refuses sanctioned addresses. That's its default, not a rule of Tor.",
  ],
  prompt:
    'Let this wallet take a .onion address as its node. Send every read and every relay send to it over Tor from my computer, with no gateway. Show "Starting Tor" while it starts. Never fall back to a direct connection.',
}

const yourWalletGroups = [
  { title: "The wallet", parts: [wallet, noExternal] },
  {
    title: "Its services",
    parts: [
      indexer,
      prices,
      simulator,
      clearSigning,
      relay,
      swaps,
      apps,
      names,
    ],
  },
  { title: "For builders (optional)", parts: [testBox] },
]

export const leaks = [
  {
    need: "Your balances",
    who: "a hosted node company",
    learns: "your address and your IP, every few seconds",
    fix: "node",
  },
  {
    need: "Which tokens you hold",
    who: "a hosted indexer",
    learns: "your whole wallet",
    fix: "indexer",
  },
  {
    need: "Prices",
    who: "a price service",
    learns: "which tokens you care about",
    fix: "prices",
  },
  {
    need: "Your history",
    who: "a hosted indexer",
    learns: "everything you've done",
    fix: "indexer",
  },
  {
    need: "“What will this transaction do?”",
    who: "a hosted simulator",
    learns: "the transaction, before you sign it",
    fix: "simulator",
  },
  {
    need: "Sending the transaction",
    who: "a hosted node or relay",
    learns: "your IP, tied to the transaction",
    fix: "node",
  },
  {
    need: "Names (ENS)",
    who: "a hosted node",
    learns: "who you're about to pay",
    fix: "node",
  },
  {
    need: "What a transaction means",
    who: "a hosted registry",
    learns: "what you're signing",
    fix: "clear-signing",
  },
  {
    need: "Swap quotes",
    who: "a quote service",
    learns: "what you want to trade, and how much",
    fix: "swap-quotes",
  },
  {
    need: "The app itself",
    who: "a web host",
    learns: "that you opened your wallet, and when",
    fix: "local-wallet",
  },
]

// Counted from the table, so the level cards always match it.
const leaksClosedBy = (parts: Part[]) =>
  leaks.filter((leak) => parts.some((part) => part.id === leak.fix)).length

const yourNodeParts = [node, lightClient]
const yourWalletParts = yourWalletGroups.flatMap((group) => group.parts)

export const stages: Stage[] = [
  {
    id: "look",
    title: "See what leaks, and protect your money",
    intro:
      "Neither is required, and neither needs a node. The leak watcher shows what your current wallet sends today, so you can check what each level changes. A smart account doesn't make you more private, but it protects your money: a daily limit for your phone key, a way to swap a key, and recovery without a seed phrase. The exit drill's last two steps use it.",
    parts: [watcher, account, signer],
    groups: [
      { title: "See what leaks", parts: [watcher] },
      {
        title: "Protect your money with a smart account",
        parts: [account, signer],
      },
    ],
  },
  {
    id: "your-node",
    title: "Run your own node",
    intro:
      "Everything after this stands on it. A light client then checks every answer, so even your own node can't mislead you.",
    parts: yourNodeParts,
    level: {
      outcome:
        "No node company answers your wallet's questions, and no node can show you a balance that isn't true.",
      why: "No company sees what you look up or can feed you a wrong balance.",
      gain: `Closes ${leaksClosedBy(yourNodeParts)} of ${leaks.length} leaks`,
      effort:
        "Hard: a computer you leave running, a 1 TB or 4 TB disk, and up to a few days of syncing",
    },
  },
  {
    id: "your-wallet",
    title: "Run the wallet and its services yourself",
    intro:
      "Serve the wallet from your own computer, with every service it normally rents from a company rebuilt to read only your node. Anything that still reaches out fails loudly.",
    parts: yourWalletParts,
    groups: yourWalletGroups,
    level: {
      outcome:
        "Your wallet works even when every company's server is down, blocked or lying.",
      why: "Your wallet keeps working when company servers are down or blocked.",
      gain: `Closes ${leaksClosedBy(yourWalletParts)} more leaks`,
      effort: "Medium: one script on a Mac, pointed at your node",
    },
  },
  {
    id: "hide",
    title: "Hide where you are",
    intro: "For when your node isn't on your own network.",
    parts: [tor],
    level: {
      outcome:
        "Your node can sit on someone else's network without them seeing where you are.",
      why: "Reach your node from anywhere without showing where it is.",
      gain: "Hides where you are",
      effort: "Easy: one node setting and one address to paste",
    },
  },
]

export const exitDrillLevel = {
  id: "exit-drill",
  title: "Prove it: the exit drill",
  outcome: "Nobody stands between you and your funds.",
  why: "Check that you can still use your funds with every company cut off.",
  gain: "Proves it works",
  effort: "Easy: block outside servers, then run the five steps",
} satisfies LevelInfo & { id: string; title: string }

export const levels = [
  ...stages.flatMap((stage) =>
    stage.level ? [{ id: stage.id, title: stage.title, ...stage.level }] : []
  ),
  exitDrillLevel,
]

export const requirements: { label: string; value: ReactNode }[] = [
  {
    label: "Disk",
    value:
      "A 4 TB NVMe SSD with a DRAM cache, not QLC. This is the big one. The commands here keep all history, so they need it",
  },
  {
    label: "Or a 1 TB disk",
    value: (
      <>
        Enough for a node that keeps only recent history. You won&apos;t see
        older activity, and the first command here doesn&apos;t set it up: see{" "}
        <InlineLink href="#node">your own node</InlineLink>
      </>
    ),
  },
  { label: "Memory", value: "32 GB (16 GB at the very least)" },
  { label: "Internet", value: "A stable 24 Mbps or more" },
  {
    label: "Computer",
    value:
      "One you leave running. The node runs on Linux or macOS; the wallet needs a Mac",
  },
  { label: "Software", value: "Node.js, Homebrew and Go 1.24 or later" },
]

export const quickStart: {
  title: string
  where: string
  code: string
  after?: string
  unaudited?: boolean
}[] = [
  {
    title: "Start your node",
    where: "On the machine with the big disk. Syncing takes a few days.",
    code: '/bin/bash -c "$(curl -fsSL https://bgclient.io)"\n# then, from the buidlguidl-client folder:\nnode index.js --archive --debug-trace --proofs --tor',
  },
  {
    title: "Run the wallet and its services",
    unaudited: true,
    where:
      "On a Mac with Homebrew. The wallet's local mode is Mac-only for now, in desktop Chrome or Safari.",
    code: "git clone https://github.com/clawdbotatg/instant-wallet.git\ncd instant-wallet && ./run-local.sh",
    after: "In Settings: turn on No external traffic, and make Your relay.",
  },
  {
    title: "Start the leak watcher",
    unaudited: true,
    where: "On the same machine as the wallet.",
    code: "git clone https://github.com/austintgriffith/trainspotter\ncd trainspotter && go build -o trainspotter ./cmd/trainspotter && ./trainspotter",
  },
]

export const exitDrill = [
  { title: "Read", text: "See what you have." },
  { title: "Send", text: "Send everything to another address." },
  {
    title: "Revoke",
    text: "Revoke every old approval. Finding them still needs an outside service.",
  },
  { title: "Rotate", text: "Swap a key." },
  { title: "Recover", text: "Get back in with a lost key." },
]

export const limits: {
  title: string
  text: string
  items?: string[]
  coming?: ReactNode
}[] = [
  {
    title: "Some features still need an outside company",
    text: "Revoking approvals, card deposits, registering new names and WalletConnect.",
    items: [
      "Revoking approvals",
      "Card deposits",
      "Registering new names",
      "WalletConnect",
    ],
  },
  {
    title: "Sending shows your IP to other nodes",
    text: "Your node tells its peers about your transaction, and peers know your IP. Ethereum has no private way to broadcast yet.",
    coming:
      "No EIP or scheduled fix yet. Researchers have proposed passing a transaction through other nodes first, so peers can't tell where it started.",
  },
  {
    title: "Once a transaction lands, it's public",
    text: "There's no standard privacy pool in the default flow yet.",
    coming: (
      <>
        For now, move funds through a privacy pool such as{" "}
        <InlineLink href="https://privacypools.com">Privacy Pools</InlineLink>{" "}
        or <InlineLink href="https://railgun.org">Railgun</InlineLink> first.
        The EF&apos;s{" "}
        <InlineLink href="https://notes.ethereum.org/@niard/KohakuRoadmap">
          Kohaku
        </InlineLink>{" "}
        work is building these into wallets.
      </>
    ),
  },
  {
    title: "Passkey accounts need a relay to send",
    text: "Sending without one needs a future protocol upgrade.",
    coming: (
      <>
        Frame transactions (
        <InlineLink href="https://eips.ethereum.org/EIPS/eip-8141">
          EIP-8141
        </InlineLink>
        , a draft) would let the account pay its own gas.
      </>
    ),
  },
  {
    title: "A node still needs a big disk",
    text: "All history takes a 4 TB disk, and recent history alone still takes 1 TB. A light node that needs far less and still serves a wallet well isn't ready. Several teams are close.",
    coming: (
      <>
        <InlineLink href="/roadmap/statelessness/">Statelessness</InlineLink>{" "}
        would let a node check blocks without storing everything. The state
        change it needs (
        <InlineLink href="https://eips.ethereum.org/EIPS/eip-7864">
          EIP-7864
        </InlineLink>
        ) is still a draft, with no date.
      </>
    ),
  },
]

export const openQuestions = [
  "What the no-external-traffic switch's default should be.",
  "Whether Tor should be on by default or a choice.",
  "A browser wallet or a desktop wallet. A browser wallet may never be fully private; few people will install a desktop one.",
  "A kit people assemble from parts, or one package.",
]

export const allParts = stages.flatMap((s) => s.parts)
