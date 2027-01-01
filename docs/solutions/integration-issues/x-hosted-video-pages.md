---
title: "Video pages for videos hosted only on X (Twitter)"
slug: "x-hosted-video-pages"
category: "integration-issues"
severity: "medium"
symptoms:
  - "A video exists only as an X post, but video pages only accept a YouTube `youtubeId`"
  - "Embedded X post shows `Tweet not found`; server log has `TwitterApiError: Forbidden`"
  - "A page with an X embed requests `pbs.twimg.com` before the visitor clicks anything"
  - 'Video gallery shows broken thumbnails and `Image is missing required "src" property`'
components:
  - "src/lib/interfaces.ts"
  - "app/[locale]/videos/[slug]/page.tsx"
  - "app/[locale]/videos/[slug]/page-jsonld.tsx"
  - "src/components/Videos/VideoWatch/index.tsx"
  - "src/lib/utils/videos.ts"
  - "next.config.js"
  - "src/scripts/intl-pipeline/intl-sanitizer.ts"
  - "src/scripts/intl-pipeline/lib/llm/prompt-builder.ts"
tags:
  - "videos"
  - "x"
  - "twitter"
  - "react-tweet"
  - "privacy"
  - "thumbnails"
discovered_at: "2026-11-18"
status: "resolved"
---

# Video pages for videos hosted only on X

The Devcon 8 Mumbai video was published only on X, so `/videos/` needed a way
to show a video that has no YouTube upload.

## Adding an X-hosted video

Use `tweetId` instead of `youtubeId` in `public/content/videos/<slug>/index.md`,
and set `customThumbnailUrl` to the post's video poster:

```yaml
tweetId: "2119461867483693314"
customThumbnailUrl: "https://pbs.twimg.com/amplify_video_thumb/<media-id>/img/<name>.jpg"
```

The poster URL is `mediaDetails[0].media_url_https` from `getTweet(id)` in
`react-tweet/api`. Don't commit the video file itself: GitHub rejects files
over 100 MB, and video pages embed hosted videos rather than serving files.

## What changed

- **Frontmatter**: `VideoFrontmatter.youtubeId` is now optional, and the new
  optional `tweetId` field holds the X post ID.
- **Video page**: without a `youtubeId`, the page shows the poster with a
  "Watch the video on X" button that links to the post in a new tab. The inline
  `VideoWatch` card shows the thumbnail and a "Watch the video" link to the
  video page.
- **JSON-LD**: `embedUrl` / `contentUrl` point to the X post for X videos.
- **Translations**: `tweetId` is copied from English and never translated (the
  sanitizer's protected fields and the LLM prompts).
- **Thumbnails**: gallery cards use the S3 thumbnail when it exists, then
  `customThumbnailUrl`, then YouTube's `hqdefault.jpg`. `img.youtube.com` is
  allowed in `images.remotePatterns`.

## Why the post isn't embedded

- **Privacy**: `react-tweet` loads no X script, but its markup makes the browser
  fetch the avatar and video poster from `pbs.twimg.com` on page load, which
  exposes the visitor's IP address. The privacy policy (3.7) says social
  plug-ins are activated by a click. Our poster goes through the image
  optimizer, so it is served from our own domain.
- **Reliability**: `react-tweet` needs X's syndication API. In December 2026 it
  answered 403 for every post we tried, so the embed rendered "Tweet not found".
- **Playback**: `video.twimg.com` answers 403 to any request whose `Referer` is
  another site, so an embedded player needs a page-wide `no-referrer` policy.

## Gotcha: thumbnails are empty until the task runs

Card thumbnails come from the `fetchVideoThumbnails` task (S3). A new video, or a
local setup that can't read the stored map, used to get `src=""`, which breaks
`next/image`. The fallback above covers that.

## Verifying

1. Open `/videos/<slug>/`, check the network panel shows no `twimg.com`,
   `twitter.com` or `x.com` request, and that the poster links to the post.
2. Open `/videos/` and check every card's thumbnail loads.
3. Check a YouTube video page still plays.
