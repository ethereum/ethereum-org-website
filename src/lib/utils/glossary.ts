import { DEFAULT_LOCALE } from "@/lib/constants"

export type GlossaryEntry = { id: string; term: string; definition: string }

export type GlossaryGroup = {
  /** Anchor id, `section-<label>`; term ids never start with `section-` */
  id: string
  label: string
  entries: GlossaryEntry[]
}

type IndexSpec = {
  /** Unicode scripts whose terms this index sorts */
  scripts: string[]
  labels: string
  collation?: string
  /** The string a label's section starts at, when it isn't the label itself */
  boundary?: (label: string) => string
  /** Term prefixes collation reads wrong, mapped to a same-sounding stand-in */
  readings?: Record<string, string>
}

const LATIN = "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z"

// ICU collation tailorings mark where each pinyin or zhuyin letter starts
const icuBoundary = (label: string) => `﷐${label}`

// ICU sorts a Han character by its most common reading; 重入 (re-entrancy) is chong
const HAN_READINGS = { 重入: "崇入" }

// CLDR index exemplar characters (characters.json "index"), the letters each
// locale's dictionaries are sectioned by. Latin-script lists also take A-Z.
const INDEX: Record<string, IndexSpec> = {
  ar: {
    scripts: ["Arabic"],
    labels: "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي",
  },
  bn: {
    scripts: ["Bengali"],
    labels:
      "অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক ক্ষ খ গ ঘ চ ছ জ ঝ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ",
  },
  cs: {
    scripts: ["Latin"],
    labels: "A B C Č D E F G H CH I J K L M N O P Q R Ř S Š T U V W X Y Z Ž",
  },
  es: {
    scripts: ["Latin"],
    labels: "A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z",
  },
  hi: {
    scripts: ["Devanagari"],
    labels:
      "अ आ इ ई उ ऊ ऋ ए ऐ ऑ ओ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह",
  },
  ja: {
    scripts: ["Hiragana", "Katakana"],
    labels: "あ か さ た な は ま や ら わ",
  },
  ko: {
    scripts: ["Hangul"],
    labels: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ",
  },
  mr: {
    scripts: ["Devanagari"],
    labels:
      "ॲ अ आ इ ई उ ऊ ऋ ऌ ए ऐ ऑ ओ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह ळ",
  },
  pl: {
    scripts: ["Latin"],
    labels: "A B C Ć D E F G H I J K L Ł M N O Ó P Q R S Ś T U V W X Y Z Ź Ż",
  },
  ru: {
    scripts: ["Cyrillic"],
    labels: "А Б В Г Д Е Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ы Э Ю Я",
  },
  sw: {
    scripts: ["Latin"],
    labels: "A B CH D E F G H I J K L M N O P R S T U V W Y Z",
  },
  // Hindi ऑ, Marathi ॲ and Tamil Grantha letters (ஜ ஷ ஸ ஹ) start loanwords but
  // are missing from the CLDR index
  ta: {
    scripts: ["Tamil"],
    labels:
      "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன ஜ ஷ ஸ ஹ",
  },
  te: {
    scripts: ["Telugu"],
    labels:
      "అ ఆ ఇ ఈ ఉ ఊ ఋ ౠ ఎ ఏ ఐ ఒ ఓ ఔ క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ త థ ద ధ న ప ఫ బ భ మ య ర ఱ ల వ శ ష స హ ళ",
  },
  tr: {
    scripts: ["Latin"],
    labels: "A B C Ç D E F G H I İ J K L M N O Ö P Q R S Ş T U Ü V W X Y Z",
  },
  uk: {
    scripts: ["Cyrillic"],
    labels: "А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ю Я",
  },
  ur: {
    scripts: ["Arabic"],
    labels:
      "ا ب پ ت ٹ ث ج چ ح خ د ڈ ذ ر ڑ ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ہ ھ ء ی ے",
  },
  vi: {
    scripts: ["Latin"],
    labels: "A Ă Â B C D Đ E Ê F G H I J K L M N O Ô Ơ P Q R S T U Ư V W X Y Z",
  },
  zh: {
    scripts: ["Han"],
    labels: LATIN,
    boundary: icuBoundary,
    readings: HAN_READINGS,
  },
  "zh-tw": {
    scripts: ["Han"],
    labels:
      "ㄅ ㄆ ㄇ ㄈ ㄉ ㄊ ㄋ ㄌ ㄍ ㄎ ㄏ ㄐ ㄑ ㄒ ㄓ ㄔ ㄕ ㄖ ㄗ ㄘ ㄙ ㄚ ㄛ ㄜ ㄝ ㄞ ㄟ ㄠ ㄡ ㄢ ㄣ ㄤ ㄥ ㄦ ㄧ ㄨ ㄩ",
    collation: "zh-TW-u-co-zhuyin",
    boundary: icuBoundary,
    readings: HAN_READINGS,
  },
}

