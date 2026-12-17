import type { ReactNode } from "react"

import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

const Chip = ({ href, children }: { href: string; children: ReactNode }) => (
  <BaseLink
    href={href}
    className="rounded-full border bg-background px-3 py-1 text-sm text-body no-underline hover:border-primary hover:text-primary"
  >
    {children}
  </BaseLink>
)

const Connector = () => (
  <span aria-hidden className="mx-auto block h-4 w-px bg-body-light" />
)

const Layer = ({
  title,
  note,
  children,
  tone = "plain",
}: {
  title: string
  note?: string
  children?: ReactNode
  tone?: "plain" | "accent"
}) => (
  <div
    className={cn(
      "rounded-2xl border p-4",
      tone === "accent"
        ? "border-primary bg-primary-low-contrast"
        : "bg-background-highlight"
    )}
  >
    <p className="m-0 font-bold">{title}</p>
    {note && <p className="m-0 mt-1 text-sm text-body-medium">{note}</p>}
    {children && <div className="mt-3 flex flex-wrap gap-2">{children}</div>}
  </div>
)

const End = ({ children }: { children: ReactNode }) => (
  <p className="mx-auto my-0 flex h-10.5 w-fit items-center rounded-full border bg-background-highlight px-5 font-bold">
    {children}
  </p>
)

const KitDiagram = () => (
  <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[1fr_15rem]">
    <div>
      <End>You</End>
      <Connector />
      <Layer title="Wallet page, in your browser">
        <Chip href="#light-client">Light client: checks every number</Chip>
        <Chip href="#no-external-traffic">No external traffic</Chip>
      </Layer>
      <Connector />
      <Layer
        title="Wallet server, on your computer"
        note="Every service here reads only your node."
      >
        <Chip href="#indexer">Indexer: tokens and history</Chip>
        <Chip href="#prices">Prices</Chip>
        <Chip href="#simulator">Simulator</Chip>
        <Chip href="#clear-signing">Clear signing</Chip>
        <Chip href="#relay">Relay</Chip>
        <Chip href="#swap-quotes">Swap quotes</Chip>
        <Chip href="#apps">Apps</Chip>
        <Chip href="#names">Names</Chip>
      </Layer>
      <Connector />
      <Layer title="Your node" tone="accent">
        <Chip href="#node">Execution and consensus clients</Chip>
        <Chip href="#tor">Reach it over Tor</Chip>
      </Layer>
      <Connector />
      <End>Ethereum</End>
    </div>

    <div>
      {/* Label row matches the "You" pill, and the gap matches a connector, so
          the cards line up with the first layer. */}
      <p className="m-0 flex h-10.5 items-center text-sm text-body-medium">
        Beside it
      </p>
      <div className="mt-4 flex flex-col gap-3">
        <Layer title="A hardware signer">
          <Chip href="#hardware-signer">Holds the strong key</Chip>
        </Layer>
        <Layer title="A leak watcher">
          <Chip href="#leak-watcher">Shows what still leaves</Chip>
        </Layer>
      </div>
    </div>
  </div>
)

export default KitDiagram
