// Types for intl-pipeline GitHub and file operations

export type BranchObject = {
  sha: string
  type: string // e.g. "commit"
  url: string
}

export type BranchDetailsResponse = {
  ref: string // e.g. "refs/heads/dev"
  node_id: string
  url: string
  object: BranchObject
}