const identity = (label: string) => label

const LATIN_INDEX: IndexSpec = { scripts: ["Latin"], labels: LATIN }

const SCRIPT_CODES: Record<string, string> = {
  Latin: "Latn",
  Greek: "Grek",
  Cyrillic: "Cyrl",
  Arabic: "Arab",
  Devanagari: "Deva",
  Bengali: "Beng",
  Tamil: "Taml",
  Telugu: "Telu",
  Hangul: "Hang",
  Hiragana: "Hira",
  Katakana: "Kana",
  Han: "Hani",
  Bopomofo: "Bopo",
}

const scriptOf = (char: string) =>
  Object.keys(SCRIPT_CODES).find((script) =>
    new RegExp(`\\p{Script=${script}}`, "u").test(char)
  )

// Bidi isolates/marks wrap Latin runs in RTL translations (e.g. "⁦ERC-20⁩")
const plainTerm = (term: string) => term.replace(/[‎‏؜⁦-⁩]/g, "").trim()

const sortText = (term: string) => plainTerm(term).replace(/^[\s\p{P}]+/u, "")

/** Entries from a locale's `glossary` messages, keyed by `<id>-term`. */
export const getGlossaryEntries = (
  messages: Record<string, string>
): GlossaryEntry[] =>
  Object.keys(messages)
    .filter((key) => key.endsWith("-term"))
    .map((key) => {
      const id = key.slice(0, -"-term".length)
      return {
        id,
        term: messages[key],
        definition: messages[`${id}-definition`] ?? "",
      }
    })

/**
 * Entries sorted and sectioned in the locale's dictionary order: each term goes
 * under the last index letter that collates at or before it (as ICU's
 * AlphabeticIndex does), so digraphs (Czech "CH") and accented letters land
 * where a native reader expects. Terms outside the locale's script fall back to
 * A-Z, then to one section per script; digits and symbols go under "#".
 */
export const groupGlossary = (
  entries: GlossaryEntry[],
  locale: string
): GlossaryGroup[] => {
  const spec = INDEX[locale] ?? LATIN_INDEX
  const collationLocale = spec.collation ?? locale
  const primary = new Intl.Collator(collationLocale, {
    sensitivity: "base",
    numeric: true,
  })
  const order = new Intl.Collator(collationLocale, { numeric: true })

  const isLatin = spec.scripts.includes("Latin")
  const indexes = (isLatin ? [spec] : [spec, LATIN_INDEX])
    .map((index) => {
      const labels = index.labels.split(" ")
      if (isLatin && index === spec)
        for (const letter of LATIN.split(" "))
          if (!labels.some((label) => primary.compare(label, letter) === 0))
            labels.push(letter)
      const boundary = index.boundary ?? identity
      // ICU boundaries exist only for real letters (pinyin has no V), so
      // boundary-tailored indexes keep their CLDR order
      if (!index.boundary) labels.sort((a, b) => primary.compare(a, b))
      return { scripts: index.scripts, boundary, labels }
    })
    .sort((a, b) =>
      primary.compare(a.boundary(a.labels[0]), b.boundary(b.labels[0]))
    )

  // A label shared by two indexes (zh pinyin and Latin A-Z) is one section
  const rankOf = new Map<string, number>()
  indexes.forEach(({ labels }, i) =>
    labels.forEach((label, j) => {
      if (!rankOf.has(label)) rankOf.set(label, i * 1000 + j)
    })
  )

  const scriptNames = new Intl.DisplayNames(locale, { type: "script" })

  const sectionOf = (text: string): { label: string; rank: number } => {
    const char = String.fromCodePoint(text.codePointAt(0) ?? 0)
    if (!/\p{L}/u.test(char)) return { label: "#", rank: -1 }
    const script = scriptOf(char)
    const index = indexes.find(
      ({ scripts }) => script && scripts.includes(script)
    )
    if (index) {
      // Compare prefixes: in Tamil a dead consonant (ஸ்) sorts before its letter (ஸ)
      const label = index.labels.findLast(
        (label) =>
          primary.compare(
            index.boundary(label),
            index.boundary === identity ? text.slice(0, label.length) : char
          ) <= 0
      )
      if (label) return { label, rank: rankOf.get(label)! }
    }
    const label =
      (script && scriptNames.of(SCRIPT_CODES[script])) ||
      char.toLocaleUpperCase(locale)
    return { label, rank: indexes.length * 1000 }
  }

  const sorted = entries
    .map((entry) => {
      const text = sortText(entry.term)
      const prefix = Object.keys(spec.readings ?? {}).find((p) =>
        text.startsWith(p)
      )
      return {
        entry,
        text: prefix
          ? spec.readings![prefix] + text.slice(prefix.length)
          : text,
      }
    })
    .sort(
      (a, b) =>
        order.compare(a.text, b.text) || (a.entry.id < b.entry.id ? -1 : 1)
    )

  const groups = new Map<string, GlossaryGroup & { rank: number }>()
  for (const { entry, text } of sorted) {
    const { label, rank } = sectionOf(text)
    if (!groups.has(label))
      groups.set(label, {
        id: `section-${label === "#" ? "numbers" : label.toLocaleLowerCase(locale)}`,
        label,
        entries: [],
        rank,
      })
    groups.get(label)!.entries.push(entry)
  }

  return [...groups.values()]
    .sort((a, b) => a.rank - b.rank)
    .map(({ rank: _, ...group }) => group)
}

