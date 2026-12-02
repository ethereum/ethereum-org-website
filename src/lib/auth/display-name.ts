/**
 * Display names: what a learner is called in the header and on their profile.
 * Shared by the browser (instant feedback) and the server (which enforces
 * them, plus a word filter: `name-filter.ts`).
 */

export const DISPLAY_NAME_MIN = 2
export const DISPLAY_NAME_MAX = 24

/** Why a display name is refused; each has a `component-account` message.
 * `language` comes from the server's word filter only */
export type DisplayNameProblem =
  | "length"
  | "characters"
  | "link"
  | "reserved"
  | "language"

/** `0x1234…abcd`: enough to recognise a wallet, not to read it out */
export const truncateAddress = (address: string) =>
  `${address.slice(0, 6)}…${address.slice(-4)}`

const ADDRESS = /^0x[0-9a-f]{40}$/i

// Generated names stay English in every locale. Brand names (Fox, Ledger,
// Kraken, Unicorn...) are left out on purpose
// prettier-ignore
export const NAME_ADJECTIVES = [
  "Atomic", "Bold", "Bonded", "Brave", "Breezy", "Bright", "Calm", "Candid",
  "Cheerful", "Chill", "Clever", "Composable", "Cosmic", "Cozy", "Crafty",
  "Curious", "Daring", "Eager", "Electric", "Epic", "Fearless", "Finalized",
  "Fluent", "Frosty", "Gallant", "Gasless", "Gentle", "Glowing", "Golden",
  "Grand", "Happy", "Hardy", "Hashed", "Honest", "Hopeful", "Humble",
  "Immutable", "Jolly", "Keen", "Kind", "Lively", "Loyal", "Lucky", "Lunar",
  "Mellow", "Merry", "Mighty", "Mindful", "Minted", "Modular", "Nimble",
  "Noble", "Optimistic", "Patient", "Peppy", "Plucky", "Polite", "Proud",
  "Quick", "Quiet", "Radiant", "Rapid", "Savvy", "Serene", "Sharp", "Shiny",
  "Signed", "Sincere", "Snappy", "Solar", "Sovereign", "Sparkly", "Spry",
  "Staked", "Steady", "Stellar", "Sunny", "Swift", "Thrifty", "Tidy",
  "Trustless", "Trusty", "Upbeat", "Valiant", "Verified", "Vivid", "Wise",
  "Witty", "Zealous", "Zesty", "Zippy",
]

// prettier-ignore
export const NAME_NOUNS = [
  "Attester", "Badger", "Beacon", "Beaver", "Block", "Bridge", "Builder",
  "Byte", "Comet", "Contract", "Dolphin", "Dragon", "Epoch", "Explorer",
  "Falcon", "Gecko", "Gnome", "Gwei", "Hedgehog", "Heron",
  "Koala", "Lynx", "Mammoth", "Merkle", "Moth", "Narwhal", "Newt", "Node",
  "Nomad", "Nonce", "Octopus", "Opcode", "Oracle", "Orca", "Otter", "Owl",
  "Panda", "Penguin", "Phoenix", "Pilot", "Pioneer", "Proposer", "Prover",
  "Puffin", "Quokka", "Ranger", "Raven", "Relayer", "Robin", "Robot", "Rollup",
  "Scout", "Seal", "Sequencer", "Shard", "Signer", "Slot", "Sloth", "Sparrow",
  "Squid", "Staker", "Tapir", "Tinkerer", "Token", "Toucan", "Turtle",
  "Validator", "Vault", "Verifier", "Voyager", "Wallet", "Walrus", "Wei",
  "Wizard", "Wombat", "Yak", "Zebra",
]

const randomIndex = (length: number) =>
  crypto.getRandomValues(new Uint32Array(1))[0] % length

/**
 * A new account's starting name, e.g. "Curious Validator". Names needn't be
 * unique: only their owner sees them, beside a per-account avatar
 */
export const generateDisplayName = () =>
  `${NAME_ADJECTIVES[randomIndex(NAME_ADJECTIVES.length)]} ${NAME_NOUNS[randomIndex(NAME_NOUNS.length)]}`

/** Still the name the account was given (no custom name chosen yet) */
export const isGeneratedName = (name: string) => {
  const [adjective, noun, ...rest] = name.split(" ")
  return (
    !rest.length &&
    NAME_ADJECTIVES.includes(adjective) &&
    NAME_NOUNS.includes(noun)
  )
}

/** A stored name as shown: wallet-address names are truncated */
export const displayName = (name: string) =>
  ADDRESS.test(name) ? truncateAddress(name) : name

/**
 * Tidied before checking or saving: one form of each character, no invisible
 * or direction-changing characters, single spaces
 */
export const normalizeDisplayName = (raw: string) =>
  raw.normalize("NFKC").replace(/\p{C}/gu, "").replace(/\s+/g, " ").trim()

// Letters, marks and numbers in any script, plus a little punctuation
const ALLOWED = /^[\p{L}\p{M}\p{N} ._'-]+$/u
// Anything that reads as a site, should names ever be shown to others
const LINK = /(https?:|www\.|\.[a-z]{2,}(\s|$)|@)/i
// Names that would pass for the site or its team: whole words, so
// "badminton" is fine
const RESERVED =
  /ethereum\s*\.?\s*org|ethereum\s*foundation|\b(admin|moderator|official|support|staff)\b/i

/** The first problem with an already-normalized name, or null */
export const displayNameProblem = (name: string): DisplayNameProblem | null => {
  const length = [...name].length
  if (length < DISPLAY_NAME_MIN || length > DISPLAY_NAME_MAX) return "length"
  if (LINK.test(name)) return "link"
  if (!ALLOWED.test(name)) return "characters"
  if (RESERVED.test(name)) return "reserved"
  return null
}

/**
 * Seed for an account's avatar: a hash of its id, so the picture is stable
 * and unique per account (whatever the name) without showing the id itself
 */
export const avatarSeed = async (accountId: string) => {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`avatar:${accountId}`)
  )
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
}
