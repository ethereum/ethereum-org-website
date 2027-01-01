import type { Meta, StoryObj } from "@storybook/nextjs"

import { EXAM_ID, getCourse, getLesson } from "@/data/courses"

import type { ExamSession } from "../exam-session"
import LessonPlayer from "../lesson-player"

const meta = {
  title: "Components / Features / Courses / LessonPlayer",
  component: LessonPlayer,
  tags: ["autodocs"],
  // Fixed seed: the same option order on every load
  args: { shuffleSeed: "storybook" },
  parameters: {
    layout: "padded",
    // PoC: still changing too fast for visual snapshots to be worth the quota
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        component:
          "Runs one lesson from `src/data/courses`: concept, choice, order, match, fill and interactive steps, with Brilliant-style check/feedback and a completion screen. Completing a lesson writes XP and streak to localStorage (`ethereum-org-course-progress`), so playing a story to the end changes the progress shown on `/courses`. All strings come from the `page-courses` namespace by key convention; a missing key renders as its raw key tail.",
      },
    },
  },
} satisfies Meta<typeof LessonPlayer>

export default meta

type Story = StoryObj<typeof meta>

/** Args for one lesson; `types` keeps only the steps of those types */
const lessonArgs = (courseId: string, lessonId: string, types?: string[]) => {
  const { lesson } = getLesson(courseId, lessonId)!
  return {
    courseId,
    lesson: types
      ? {
          ...lesson,
          steps: lesson.steps.filter(({ type }) => types.includes(type)),
        }
      : lesson,
  }
}

const keys = getLesson("wallets", "keys")!
/** Includes the gas-fee slider widget */
export const GasFees: Story = {
  args: lessonArgs("gas", "units"),
}

/** Includes the key-pair widget (viem, loaded on demand) */
export const WalletKeys: Story = {
  args: {
    courseId: "wallets",
    lesson: keys.lesson,
    nextLessonId: keys.next?.id,
  },
}

/** Includes the drag-and-drop / tap-to-order step */
export const TransactionLifecycle: Story = {
  args: lessonArgs("sending", "lifecycle"),
}

/** Includes the chain-tamper widget */
export const BreakTheChain: Story = {
  args: lessonArgs("blockchains", "chain"),
}

/** Includes the custody-sort widget (tap-to-place, three groups) */
export const WhoHoldsTheKeys: Story = {
  args: lessonArgs("wallets", "custody"),
}

/** Includes the gas-limit sandbox (lower or raise the suggested limit, see what you pay) */
export const FailedTransactions: Story = {
  args: lessonArgs("gas", "failed"),
}

/** Includes the node-network widget (switch nodes off and on, watch one sync) */
export const BlockchainNodes: Story = {
  args: lessonArgs("blockchains", "nodes"),
}

/** Includes the next-page widget (puzzle race vs locked-up ETH, try to cheat) */
export const AgreeingOnTheNextPage: Story = {
  args: lessonArgs("blockchains", "consensus"),
}

/** Includes the node-network widget's Ethereum skin (try to switch it off) */
export const WhoKeepsEthereumRunning: Story = {
  args: lessonArgs("ethereum", "running"),
}

/** Includes the base-fee widget (add full, half-full or empty blocks) */
export const BaseFee: Story = {
  args: lessonArgs("gas", "fees"),
}

/** Includes the nonce-queue widget (replace the stuck transaction) */
export const StuckTransaction: Story = {
  args: lessonArgs("gas", "stuck"),
}

/** Includes the slot-calc widget (blocks per hour from selectable key values) */
export const SlotsAndEpochs: Story = {
  args: lessonArgs("proof-of-stake", "slots"),
}

/** Includes the validator-sort widget (sort skin, three groups) */
export const ValidatorPenalties: Story = {
  args: lessonArgs("proof-of-stake", "penalties"),
}

/** Includes the ether-sort widget (Ethereum the network or ETH the money) */
export const EthereumVsEth: Story = {
  args: lessonArgs("eth", "what"),
}

