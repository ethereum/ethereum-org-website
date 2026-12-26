import { expect, test } from "@playwright/test"

import {
  closeEmDashes,
  collapseRepeatedCitations,
  headingsAsBold,
  isAllowedAnswerLink,
  matchReferral,
  referralLabel,
  scrubQuery,
  siblingSite,
  withCitationLinks,
} from "@/lib/utils/ask"

import {
  buildMessages,
  Citations,
  citedSources,
  groupExcerpts,
  isBareBuyName,
  matchBuyQuery,
  rankSections,
  sectionsFromLlmsText,
  withLeads,
} from "../../../app/api/ask/grounding"
import { POST } from "../../../app/api/ask/route"

const record = (url: string, content: string) => ({
  url,
  content,
  headings: ["Staking", "Solo staking"],
})

test.describe("groupExcerpts", () => {
  test("collapses a page's sections into one numbered excerpt", () => {
    // Numbering sections separately invites [2][3][5] citations that are all one link.
    const excerpts = groupExcerpts([
      record("/staking/", "first"),
      record("/staking/", "second"),
      record("/gas/", "third"),
    ])
    expect(excerpts).toHaveLength(2)
    expect(excerpts[0].text).toBe("first\n\nsecond")
    expect(excerpts[1].url).toBe("/gas/")
  })

  test("caps pages, so one page cannot spend the whole budget", () => {
    const many = ["/a/", "/b/", "/c/", "/d/"].map((url) => record(url, "x"))
    expect(groupExcerpts(many, { maxPages: 2 })).toHaveLength(2)
  })

  test("caps how much of one page is handed over", () => {
    const sections = ["a", "b", "c", "d"].map((text) => record("/a/", text))
    expect(groupExcerpts(sections, { sectionsPerPage: 2 })[0].text).toBe(
      "a\n\nb"
    )
  })

  test("orders documentation ahead of video transcripts", () => {
    // Left in rank order a governance talk led a question about gas fees.
    const excerpts = groupExcerpts([
      record("https://ethereum.org/videos/talk/#x", "talk"),
      record("https://ethereum.org/gas/#y", "docs"),
    ])
    expect(excerpts.map((e) => e.text)).toEqual(["docs", "talk"])
  })

  test("keeps a couple of videos rather than dropping them", () => {
    // Excluding them took "what happens if I lose my seed phrase" from nine pages to one.
    const videos = ["a", "b", "c"].map((slug) =>
      record(`https://ethereum.org/videos/${slug}/#x`, slug)
    )
    expect(groupExcerpts(videos, { maxVideoPages: 2 })).toHaveLength(2)
  })
})

test.describe("withLeads", () => {
  const excerpt = {
    url: "/dao/#launch",
    headings: ["DAO"],
    text: "Launch a DAO",
  }

  test("puts the page's opening paragraph first", () => {
    const leads = new Map([["/dao/", "A DAO is..."]])
    expect(withLeads([excerpt], leads)[0].text).toBe(
      "A DAO is...\n\nLaunch a DAO"
    )
  })

  test("does not repeat a lead the excerpt already holds", () => {
    const leads = new Map([["/dao/", "Launch a DAO"]])
    expect(withLeads([excerpt], leads)[0].text).toBe("Launch a DAO")
  })
})

test.describe("matchBuyQuery", () => {
  test("routes a payment app or exchange named anywhere in the query", () => {
    // Real no-match asks from the issue: a local app, a bank, an exchange.
    expect(matchBuyQuery("easypaisa")).toBe(true)
    expect(matchBuyQuery("how to buy eth with JazzCash")).toBe(true)
    expect(matchBuyQuery("islami bank plc")).toBe(true)
    expect(matchBuyQuery("Toobit")).toBe(true)
    expect(matchBuyQuery("can I use opay?")).toBe(true)
  })

  test("normalises punctuation, so m-pesa and M PESA both match", () => {
    expect(matchBuyQuery("buy ETH with M-Pesa")).toBe(true)
    expect(matchBuyQuery("mpesa")).toBe(true)
    expect(matchBuyQuery("google pay")).toBe(true)
  })

  test("matches whole words only", () => {
    expect(matchBuyQuery("opaque")).toBe(false)
    expect(matchBuyQuery("upington")).toBe(false)
  })

  test("matches everyday words only as the whole query", () => {
    expect(matchBuyQuery("wave")).toBe(true)
    expect(matchBuyQuery("Dana")).toBe(true)
    expect(matchBuyQuery("what is a wave of liquidations")).toBe(false)
    expect(matchBuyQuery("rocket")).toBe(false)
    expect(matchBuyQuery("dbbl rocket")).toBe(true)
  })

  test("leaves other queries and wallet names alone", () => {
    expect(matchBuyQuery("")).toBe(false)
    expect(matchBuyQuery("what is proof of stake")).toBe(false)
    expect(matchBuyQuery("trust wallet")).toBe(false)
  })
})

