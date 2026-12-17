---
name: PR Reviewer (team)
run-name: "PR Reviewer (team) #${{ github.event.pull_request.number || inputs.pr }}"
description: Lane-aware, findings-only first-pass review of pull requests, including forks
on:
  pull_request_target:
    types: [opened, ready_for_review]
    paths-ignore:
      - src/data/consensus-bounty-hunters.json
      - src/data/execution-bounty-hunters.json
  workflow_dispatch:
    inputs:
      pr:
        description: "Pull request number to review"
        required: true
        type: string
  roles: all
  permissions:
    contents: read
    pull-requests: read
  steps:
    - uses: actions/checkout@v6
      with:
        sparse-checkout: |
          .github/scripts
          .github/CODEOWNERS
        sparse-checkout-cone-mode: false
        persist-credentials: false
    - name: Take this PR or leave it to the other reviewer
      id: select
      continue-on-error: true
      env:
        GH_TOKEN: ${{ github.token }}
        REPO: ${{ github.repository }}
        PR: ${{ github.event.pull_request.number }}
      run: |
        [ -n "$PR" ] || exit 0
        kind=$(node .github/scripts/review.mjs select "$PR") || {
          echo "::warning::Could not classify PR #$PR; PR Reviewer (listing) reviews it"
          kind=listing
        }
        echo "PR #$PR: $kind"
        [ "$kind" = team ]
  skip-bots:
    - allcontributors[bot]
    - dependabot[bot]
if: needs.pre_activation.outputs.select_result == 'success'
concurrency:
  group: "gh-aw-${{ github.workflow }}-${{ github.event.pull_request.number || inputs.pr }}"
  cancel-in-progress: true
  job-discriminator: ${{ github.run_id }}
permissions:
  contents: read
  issues: read
  pull-requests: read
  actions: read
max-ai-credits: 500
max-daily-ai-credits: 3000
network: defaults
strict: true
timeout-minutes: 20
imports:
  - shared/reviewer-config.md
  - shared/pr-review-core.md
  - shared/submit-review.md
---

Review pull request #${{ github.event.pull_request.number || inputs.pr }} in ${{ github.repository }} following the core instructions below.
