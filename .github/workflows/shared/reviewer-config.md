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
  # A failure here only means a full review instead of an incremental one.
  - name: Fetch the previous review and the changes since it
    continue-on-error: true
    env:
      GH_TOKEN: ${{ github.token }}
      PR_NUMBER: ${{ github.event.pull_request.number || inputs.pr }}
      REPO: ${{ github.repository }}
    run: |
      set -uo pipefail
      prev=$(gh api --paginate "repos/$REPO/issues/$PR_NUMBER/comments?per_page=100" \
        --jq '.[] | select(.user.login == "ethorg-agent[bot]" and (.body | contains("First-pass review"))) | .body' \
        | jq -Rsc '[scan("<!-- ethorg-review: (.*) -->") | .[0] | fromjson?] | last // empty')
      sha=$(jq -r '.sha // empty' <<<"$prev" 2>/dev/null)
      [ -n "$sha" ] || { echo "No previous review"; exit 0; }
      echo "$prev" > /tmp/gh-aw/agent/prev-review.json
      if git fetch -q --no-tags origin "$sha" && git merge-base --is-ancestor "$sha" pr-head; then
        git diff -z --name-only HEAD...pr-head | xargs -0 -r git diff "$sha" pr-head -- > /tmp/gh-aw/agent/delta.diff
        echo "Delta since $sha: $(wc -l < /tmp/gh-aw/agent/delta.diff) lines"
      else
        echo "$sha is not an ancestor of pr-head (force push?); reviewing in full"
      fi
---
