---
name: PR Reviewer (listing)
run-name: "PR Reviewer (listing) #${{ github.event.pull_request.number || inputs.pr }}"
description: First-pass review of outside contributors' listing requests, with sourced research on the product
on:
  pull_request_target:
    types: [opened, ready_for_review]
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
        [ "$kind" = listing ]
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
max-ai-credits: 600
max-daily-ai-credits: 2000
network:
  allowed:
    - defaults
    - github
strict: true
timeout-minutes: 25
pre-agent-steps:
  - name: Save the pages the PR links
    env:
      GH_TOKEN: ${{ github.token }}
      PR_NUMBER: ${{ github.event.pull_request.number || inputs.pr }}
      REPO: ${{ github.repository }}
    run: node .github/scripts/listing-research.mjs prefetch "$PR_NUMBER" /tmp/gh-aw/agent/listing
imports:
  - shared/reviewer-config.md
  - shared/pr-review-core.md
  - shared/listing-research.md
  - shared/submit-review.md
---

Review pull request #${{ github.event.pull_request.number || inputs.pr }} in ${{ github.repository }} following the core instructions below. It is a listing request with saved research, so the `listing` lane applies with its research, alongside any other lanes the PR touches.