const decodeEntities = (text: string) =>
  text
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")

/** A definition's inline HTML (`a br strong em sup ul li`) as markdown. */
export const glossaryHtmlToMarkdown = (
  html: string,
  glossaryPath = "/glossary/"
) =>
  decodeEntities(
    html
      .replace(/''/g, "'")
      .replace(
        /<a\s[^>]*href=(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/g,
        (_, double?: string, single?: string, text = "") => {
          const href = double ?? single
          if (!href) return text
          // The markdown copy has no term anchors, so glossary links go to the locale's HTML page
          const glossaryHref = href.startsWith("#")
            ? glossaryPath + href
            : href.startsWith("/glossary/")
              ? glossaryPath + href.slice("/glossary/".length)
              : href
          return `[${text}](${glossaryHref})`
        }
      )
      .replace(/<\/?(strong|b)>/g, "**")
      .replace(/<\/?(em|i)>/g, "*")
      .replace(/<sup>([\s\S]*?)<\/sup>/g, "^$1")
      .replace(/\s*<ul>\s*/g, "\n\n")
      .replace(/[ \t]*<li>\s*/g, "\n- ")
      .replace(/\s*<\/li>/g, "")
      .replace(/\s*<\/ul>\s*/g, "\n\n")
      .replace(/\s*(<br\s*\/?>\s*){2,}/g, "\n\n")
      .replace(/\s*<br\s*\/?>\s*/g, "  \n")
  )
    .replace(/\n{3,}/g, "\n\n")
    .trim()

/** A definition's inline HTML as plain text, for structured data. */
export const glossaryHtmlToText = (html: string) =>
  decodeEntities(
    html
      .replace(/''/g, "'")
      .replace(/<sup>([\s\S]*?)<\/sup>/g, "^$1")
      .replace(/<(br|li)\b[^>]*>/g, " ")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/\s+/g, " ")
    .trim()

/** Hrefs for the `<book>`/`<authors>` tags in `page-glossary-sources` */
export const GLOSSARY_SOURCE_LINKS = {
  book: "https://github.com/ethereumbook/ethereumbook",
  authors: "https://aantonop.com/books/mastering-ethereum",
}

export const GLOSSARY_CONTRIBUTE_HREF = "/contributing/adding-glossary-terms/"

/** The agent-facing markdown copy of the glossary page. */
export const glossaryToMarkdown = ({
  title,
  description,
  locale,
  groups,
  footer,
}: {
  title: string
  description: string
  locale: string
  groups: GlossaryGroup[]
  /** `page-glossary` messages for the Sources and Contribute sections */
  footer: Record<string, string>
}) => {
  const yaml = (value: string) => JSON.stringify(value)
  const glossaryPath =
    locale === DEFAULT_LOCALE ? "/glossary/" : `/${locale}/glossary/`
  const body = groups.map(
    ({ label, entries }) =>
      // A bare "#" would read as a closing sequence and empty the heading
      `## ${label === "#" ? "\\#" : label}\n\n` +
      entries
        .map(
          ({ id, term, definition }) =>
            `**[${plainTerm(term)}](${glossaryPath}#${id})**\n\n${glossaryHtmlToMarkdown(definition, glossaryPath)}`
        )
        .join("\n\n")
  )
  return (
    [
      `---\ntitle: ${yaml(title)}\ndescription: ${yaml(description)}\nlang: ${locale}\n---`,
      `# ${title}`,
      description,
      ...body,
      `## ${footer["page-glossary-sources-title"]}`,
      `_${footer["page-glossary-sources"]
        .replaceAll("''", "'")
        .replace(
          /<(book|authors)>(.*?)<\/\1>/g,
          (_, tag: keyof typeof GLOSSARY_SOURCE_LINKS, text: string) =>
            `[${text}](${GLOSSARY_SOURCE_LINKS[tag]})`
        )}_`,
      `## ${footer["page-glossary-contribute-title"]}`,
      footer["page-glossary-contribute-description"],
      `[${footer["page-glossary-contribute-link"]}](${GLOSSARY_CONTRIBUTE_HREF})`,
    ].join("\n\n") + "\n"
  )
}
