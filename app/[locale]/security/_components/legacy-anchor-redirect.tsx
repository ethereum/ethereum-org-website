"use client"

import { useEffect } from "react"

import { useRouter } from "@/i18n/navigation"

// Anchors from the pre-2026 single-page /security/ guide, which external sites
// still deep-link. Hashes never reach the server, so redirects can't map them.
const LEGACY_ANCHORS: Record<string, string> = {
  "crypto-security": "/security/ethereum/",
  "level-up-your-knowledge": "/security/ethereum/",
  "wallet-security": "/security/ethereum/#protect-your-recovery-phrase",
  "protect-private-keys": "/security/ethereum/#protect-your-recovery-phrase",
  "screenshot-private-keys": "/security/ethereum/#protect-your-recovery-phrase",
  "use-hardware-wallet": "/security/ethereum/#use-a-hardware-wallet",
  "try-hardware-wallet": "/security/ethereum/#use-a-hardware-wallet",
  "double-check-transactions": "/security/ethereum/#read-before-you-sign",
  "spend-limits":
    "/security/ethereum/#manage-approvals-permits-and-delegations",
  "common-scams": "/security/scams/",
  "ad-phishing": "/security/scams/#hacked-accounts",
  giveaway: "/security/scams/#celebrity-giveaways",
  "social-media-hacks": "/security/scams/#hacked-accounts",
  "celebrity-giveaway": "/security/scams/#celebrity-giveaways",
  "support-scams": "/security/scams/#fake-support",
  "eth2-token-scam": "/security/scams/#fake-upgrades-and-migrations",
  "phishing-scams": "/security/scams/#phishing-sites",
  "broker-scams": "/security/scams/#fake-brokers",
  "mining-pool-scams": "/security/scams/#fake-yield",
  "airdrop-scams": "/security/scams/#airdrop-bait",
  "delegation-phishing": "/security/scams/#delegation-phishing",
  "permit-phishing": "/security/scams/#permit-phishing",
  "address-poisoning": "/security/scams/#address-poisoning",
  "web-security": "/security/online/",
  "use-strong-passwords": "/security/online/#use-a-password-manager",
  "good-password-practices": "/security/online/#use-a-password-manager",
  "use-unique-passwords": "/security/online/#use-a-password-manager",
  "use-password-manager": "/security/online/#use-a-password-manager",
  "try-password-manager": "/security/online/#use-a-password-manager",
  "two-factor-authentication": "/security/online/#two-factor-authentication",
  "security-keys": "/security/online/#two-factor-authentication",
  "uninstall-browser-extensions": "/security/online/#keep-your-devices-safe",
  "browser-extension-safety": "/security/online/#keep-your-devices-safe",
  "further-reading": "/security/scams/#further-reading",
  "reading-web-security": "/security/online/#further-reading",
  "reading-crypto-security": "/security/ethereum/#further-reading",
  "reading-scam-education": "/security/scams/#further-reading",
}

const LegacyAnchorRedirect = () => {
  const router = useRouter()

  useEffect(() => {
    const target = LEGACY_ANCHORS[window.location.hash.slice(1)]
    if (target) router.replace(target)
  }, [router])

  return null
}

export default LegacyAnchorRedirect
