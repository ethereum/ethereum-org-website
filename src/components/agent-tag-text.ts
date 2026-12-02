import type { AgentTagWriter } from "@/lib/types"

/**
 * Markdown component tags as text, for the agent-facing markdown
 * (`src/scripts/agent-markdown.ts`); diagrams are in `Diagrams/figure-text.ts`.
 * Each writer reads the same data and messages its component renders.
 */
export const AGENT_TAG_TEXT: Record<string, AgentTagWriter> = {}