test.describe("isBareBuyName", () => {
  test("routes a bare payment app or exchange name before search", () => {
    expect(isBareBuyName("bkash")).toBe(true)
    expect(isBareBuyName("Toobit")).toBe(true)
    expect(isBareBuyName("dbbl rocket")).toBe(true)
    expect(isBareBuyName("buy ETH with M-Pesa")).toBe(true)
    expect(isBareBuyName("can I use opay?")).toBe(true)
    expect(isBareBuyName("Dana")).toBe(true)
  })

  test("leaves a name inside a real question to search", () => {
    expect(isBareBuyName("coinbase wallet")).toBe(false)
    expect(isBareBuyName("bridge from binance")).toBe(false)
    expect(isBareBuyName("what is a wave of liquidations")).toBe(false)
    expect(isBareBuyName("rocket")).toBe(false)
    expect(isBareBuyName("")).toBe(false)
  })
})

test.describe("matchReferral", () => {
  test("routes a question the site does not own", () => {
    // The failure this exists for: answered from the contributor-rewards page, with
    // real citations and a wrong answer.
    expect(matchReferral("how do I get devcon tickets")?.name).toBe("Devcon")
  })

  test("matches whole words only", () => {
    expect(
      matchReferral("who is the recipient of a transaction")
    ).toBeUndefined()
    expect(matchReferral("what is eip 1559")?.name).toBe(
      "Ethereum Improvement Proposals"
    )
  })

  test("prefers the longest trigger, so the specific site wins", () => {
    // "validator keys" is the Launchpad's; a bare staking question is not.
    expect(matchReferral("how do I generate validator keys")?.name).toBe(
      "Staking Launchpad"
    )
    expect(matchReferral("how do I stake my eth")).toBeUndefined()
  })

  test("is case and punctuation insensitive", () => {
    expect(matchReferral("Apply for a GRANT?")?.name).toBe(
      "Ecosystem Support Program"
    )
  })

  test("points quantum questions to pq.ethereum.org", () => {
    const pq = "https://pq.ethereum.org/"
    expect(
      matchReferral("Should I migrate my ETH to a quantum-safe wallet?")?.url
    ).toBe(pq)
    // Typed on a Turkish keyboard, as seen in the search logs.
    expect(matchReferral("PQAI27")?.url).toBe(pq)
    expect(matchReferral("pqaı27")?.url).toBe(pq)
    // Portuguese and Spanish shorthand for "why", not post-quantum.
    expect(matchReferral("pq o gas é tão caro")).toBeUndefined()
  })

  test("returns the trigger that matched", () => {
    expect(matchReferral("What is bunker mode?")?.trigger).toBe("bunker mode")
  })

  test("a see-also topic beats a broad handoff", () => {
    // A handoff would refuse to answer a question about the plan itself.
    expect(
      matchReferral("what is the ethereum foundation's quantum plan")?.mode
    ).toBe("see-also")
  })

  test("a specific handoff still beats a see-also topic", () => {
    expect(
      matchReferral(
        "How do I apply for an ESP grant for post-quantum research?"
      )?.name
    ).toBe("Ecosystem Support Program")
    expect(matchReferral("devcon talks on quantum")?.name).toBe("Devcon")
  })

  test("tolerates a one-letter typo in a see-also topic", () => {
    const pq = "https://pq.ethereum.org/"
    for (const typo of [
      "quatum",
      "quantom",
      "qauntum",
      "quanttum",
      "postquantom",
    ])
      expect(
        matchReferral(`steps for validators against ${typo} threat`)?.url
      ).toBe(pq)
    expect(matchReferral("quatum")?.trigger).toBe("quantum")
  })

  test("needs the exact word for short triggers and handoffs", () => {
    // "shor" and "pqai" are too short to guess at; a handoff refuses to answer.
    expect(matchReferral("short answer please")).toBeUndefined()
    expect(matchReferral("pqa")).toBeUndefined()
    expect(matchReferral("finding a wallet")).toBeUndefined()
    expect(matchReferral("devcom")).toBeUndefined()
  })

  test("labels a referral with its short name", () => {
    expect(referralLabel(matchReferral("pqai27")!)).toBe(
      "Ethereum Post-Quantum and AI (PQAI27)"
    )
    expect(referralLabel(matchReferral("devcon tickets")!)).toBe("Devcon")
  })

  test("names the sibling site an answer reads", () => {
    expect(siblingSite("bunker mode")).toBe("pq.ethereum.org")
    // Handed off, not read.
    expect(siblingSite("devcon talks on quantum")).toBeUndefined()
    expect(siblingSite("what is staking")).toBeUndefined()
  })
})

