Preview builds take ~17 min (PR #19678 log: 7.3 min prerendering 10,317 pages across 25 locales, ~2.5 min plugin-nextjs post-processing, 2m52s Lighthouse plugin).

- Deploy previews now build `en,es,zh,ar,ja` (the locales the release-path E2E suite hits). Previews whose head is `staging` (release PRs) or `intl/*` (translations) still build all 25. Other locales 404 on a regular preview.
- Removed `@netlify/plugin-lighthouse`; the `lighthouse` job in `ci.yml` covers audits on release PRs.

Production and branch deploys are unaffected apart from losing the Lighthouse step (~3 min).

**Forcing a full 25-locale preview** on any other branch:
- name the branch `full/<anything>`, or
- push a commit whose message contains `[full build]` (e.g. `git commit --allow-empty -m "[full build]"`); applies to that push only.
