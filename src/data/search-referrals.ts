/**
 * Sibling EF sites that authoritatively own topics ethereum.org does not.
 *
 * These route the question instead of letting the model assemble a plausible answer out of
 * tangentially related site text. The failure they exist for: "how do I get Devcon
 * tickets?" answered from the contributor-rewards page, which mentions Devcon tickets as a
 * perk. Every citation was real and the answer was wrong -- a class no recall metric sees.
 *
 * Deliberately not crawled. Authority is small and stable; their content is neither, and a
 * stale answer about ticket sale dates is worse than no answer. A `source` is the
 * exception: a sibling's own `llms-full.txt`, read at answer time, so it can't go stale.
 *
 * `triggers` are matched literally against the query. The spike matched on embeddings too;
 * without them a near-miss simply does not route, which is the safe direction to fail.
 *
 * A `see-also` referral is the exception: ethereum.org covers the topic, but the sibling
 * site is where it changes first. The answer still comes from the excerpts, grounded in
 * the site's own pages on it (`ground`), and points to the sibling for the latest.
 */

export interface Referral {
  name: string
  /** Prefixes its cited sections and joins `name` on the link, so readers connect the two. */
  short?: string
  url: string
  /** What the site owns, in the words a reader would use. Goes to the model verbatim. */
  owns: string
  triggers: string[]
  /** Answer from the excerpts and point here for the latest, instead of handing off. */
  mode?: "see-also"
  /** Site paths always included as excerpts when this referral matches, best first. */
  ground?: string[]
  /** The sibling's `llms-full.txt`, whose best-matching sections are cited alongside. */
  source?: string
  /** Named so broadly ("ef", "blog") that a see-also topic in the same question wins. */
  broad?: true
}

export const SEARCH_REFERRALS: Referral[] = [
  {
    name: "Devcon",
    url: "https://devcon.org/",
    owns: "Devcon conference tickets, ticket sales dates, ticket prices and tiers, registration, the schedule and agenda, speakers and talks, the venue and host city, travel, visas, accommodation, scholarships and financial aid, volunteering, and sponsorship. Devcon is Ethereum's flagship developer conference, organised separately from ethereum.org.",
    // Devconnect is folding into Devcon, so it routes here rather than getting its own
    // record. Past editions land here too, which is still the best available answer.
    triggers: ["devcon", "devconnect"],
  },
  {
    name: "Ethereum Foundation",
    url: "https://ethereum.foundation/",
    broad: true,
    owns: "The Ethereum Foundation as an organization: what the EF is, its mission and philosophy, its teams and people, leadership, annual reports and financial disclosures, the treasury, governance of the Foundation itself, jobs and open roles, press and media contact, and how to contact the EF.",
    triggers: [
      "ef",
      "ethereum foundation",
      "ef jobs",
      "ef report",
      "ef treasury",
      "ef team",
    ],
  },
  {
    name: "Ethereum Foundation Blog",
    url: "https://blog.ethereum.org/",
    broad: true,
    owns: "Official announcements and release notes: client releases, network upgrade and fork announcements, security advisories and disclosures, testnet and devnet news, research updates, grant round announcements, and time-sensitive statements from the Ethereum Foundation. Posts are dated statements of what was true when published.",
    triggers: [
      "blog",
      "blog post",
      "blog posts",
      "release notes",
      "security advisory",
    ],
  },
  {
    name: "Ecosystem Support Program",
    url: "https://esp.ethereum.foundation/",
    owns: "Ethereum Foundation grants and funding for builders: how to apply for a grant, eligibility, application deadlines and timelines, grant sizes, the Ecosystem Support Program process, small grants, academic grants, past grantees, and what the EF funds.",
    triggers: ["grant", "grants", "funding", "esp"],
  },
  {
    name: "Ethereum Improvement Proposals",
    url: "https://eips.ethereum.org/",
    owns: "The canonical text and status of individual Ethereum Improvement Proposals and ERCs: full specifications, EIP numbers, authors, status (draft, review, last call, final, stagnant, withdrawn), the EIP process itself, and which EIPs are included in a given network upgrade.",
    triggers: ["eip", "eip status", "eip spec"],
  },
  {
    name: "Staking Launchpad",
    url: "https://launchpad.ethereum.org/",
    // /staking covers general staking well and has to win, so this routes only on a
    // literal match -- in the spike, similarity could not separate the two.
    owns: "The step-by-step flow for activating a solo validator: generating validator keys and the deposit data file, the deposit ceremony, running the key generation CLI, the 32 ETH deposit transaction itself, client selection during setup, and the checklist for going live as a validator.",
    triggers: [
      "launchpad",
      "validator keys",
      "deposit data",
      "activate validator",
    ],
  },
  {
    name: "Ethereum Post-Quantum and AI",
    short: "PQAI27",
    url: "https://pq.ethereum.org/",
    source: "https://pq.ethereum.org/llms-full.txt",
    owns: "Ethereum's quantum resistance and AI security effort (PQAI): the current timeline and target dates, the upgrade plan and the network upgrades and EIPs it depends on, what users, wallets and developers will need to do and when, and the latest status updates.",
    mode: "see-also",
    ground: [
      "/roadmap/security/quantum-resistance/",
      "/security/",
      "/roadmap/security/ai-resilience/",
    ],
    triggers: [
      "quantum",
      "postquantum",
      "pqc",
      "q day",
      "shor",
      "pqai",
      "pqai27",
      "bunker mode",
      "ai security",
      "ai resilience",
    ],
  },
]