/** Includes the supply-balance widget (snap slider, find where burn matches issuance) */
export const EtherSupply: Story = {
  args: lessonArgs("eth", "supply"),
}

/** Includes the jar-contract sandbox (a payout, a refused creator and a refused edit unlock Continue) */
export const SmartContractJar: Story = {
  args: lessonArgs("smart-contracts", "what"),
}

/** Sending course: the number-free fee-meter sandbox (find all three outcomes) */
export const SendingFees: Story = {
  args: lessonArgs("sending", "fees"),
}

/** Sending course: the next-block puzzle (fill a block with the biggest tips) */
export const SendingLine: Story = {
  args: lessonArgs("sending", "line"),
}

/** Sending course: `failed-sorter`, the call sorter's failed-payment set */
export const SendingFailed: Story = {
  args: lessonArgs("sending", "failed"),
}

/** Everyday course: the shared-notebook sandbox (add a line, then edit an old one) */
export const EverydayNotebook: Story = {
  args: lessonArgs("everyday", "notebook"),
}

/** Everyday course: the mailbox sandbox (drop a letter, try a wrong key, open) */
export const EverydayMailbox: Story = {
  args: lessonArgs("everyday", "mailbox"),
}

/** Everyday course: `snack-machine`, the vending machine with coins */
export const EverydaySnackMachine: Story = {
  args: lessonArgs("everyday", "machine"),
}

/** Everyday course: `cash-sort`, a two-group skin of the sort widget */
export const EverydayCashSort: Story = {
  args: lessonArgs("everyday", "cash"),
}

/** Everyday course: the postage puzzle (more stamps for bigger parcels, the check inside never counts) */
export const EverydayPostage: Story = {
  args: lessonArgs("everyday", "stamp"),
}

/** Everyday course: `spare-key-sort`, where to hide a spare key */
export const EverydaySpareKeySort: Story = {
  args: lessonArgs("everyday", "undo"),
}

/** Wallets course: the restore-wallet sandbox (viem, loaded on demand) and `phrase-sort` */
export const WalletRecovery: Story = {
  args: lessonArgs("wallets", "recovery"),
}

/** Wallets course: `popup-sort`, a three-group skin of the sort widget */
export const WalletConnectSignSend: Story = {
  args: lessonArgs("wallets", "connect"),
}

/** Layer 2 course: `fee-lanes` (quiet or busy day, Ethereum or a layer 2) */
export const Layer2Lanes: Story = {
  args: lessonArgs("layer-2", "lanes"),
}

/** Layer 2 course: `parcel-pack` (two trips of different sizes) */
export const Layer2Parcels: Story = {
  args: lessonArgs("layer-2", "parcels"),
}

/** Layer 2 course: `network-match` (graded, one network per payment) */
export const Layer2Networks: Story = {
  args: lessonArgs("layer-2", "networks"),
}

/** Layer 2 course: `bridge-move`, the wrap-eth widget as a bridge with coin icons */
export const Layer2Bridge: Story = {
  args: lessonArgs("layer-2", "bridge"),
}

/** Layer 2 course: `wallet-network` (graded, spot the network on a wallet screen) */
export const Layer2Check: Story = {
  args: lessonArgs("layer-2", "check"),
}

/** Rollups course: `rollup-replay` (rebuild state from the posted batch) */
export const RollupsPosted: Story = {
  args: lessonArgs("rollups", "posted"),
}

/** Rollups course: `fraud-challenge` (graded, challenge the bad batch) */
export const RollupsOptimistic: Story = {
  args: lessonArgs("rollups", "optimistic"),
}

/** Rollups course: `proof-check` (verify, tamper, verify again) */
export const RollupsZk: Story = {
  args: lessonArgs("rollups", "zk"),
}

/** Rollups course: `exit-race` (own bridge vs fast bridge, through time) */
export const RollupsExits: Story = {
  args: lessonArgs("rollups", "exits"),
}

/** Rollups course: `bridge-backing` (redeem, exploit, redeem again) */
export const RollupsRisk: Story = {
  args: lessonArgs("rollups", "risk"),
}