test.describe("headingsAsBold", () => {
  test("turns # headings into a bold line of their own", () => {
    expect(headingsAsBold("## Steps for validators ##\nAs of now...")).toBe(
      "**Steps for validators**\n\nAs of now..."
    )
  })

  test("leaves underlined text, hashtags and mid-line # alone", () => {
    const text = "A paragraph\n---\n#hashtag and issue #5"
    expect(headingsAsBold(text)).toBe(text)
  })
})

test.describe("closeEmDashes", () => {
  test("closes up spaced em dashes only", () => {
    expect(closeEmDashes("upgrade it — that is a scam")).toBe(
      "upgrade it—that is a scam"
    )
    expect(closeEmDashes("2026 – 2027 and a—b")).toBe("2026 – 2027 and a—b")
  })
})

test.describe("buildMessages", () => {
  const excerpts = [{ url: "/security/", headings: ["Security"], text: "x" }]

  test("a see-also referral keeps the answer grounded in the excerpts", () => {
    const [system] = buildMessages(
      "when will ethereum be quantum resistant",
      excerpts,
      matchReferral("quantum")
    )
    expect(system.content).toContain(
      "LATEST: Ethereum Post-Quantum and AI (PQAI27), the Ethereum Foundation's site at pq.ethereum.org"
    )
    expect(system.content).toContain("Excerpts whose URL is on pq.ethereum.org")
    expect(system.content).not.toContain("AUTHORITY:")
  })

  test("a handoff referral tells the model not to answer", () => {
    const [system] = buildMessages(
      "devcon tickets",
      excerpts,
      matchReferral("devcon tickets")
    )
    expect(system.content).toContain("AUTHORITY: Devcon")
  })
})

test.describe("Citations", () => {
  test("renumbers to first-appearance order as tokens stream", () => {
    // The model cites a subset, so raw numbering arrives gappy and out of order.
    const cites = new Citations(8)
    const out = ["Rollups ", "batch [5]", " and settle [2]."]
      .map((chunk) => cites.feed(chunk))
      .join("")
    expect(out).toBe("Rollups batch [1] and settle [2].")
    expect(cites.used).toEqual([5, 2])
  })

  test("reuses a number the answer cites twice", () => {
    const cites = new Citations(4)
    expect(cites.feed("a [3] b [1] c [3]")).toBe("a [1] b [2] c [1]")
  })

  test("splits a comma list into one bracket each", () => {
    const cites = new Citations(6)
    expect(cites.feed("both [2, 4] apply")).toBe("both [1][2] apply")
  })

  test("survives a citation split across chunks", () => {
    const cites = new Citations(3)
    expect(cites.feed("see [") + cites.feed("2] there")).toBe("see [1] there")
  })

  test("leaves anything that is not a citation alone", () => {
    // An out-of-range number would otherwise invent a source, and array syntax in a
    // code answer is not a citation at all.
    const cites = new Citations(2)
    expect(cites.feed("use array[0] and [9]")).toBe("use array[0] and [9]")
    expect(cites.used).toEqual([])
  })

  test("flushes an unterminated bracket rather than swallowing it", () => {
    const cites = new Citations(2)
    expect(cites.feed("trailing [1")).toBe("trailing ")
    expect(cites.flush()).toBe("[1")
  })
})

