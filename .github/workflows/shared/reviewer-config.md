---
# PR code is only fetched as the `pr-head` ref, never checked out or run.
checkout:
  repository: ${{ github.repository }}
  ref: ${{ github.event.pull_request.base.ref }}
  fetch-depth: 0
engine:
  id: claude
  model: claude-opus-5-5
tools:
  github:
    toolsets: [default, actions]
  bash: ["git diff:*", "git show:*", "git log:*", "git merge-base:*", "git rev-parse:*", "git ls-files:*", "git branch -a", "git branch --list:*", "git branch --contains:*", "ls:*", "cat:*", "grep:*", "head:*", "tail:*", "wc:*"]
safe-outputs:
  github-app:
    client-id: ${{ vars.ETHORG_AGENT_CLIENT_ID }}
    private-key: ${{ secrets.ETHORG_AGENT_PRIVATE_KEY }}
  add-labels:
    target: ${{ github.event.pull_request.number || inputs.pr }}
    max: 3
    allowed:
      - "needs review 👀"
      - "needs dev approval 🧑‍💻"
      - "needs design approval 🧑‍🎨"
      - "needs product review 🕵️"
      - "needs technical content review 🧑‍🏫"
      - "content 🖋️"
      - "translation 🌍"
      - "documentation 📖"
      - "dependencies 📦"
      - "tooling 🔧"
      - "config ⚙️"
  remove-labels:
    target: ${{ github.event.pull_request.number || inputs.pr }}
    max: 2
    allowed:
      - "content 🖋️"
      - "translation 🌍"
      - "documentation 📖"
      - "dependencies 📦"
      - "tooling 🔧"
      - "config ⚙️"
  noop:
    report-as-issue: false
  report-failure-as-issue: false
  report-failed-jobs: false
  threat-detection:
    engine:
      id: claude
      model: claude-sonnet-5-5
pre-agent-steps:
  - name: Fetch PR head and metadata
    env:
      GH_TOKEN: ${{ github.token }}
      PR_NUMBER: ${{ github.event.pull_request.number || inputs.pr }}
      REPO: ${{ github.repository }}
    run: |
      set -euo pipefail
      [[ "$PR_NUMBER" =~ ^[0-9]+$ ]] || { echo "::error::Not a pull request number: $PR_NUMBER"; exit 1; }
      mkdir -p /tmp/gh-aw/agent
      gh pr view "$PR_NUMBER" --repo "$REPO" \
        --json number,title,body,author,isDraft,baseRefName,headRefName,headRefOid,mergeStateStatus,additions,deletions,changedFiles,labels \
        > /tmp/gh-aw/agent/pr-meta.json
      git fetch --no-tags origin "pull/$PR_NUMBER/head:pr-head"
      # A dispatched run starts on the default branch; review against the PR's own base.
      base=$(jq -r .baseRefName /tmp/gh-aw/agent/pr-meta.json)
      if [ "$(git rev-parse --abbrev-ref HEAD)" != "$base" ]; then
        git fetch -q --no-tags origin "$base"
        git checkout -q -f --detach FETCH_HEAD
      fi
---