/** Trading and lending: `pool-swap` sandbox (bigger trade, worse price) */
export const TradingPool: Story = {
  args: lessonArgs("trading-and-lending", "pool"),
}

/** Trading and lending: `swap-limit` puzzle (pick a price limit, see two cases) */
export const TradingLimit: Story = {
  args: lessonArgs("trading-and-lending", "limit"),
}

/** Trading and lending: `collateral` sandbox (borrow, then let the deposit drop) */
export const TradingBorrow: Story = {
  args: lessonArgs("trading-and-lending", "borrow"),
}

/** Trading and lending: `reward-sort`, a four-group skin of the sort widget */
export const TradingRewards: Story = {
  args: lessonArgs("trading-and-lending", "rewards"),
}

/** Scams: `red-flag-sort`, a four-group skin of the sort widget */
export const ScamsPlaybook: Story = {
  args: lessonArgs("scams", "playbook"),
}

/** Scams: `site-check`, the address-check puzzle with web addresses */
export const ScamsLookalike: Story = {
  args: lessonArgs("scams", "lookalike"),
}

/** Scams: `sign-request`, a skin of the risk-spot widget (flag every risky row) */
export const ScamsSignatures: Story = {
  args: lessonArgs("scams", "signatures"),
}

/** Scams: `claim-site`, a skin of the risk-spot widget (a free token's claim page) */
export const ScamsBait: Story = {
  args: lessonArgs("scams", "bait"),
}

const wallets = getCourse("wallets")!

// The real key is private, so grading is mocked: a fail, which reports the
// score only
const mockExamSession: ExamSession = {
  attemptsLeft: 1,
  answered: {},
  submit: async () => true,
  finish: async () => ({ score: 0.5, passed: false, attemptsLeft: 1 }),
  restart: () => {},
}

/** Course check (`exam`): answers saved without a verdict, graded at the end by the server; mocked here */
export const CourseCheck: Story = {
  args: {
    courseId: "wallets",
    lesson: {
      id: EXAM_ID,
      steps: wallets.exam.map((q) => ({ ...q, correct: [] })),
    },
    exam: true,
    examSession: mockExamSession,
    nextCourseId: "blockchains",
  },
}

/** How Ethereum changes: `eip-sort`, a two-group skin of the sort widget */
export const UpgradesEipSort: Story = {
  args: lessonArgs("upgrades", "eips"),
}

/** How Ethereum changes: the client-bug sandbox (break a client in three networks) */
export const UpgradesClientBug: Story = {
  args: lessonArgs("upgrades", "clients"),
}

/** Smart accounts: the account-rules puzzle (pick rules for three situations) */
export const SmartAccountRules: Story = {
  args: lessonArgs("smart-accounts", "rules"),
}

/** Smart accounts: the delegation-check puzzle (spot the dangerous request) */
export const SmartAccountDelegationCheck: Story = {
  args: lessonArgs("smart-accounts", "risks"),
}

/** Match step on its own: tap a term, then its match */
export const MatchPairs: Story = {
  args: lessonArgs("wallets", "custody", ["match"]),
}

/** Fill step on its own: tap words from the bank into the gaps */
export const FillTheGaps: Story = {
  args: lessonArgs("eth", "supply", ["fill"]),
}

/** Tokens course: `token-check`, pick the real token by its contract address */
export const TokensRealToken: Story = {
  args: lessonArgs("tokens", "name", ["interactive"]),
}

/** Tokens course: `backing-vaults` sandbox (drop the price until both vaults fall short) */
export const TokensBackingVaults: Story = {
  args: lessonArgs("tokens", "steady", ["interactive"]),
}

/** NFTs course: `nft-host` sandbox (take the picture host offline) */
export const NftsPictureHost: Story = {
  args: lessonArgs("nfts", "own", ["interactive"]),
}

/** NFTs course: `nft-approval`, pick the narrowest listing permission */
export const NftsApproveAll: Story = {
  args: lessonArgs("nfts", "approve", ["interactive"]),
}