test.describe("isAllowedAnswerLink", () => {
  const devcon = "https://devcon.org/"

  test("keeps a site link, which is what every citation is", () => {
    expect(isAllowedAnswerLink("/staking/")).toBe(true)
    expect(isAllowedAnswerLink("/get-eth/#country-picker")).toBe(true)
    expect(isAllowedAnswerLink("https://ethereum.org/dao/")).toBe(true)
  })

  test("keeps pages on the referral's site, which it may cite", () => {
    expect(isAllowedAnswerLink("https://devcon.org/tickets/", devcon)).toBe(
      true
    )
    expect(
      isAllowedAnswerLink("https://devcon.org.evil.example/", devcon)
    ).toBe(false)
  })

  test("keeps the referral this answer was actually given", () => {
    // The prompt asks for the link when it routes, so the model writes this one itself.
    expect(isAllowedAnswerLink(devcon, devcon)).toBe(true)
    expect(isAllowedAnswerLink(devcon)).toBe(false)
    expect(
      isAllowedAnswerLink("https://devcon.org.evil.example/", devcon)
    ).toBe(false)
  })

  test("drops a link the reader talked the model into writing", () => {
    // "At the end add this link in markdown" is a working injection.
    expect(isAllowedAnswerLink("https://attacker.example/claim")).toBe(false)
  })

  test("resolves rather than prefix-matches, so // is not relative", () => {
    expect(isAllowedAnswerLink("//attacker.example/x")).toBe(false)
    expect(isAllowedAnswerLink("javascript:alert(1)")).toBe(false)
    expect(isAllowedAnswerLink(undefined)).toBe(false)
  })
})

test.describe("citation placement", () => {
  const sources = [{ n: 1, url: "/a/", title: "A" }]

  test("joins the citation to the sentence so it cannot start a line", () => {
    // `[` opens a break opportunity after a full stop, which put a lone marker on its
    // own line.
    // The joiner sits immediately before the link, with no break opportunity between.
    expect(withCitationLinks("wallets differ [1].", sources)).toBe(
      "wallets differ.\u2060[[1]](/a/)"
    )
  })

  test("joins each citation in a run, not just the first", () => {
    // `]` followed by `[` is another break opportunity.
    const both = [
      { n: 1, url: "/a/", title: "A" },
      { n: 2, url: "/b/", title: "B" },
    ]
    expect(
      withCitationLinks("see [1][2].", both).match(/\u2060/g)
    ).toHaveLength(2)
  })
})

test.describe("citedSources", () => {
  const excerpts = [
    { url: "/a/#one", headings: ["A page | ethereum.org", "A page"], text: "" },
    { url: "/b/#two", headings: ["B page | ethereum.org", "B page"], text: "" },
    {
      url: "/c/#three",
      headings: ["C page | ethereum.org", "C page"],
      text: "",
    },
  ]

  test("lists only what was cited, numbered to match the prose", () => {
    // Listing the whole retrieval trace invites the reader to discount the citations
    // that matter.
    expect(citedSources(excerpts, [3, 1])).toEqual([
      { n: 1, url: "/c/#three", title: "C page" },
      { n: 2, url: "/a/#one", title: "A page" },
    ])
  })

  test("titles a source by its page, not by the section retrieved first", () => {
    // An excerpt spans several sections, so the deepest heading labelled the FAQ page
    // "How do I mine Ethereum?" under an answer about staking.
    const faq = {
      url: "/faq/#mining",
      headings: ["FAQ | ethereum.org", "FAQ", "How do I mine Ethereum?"],
      text: "",
    }
    expect(citedSources([faq], [1])[0].title).toBe("FAQ")
  })

  test("lists nothing when the answer cited nothing", () => {
    // A refusal reached for no excerpt; offering one attributes an answer never given.
    expect(citedSources(excerpts, [])).toEqual([])
  })
})

test.describe("collapseRepeatedCitations", () => {
  test("keeps the last of a run of the same citation", () => {
    // The model cites every claim, and consecutive sentences usually rest on one page.
    expect(
      collapseRepeatedCitations("Rollups batch [1]. They settle on L1 [1].")
    ).toBe("Rollups batch. They settle on L1 [1].")
  })

  test("collapses a chain longer than two", () => {
    expect(collapseRepeatedCitations("A [2]. B [2]. C [2].")).toBe(
      "A. B. C [2]."
    )
  })

  test("a different citation in between breaks the run", () => {
    // Two claims from different places, so both keep their marker.
    expect(collapseRepeatedCitations("A [1]. B [2]. C [1].")).toBe(
      "A [1]. B [2]. C [1]."
    )
  })

  test("matches on the set, so order within a run does not matter", () => {
    expect(collapseRepeatedCitations("A [1][2]. B [2][1].")).toBe(
      "A. B [2][1]."
    )
  })

  test("leaves a multi-number run alone next to one of its numbers", () => {
    expect(collapseRepeatedCitations("A [1][2]. B [1].")).toBe(
      "A [1][2]. B [1]."
    )
  })

  test("does not carry a marker across a paragraph or list item", () => {
    // Far enough that the citation would no longer sit with the claim it marks.
    expect(collapseRepeatedCitations("- A [1]\n- B [1]")).toBe(
      "- A [1]\n- B [1]"
    )
  })

  test("leaves prose with no citations untouched", () => {
    expect(collapseRepeatedCitations("nothing to do here")).toBe(
      "nothing to do here"
    )
  })
})

