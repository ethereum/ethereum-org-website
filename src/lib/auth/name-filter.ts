import {
  englishDataset,
  englishRecommendedTransformers,
  RegExpMatcher,
} from "obscenity"

import {
  type DisplayNameProblem,
  displayNameProblem,
  normalizeDisplayName,
} from "./display-name"

// Server-only: the word list stays out of the browser bundle that
// `display-name.ts` is part of
let profanity: RegExpMatcher | undefined

/** The display-name rules, plus a word filter (also with spaces taken out) */
export const checkDisplayName = (name: string): DisplayNameProblem | null => {
  if (normalizeDisplayName(name) !== name) return "characters"
  const problem = displayNameProblem(name)
  if (problem) return problem
  profanity ??= new RegExpMatcher({
    ...englishDataset.build(),
    ...englishRecommendedTransformers,
  })
  return profanity.hasMatch(name) || profanity.hasMatch(name.replace(/ /g, ""))
    ? "language"
    : null
}
