import type { NodeService, NodeServiceAccess } from "@/lib/types"

/** Listing line from the adding-developer-tools node services criteria */
export const NODE_SERVICES_MIN_CROPS = 7

/** Keys of the `methodology-criterion-*` messages, in display order */
export const NODE_SERVICES_CRITERIA = [
  "live",
  "docs",
  "policies",
  "track-record",
  "no-harm",
  "score",
] as const

export const cropsTotal = ({ crops }: NodeService) =>
  crops.censorshipResistance + crops.openSource + crops.privacy + crops.security

const nodeServices: NodeService[] = [
  {
    id: "ankr",
    name: "Ankr",
    href: "https://www.ankr.com/rpc/eth/",
    docsHref:
      "https://www.ankr.com/docs/rpc-service/chains/chains-api/ethereum/",
    privacyHref: "https://www.ankr.com/privacy-policy/",
    statusHref: "https://www.ankr.com/rpc/health/",
    trustModel: "hybrid",
    crops: { censorshipResistance: 2, openSource: 1, privacy: 2, security: 2 },
    access: ["wallet-sign-in"],
    features: ["archive", "websocket"],
    testnets: [],
    lastVerified: "2026-12-06",
  },
  {
    id: "blockpi",
    name: "BlockPI",
    href: "https://blockpi.io/",
    docsHref: "https://docs.blockpi.io/build/api-reference/ethereum",
    privacyHref: "https://blockpi.io/privacy-policy/",
    statusHref: "https://status.blockpi.io/",
    sourceHref: "https://github.com/BlockPILabs/aggregator",
    trustModel: "own-nodes",
    crops: { censorshipResistance: 2, openSource: 2, privacy: 3, security: 2 },
    access: ["keyless"],
    features: ["archive", "trace", "websocket", "beacon"],
    testnets: [],
    lastVerified: "2026-12-06",
  },
  {
    id: "drpc",
    name: "dRPC",
    href: "https://drpc.org/",
    docsHref: "https://drpc.org/docs/ethereum-api",
    privacyHref: "https://drpc.org/privacy-policy",
    statusHref: "https://status.drpc.org/",
    sourceHref: "https://github.com/drpcorg/nodecore",
    trustModel: "router",
    crops: { censorshipResistance: 2, openSource: 2, privacy: 2, security: 3 },
    access: ["keyless"],
    features: ["archive", "websocket", "verified-responses"],
    testnets: [],
    lastVerified: "2026-12-06",
  },
  {
    id: "getblock",
    name: "GetBlock",
    href: "https://getblock.io/nodes/eth/",
    docsHref: "https://docs.getblock.dev/api-reference/ethereum-eth/",
    privacyHref: "https://getblock.io/privacy-policy/",
    statusHref: "https://status.getblock.io/",
    trustModel: "own-nodes",
    crops: { censorshipResistance: 2, openSource: 1, privacy: 2, security: 2 },
    access: ["wallet-sign-in"],
    features: ["archive", "trace", "websocket"],
    testnets: [],
    lastVerified: "2026-12-06",
  },
  {
    id: "onfinality",
    name: "OnFinality",
    href: "https://onfinality.io/en/networks/eth",
    docsHref: "https://documentation.onfinality.io/support/ethereum",
    privacyHref: "https://onfinality.io/en/privacy",
    statusHref: "https://status.onfinality.io",
    trustModel: "own-nodes",
    crops: { censorshipResistance: 2, openSource: 1, privacy: 2, security: 2 },
    access: ["keyless"],
    features: ["archive", "trace", "websocket"],
    testnets: ["Sepolia"],
    lastVerified: "2026-12-06",
  },
  {
    id: "pocket-network",
    name: "Pocket Network",
    href: "https://pocket.network/",
    docsHref: "https://docs.pocket.network/developers/supported-chains/",
    privacyHref: "https://pocket.network/privacy-policy/",
    sourceHref: "https://github.com/pokt-network/poktroll",
    trustModel: "decentralized",
    crops: { censorshipResistance: 3, openSource: 3, privacy: 2, security: 1 },
    access: ["keyless"],
    features: ["archive", "websocket"],
    testnets: ["Sepolia"],
    lastVerified: "2026-12-06",
  },
  {
    id: "quicknode",
    name: "QuickNode",
    href: "https://www.quicknode.com/chains/eth",
    docsHref: "https://www.quicknode.com/docs/ethereum",
    privacyHref: "https://www.quicknode.com/privacy",
    statusHref: "https://status.quicknode.com/",
    trustModel: "own-nodes",
    crops: { censorshipResistance: 2, openSource: 1, privacy: 2, security: 2 },
    access: ["x402"],
    features: ["archive", "trace", "websocket"],
    testnets: ["Sepolia", "Hoodi"],
    lastVerified: "2026-12-06",
  },
  {
    id: "tatum",
    name: "Tatum",
    href: "https://tatum.io/",
    docsHref: "https://docs.tatum.io/reference/rpc-ethereum",
    privacyHref: "https://tatum.io/privacy-policy",
    statusHref: "https://status.tatum.io",
    trustModel: "hybrid",
    crops: { censorshipResistance: 2, openSource: 1, privacy: 2, security: 2 },
    access: ["keyless"],
    features: ["archive", "trace", "websocket", "beacon"],
    testnets: ["Sepolia", "Hoodi"],
    lastVerified: "2026-12-06",
  },
  {
    id: "tenderly",
    name: "Tenderly",
    href: "https://tenderly.co/products/node",
    docsHref: "https://docs.tenderly.co/node-rpc/rpc-reference",
    privacyHref: "https://tenderly.co/privacy",
    statusHref: "https://status.tenderly.co/",
    trustModel: "own-nodes",
    crops: { censorshipResistance: 2, openSource: 1, privacy: 2, security: 2 },
    access: ["keyless"],
    features: ["archive", "websocket"],
    testnets: ["Sepolia"],
    lastVerified: "2026-12-06",
  },
]

/** Message keys of the value tags a service earns, in display order */
const ACCESS_TAG_KEYS: Record<NodeServiceAccess, string> = {
  keyless: "tag-keyless",
  "wallet-sign-in": "tag-wallet-sign-in",
  x402: "tag-x402",
}

export const nodeServiceTagKeys = (service: NodeService) => [
  ...service.access.map((access) => ACCESS_TAG_KEYS[access]),
  ...(service.sourceHref ? ["tag-open-source"] : []),
  ...(service.features.includes("verified-responses")
    ? ["tag-verified-responses"]
    : []),
]

export const sortedNodeServices = [...nodeServices].sort((a, b) =>
  a.name.localeCompare(b.name)
)

export default nodeServices