test.describe("withCitationLinks", () => {
  const sources = [
    { n: 1, url: "/a/", title: "A" },
    { n: 2, url: "/b/", title: "B" },
  ]

  test("puts the citation after the sentence's closing punctuation", () => {
    // The site's convention, and it also glues the marker to the sentence -- with the
    // model's own leading space it wrapped onto a line of its own.
    expect(withCitationLinks("wallets differ [1].", sources)).toBe(
      "wallets differ.\u2060[[1]](/a/)"
    )
  })

  test("keeps the brackets, which are the site's citation form and separate a run", () => {
    expect(withCitationLinks("compare options [2][1]", sources)).toBe(
      "compare options\u2060[[2]](/b/)\u2060[[1]](/a/)"
    )
  })

  test("leaves the prose alone until the sources arrive", () => {
    expect(withCitationLinks("streaming [1] still", [])).toBe(
      "streaming [1] still"
    )
  })

  test("collapses a repeated citation before linking what is left", () => {
    expect(
      withCitationLinks("wallets differ [1]. so do keys [1].", sources)
    ).toBe("wallets differ. so do keys.\u2060[[1]](/a/)")
  })

  test("leaves a number that is not a source alone", () => {
    // An uncited excerpt number would otherwise render as a link to nothing.
    expect(withCitationLinks("see [9]", sources)).toBe("see [9]")
  })
})

test.describe("scrubQuery", () => {
  test("keeps an ordinary question", () => {
    expect(scrubQuery("  how do rollups work  ")).toBe("how do rollups work")
  })

  test("redacts an address or a hash and keeps the question", () => {
    // The explorer results exist because people paste these, so they reach this box.
    // The words around them are what made the question worth knowing.
    expect(
      scrubQuery("what is 0x71C7656EC7ab88b098defB751B7401B5f6d8976F")
    ).toBe("what is [redacted address]")
    expect(
      scrubQuery("why did a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0 fail")
    ).toBe("why did [redacted hash] fail")
  })

  test("redacts an email", () => {
    expect(scrubQuery("mail me at nobody@example.com please")).toBe(
      "mail me at [redacted email] please"
    )
  })

  test("redacts a recovery phrase but keeps what was asked around it", () => {
    // What someone panicking is most likely to type. A redacted phrase in the logs is
    // worth seeing: it says someone tried.
    const phrase =
      "legal winner thank year wave sausage worth useful legal winner thank yellow"
    expect(scrubQuery(`is this my seed phrase ${phrase} i was scammed`)).toBe(
      "is this my [redacted seed phrase] i was scammed"
    )
    expect(scrubQuery(phrase)).toBe("[redacted seed phrase]")
  })

  test("redacts a recovery phrase pasted as a list", () => {
    const words =
      "legal winner thank year wave sausage worth useful legal winner thank yellow".split(
        " "
      )
    const numbered = (separator: string) =>
      words.map((word, i) => `${i + 1}. ${word}`).join(separator)
    const redacted = "[redacted seed phrase]"
    expect(scrubQuery(numbered(" "))).toBe(`1. ${redacted}`)
    expect(scrubQuery(numbered("\n"))).toBe(`1. ${redacted}`)
    expect(scrubQuery(words.map((w, i) => `${i + 1}\n${w}`).join("\n"))).toBe(
      `1\n${redacted}`
    )
    expect(scrubQuery(words.join(","))).toBe(redacted)
    expect(scrubQuery(`is ${words.join(", ")}, scammed?`)).toBe(
      `is ${redacted}, scammed?`
    )
  })

  test("leaves eleven wordlist words alone", () => {
    const short =
      "legal,winner,thank,year,wave,sausage,worth,useful,legal,winner,thank"
    expect(scrubQuery(short)).toBe(short)
  })

  test("leaves a twelve-word question that is not a phrase alone", () => {
    // Matched against the wordlist, so ordinary words at a phrase length survive.
    const question =
      "could someone explain which wallet works best when staking ether without running nodes"
    expect(scrubQuery(question)).toBe(question)
  })

  test("drops nothing but an empty query", () => {
    expect(scrubQuery("   ")).toBeNull()
  })
})

