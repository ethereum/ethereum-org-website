import type { MaturityLevel } from "@/lib/types"

const RISK_POINTS: Record<string, Record<string, number>> = {
  "Sequencer Failure": { good: 1, warning: 0.5 },
  "State Validation": { good: 1, warning: 0.5 },
  "Data Availability": { good: 1 },
  "Exit Window": { good: 1, warning: 0.5 },
  "Proposer Failure": { good: 1, warning: 0.5 },
}

const getMaturityPoints = (l2beatData): number => {
  if (!l2beatData?.risks) return 0

  const sentiments = Object.fromEntries(
    l2beatData.risks.map(({ name, sentiment }) => [name, sentiment])
  )

  return Object.entries(RISK_POINTS).reduce(
    (total, [name, points]) => total + (points[sentiments[name]] ?? 0),
    0
  )
}

export const networkMaturity = (l2beatData): MaturityLevel => {
  if (!l2beatData) return "emerging"

  const maturityPoints = getMaturityPoints(l2beatData)

  if (
    maturityPoints >= 5 &&
    l2beatData.stage === "Stage 2" &&
    l2beatData.tvl.total > 1000000000
  ) {
    return "robust"
  }

  if (
    maturityPoints >= 3 &&
    (l2beatData.stage === "Stage 2" || l2beatData.stage === "Stage 1")
  ) {
    return "maturing"
  }

  if (maturityPoints >= 3) {
    return "developing"
  }

  return "emerging"
}