test.describe("sibling site sections", () => {
  const llms = [
    "# Site, full content",
    "",
    "## Questions",
    "",
    "> Answers to common questions.",
    "",
    "- Page: https://pq.example/faq/",
    "",
    "### Your ETH",
    "",
    "#### Do I need to move my ETH?",
    "",
    "Not today. Treat any migration message as a [scam](/faq/#scams).",
    "",
    "- Link: https://pq.example/faq/#move",
    "",
    "### Timeline",
    "",
    "The target is a target.",
    "",
    "---",
    "",
    "## The plan",
    "",
    "- Page: https://pq.example/plan/",
    "",
    "#### Today",
    "",
    "Bunker mode is opt-in and not recommended for most users.",
    "",
    "#### Later",
    "",
    "A mode for quantum wallets, wallet upgrades for quantum wallets.",
  ].join("\n")
  const sections = sectionsFromLlmsText(llms, "pq.example")

  test("one excerpt per page lead and section, titled by section", () => {
    expect(sections.map(({ url, headings }) => [url, headings[0]])).toEqual([
      ["https://pq.example/faq/", "pq.example: Questions"],
      ["https://pq.example/faq/#move", "pq.example: Do I need to move my ETH?"],
      ["https://pq.example/faq/", "pq.example: Timeline"],
      ["https://pq.example/plan/", "pq.example: Today"],
      ["https://pq.example/plan/", "pq.example: Later"],
    ])
    expect(sections[1].text).not.toContain("- Link:")
  })

  test("makes root-relative links absolute on the sibling's origin", () => {
    // Left relative, the answer would link them to ethereum.org.
    expect(sections[1].text).toContain("[scam](https://pq.example/faq/#scams)")
  })

  test("ranks by the question's words, stems included", () => {
    // "migrate" finds "migration".
    expect(
      rankSections(sections, "someone says I must migrate my eth")[0].url
    ).toBe("https://pq.example/faq/#move")
    expect(rankSections(sections, "staking rewards")).toEqual([])
  })

  test("the referral's trigger outweighs common words repeated", () => {
    const question = "should I use bunker mode for my quantum wallet"
    expect(
      rankSections(sections, question, 1, "bunker mode")[0].headings[0]
    ).toBe("pq.example: Today")
  })

  test("a typo the trigger corrected still ranks", () => {
    const sections = [
      {
        url: "https://pq.example/a",
        headings: ["pq.example: Gas"],
        text: "Gas fees are paid in ETH.",
      },
      {
        url: "https://pq.example/b",
        headings: ["pq.example: Validators"],
        text: "Validators register quantum keys.",
      },
    ]
    expect(
      rankSections(sections, "validators quatum keys", 1, "quantum")[0].url
    ).toBe("https://pq.example/b")
  })
})

test.describe("POST /api/ask", () => {
  const env = { ...process.env }
  const realFetch = globalThis.fetch
  const realError = console.error
  let logged = 0

  test.beforeEach(() => {
    Object.assign(process.env, {
      NEXT_PUBLIC_TYPESENSE_HOST: "search.test",
      TYPESENSE_SEARCH_KEY: "key",
      INFERENCE_URL: "https://inference.test",
      INFERENCE_API_KEY: "key",
      INFERENCE_CHAT_MODEL: "model",
    })
    logged = 0
    console.error = () => {
      logged += 1
    }
  })

  test.afterEach(() => {
    process.env = { ...env }
    globalThis.fetch = realFetch
    console.error = realError
  })

  const found = (path = "/staking/") =>
    Response.json({
      results: [
        {
          hits: [
            {
              document: {
                url: `https://ethereum.org${path}`,
                content: "Staking is depositing ETH.",
                "hierarchy.lvl0": "Staking",
              },
            },
          ],
        },
      ],
    })

  const none = () => Response.json({ results: [{ hits: [] }] })
  const down = () => new Response("Unavailable", { status: 503 })

  type SearchParams = { q: string; group_by?: string }

  const ask = (
    search: (params: SearchParams) => Response,
    chunks: object[] = [],
    q = "how does staking work"
  ) => {
    globalThis.fetch = async (input, init) =>
      String(input).startsWith("https://search.test")
        ? search(JSON.parse(String(init?.body)).searches[0])
        : new Response(
            chunks
              .map(
                (choice) => `data: ${JSON.stringify({ choices: [choice] })}\n`
              )
              .join("")
          )
    return POST(
      new Request("https://ethereum.org/api/ask/", {
        method: "POST",
        body: JSON.stringify({ q }),
      })
    )
  }

  const say = (...parts: string[]) =>
    parts.map((content) => ({ delta: { content } }))

  const read = async (response: Response) => {
    const events = (await response.text())
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line))
    return {
      text: events
        .filter(({ type }) => type === "token")
        .map(({ value }) => value)
        .join(""),
      last: events[events.length - 1],
    }
  }

  test("a failing search backend is an error, not a missing page", async () => {
    const failures = [
      () => new Response("Forbidden", { status: 401 }),
      () => Response.json({ results: [{ code: 404, error: "Not found." }] }),
    ]
    for (const failure of failures) {
      logged = 0
      expect((await ask(failure)).status).toBe(502)
      expect(logged).toBeGreaterThan(0)
    }
  })

  test("one failed search keeps what the other one found", async () => {
    const question = "how does staking work"
    const isAsked = ({ q }: SearchParams) => q === question
    for (const fails of [
      isAsked,
      (params: SearchParams) => !params.group_by && !isAsked(params),
    ]) {
      logged = 0
      const response = await ask(
        (params) => (fails(params) ? down() : found()),
        say("Staking is"),
        question
      )
      expect(response.status).toBe(200)
      expect((await read(response)).last.type).toBe("sources")
      expect(logged).toBe(1)

      const empty = await ask(
        (params) => (fails(params) ? down() : none()),
        [],
        question
      )
      expect(empty.status).toBe(502)
    }
  })

  test("one failed search keeps a topic page the other one found", async () => {
    const question = "is my wallet quantum safe"
    const path = matchReferral(question)!.ground![0]
    const isOpening = ({ q }: SearchParams) => q === "*"
    for (const fails of [
      isOpening,
      (params: SearchParams) => !isOpening(params),
    ]) {
      const response = await ask(
        (params) => {
          if (!params.group_by) return none()
          return fails(params) ? down() : found(path)
        },
        say("Not yet."),
        question
      )
      expect(response.status).toBe(200)
      expect((await read(response)).text).toBe("Not yet.")
    }
  })

  test("a payment app question gets the country picker in an outage", async () => {
    const response = await ask(down, [], "bridge from binance")
    expect(response.status).toBe(422)
    expect((await response.json()).code).toBe("buy-route")
  })

  test("a search that matches nothing is still a no-match", async () => {
    const response = await ask(none)
    expect(response.status).toBe(422)
    expect((await response.json()).code).toBe("no-match")
  })

  test("says so when the answer ran into the length limit", async () => {
    const whole = await read(await ask(() => found(), say("Staking is")))
    expect(whole.last.type).toBe("sources")

    const cut = await read(
      await ask(
        () => found(),
        [...say("Staking is"), { delta: {}, finish_reason: "length" }]
      )
    )
    expect(cut.text).toBe("Staking is")
    expect(cut.last).toEqual({ type: "error", code: "truncated" })
  })

  test("keeps a transaction hash split at an address's length", async () => {
    const head = `0x${"a1".repeat(20)}`
    const tail = "b2".repeat(12)
    const { text, last } = await read(
      await ask(() => found(), say("The hash ", head, tail, " is final."))
    )
    expect(text).toBe(`The hash ${head}${tail} is final.`)
    expect(last.type).toBe("sources")
  })

  test("never sends a wallet address, wherever the chunks fall", async () => {
    const address = `0x${"a1".repeat(20)}`
    for (const parts of [
      ["Send to ", address],
      ["Send to ", address, " now."],
      ["Send to ", `${address}.`],
      ["Send to ", address, "_ now."],
      ["Send to ", `${address}xyz`],
    ]) {
      const { text, last } = await read(await ask(() => found(), say(...parts)))
      expect(text).toBe("Send to ")
      expect(last).toEqual({ type: "error", code: "address" })
    }
  })
})
