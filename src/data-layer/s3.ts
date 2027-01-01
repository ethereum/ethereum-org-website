/**
 * S3 image upload utility for the data-layer.
 *
 * Fetches external images and uploads them to S3 during data sync.
 * Returns S3 URLs for Next.js Image component (single whitelisted domain).
 *
 * Usage:
 *   const s3Url = await uploadToS3(externalUrl, 'apps/logos')
 *   if (!s3Url) {
 *     // Handle failure (use placeholder, skip image, etc.)
 *   }
 *
 * On failure, returns null so callers can handle explicitly.
 */

import { createHash } from "crypto"
import { BlockList, isIP } from "net"

import {
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3"

import { parallelBatch } from "./fetchers/fetchRetry"

// Lazy init S3 client
let s3Client: S3Client | null = null

function getS3Client(): S3Client {
  if (!s3Client) {
    const endpoint = process.env.S3_ENDPOINT
    const accessKeyId = process.env.S3_ACCESS_KEY_ID
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY

    if (!endpoint || !accessKeyId || !secretAccessKey) {
      throw new Error(
        "Missing required S3 env vars: S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY"
      )
    }

    s3Client = new S3Client({
      region: process.env.S3_REGION || "us-east-1",
      endpoint,
      credentials: { accessKeyId, secretAccessKey },
      forcePathStyle: true, // Required for S3-compatible services
      // No socket timeout by default; a stalled endpoint would hang the task
      requestHandler: { connectionTimeout: 5_000, socketTimeout: 20_000 },
    })
  }
  return s3Client
}

function getBucket(): string {
  const bucket = process.env.S3_IMAGE_BUCKET
  if (!bucket) {
    throw new Error("S3_IMAGE_BUCKET environment variable is not set")
  }
  return bucket
}

// SSRF protection: block internal/private network addresses
const BLOCKED_HOSTS = [/localhost/i, /\.local$/i, /\.internal$/i]

// IPv4 rules also match IPv4-mapped IPv6 addresses (::ffff:a.b.c.d)
const BLOCKED_IPS = new BlockList()
BLOCKED_IPS.addSubnet("127.0.0.0", 8) // IPv4 loopback
BLOCKED_IPS.addSubnet("10.0.0.0", 8) // Private Class A
BLOCKED_IPS.addSubnet("192.168.0.0", 16) // Private Class C
BLOCKED_IPS.addSubnet("172.16.0.0", 12) // Private Class B
BLOCKED_IPS.addSubnet("169.254.0.0", 16) // Link-local / AWS metadata
BLOCKED_IPS.addSubnet("0.0.0.0", 8) // Current network
BLOCKED_IPS.addAddress("::", "ipv6") // Unspecified
BLOCKED_IPS.addAddress("::1", "ipv6") // IPv6 loopback
BLOCKED_IPS.addSubnet("fc00::", 7, "ipv6") // IPv6 unique local
BLOCKED_IPS.addSubnet("fe80::", 10, "ipv6") // IPv6 link-local

function isValidImageUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== "https:") return false
    if (BLOCKED_HOSTS.some((p) => p.test(parsed.hostname))) return false
    const ip = parsed.hostname.replace(/^\[|\]$/g, "")
    const version = isIP(ip)
    if (version && BLOCKED_IPS.check(ip, version === 6 ? "ipv6" : "ipv4"))
      return false
    return true
  } catch {
    return false
  }
}

// Single source of truth: extension → MIME type
const IMAGE_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
}

// Derived: MIME → extension (prefers shorter: jpg over jpeg)
const MIME_TO_EXT = Object.entries(IMAGE_TYPES).reduce(
  (acc, [ext, mime]) => {
    if (!acc[mime] || ext.length < acc[mime].length) acc[mime] = ext
    return acc
  },
  {} as Record<string, string>
)

function getExtensionFromContentType(contentType: string): string | null {
  // Handle "image/jpeg; charset=utf-8" → "image/jpeg"
  const mime = contentType.split(";")[0].trim().toLowerCase()
  return MIME_TO_EXT[mime] ?? null
}

function getExtensionFromUrl(url: string): string | null {
  try {
    const pathname = new URL(url).pathname
    const ext = pathname.split(".").pop()?.toLowerCase()
    return ext && ext in IMAGE_TYPES ? ext : null
  } catch {
    return null
  }
}

function generateKey(prefix: string, url: string, ext: string): string {
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 16)
  return `${prefix}/${hash}.${ext}`
}

function buildS3Url(bucket: string, key: string): string {
  return `${process.env.S3_ENDPOINT}/${bucket}/${key}`
}

/**
 * True when the URL already points at our own S3 host. Sources are often
 * hand-uploaded to the bucket and pasted back into a sheet, so re-uploading
 * would re-key the object under a content hash and orphan the original.
 */
function isAlreadyOnS3(url: string): boolean {
  const endpoint = process.env.S3_ENDPOINT
  if (!endpoint) return false
  try {
    return new URL(url).hostname === new URL(endpoint).hostname
  } catch {
    return false
  }
}

/**
 * Learn an image's served type without downloading it. Plenty of hosts answer
 * HEAD badly or not at all, so any failure here just falls through to the GET.
 */
async function headContentType(sourceUrl: string): Promise<string | null> {
  try {
    const response = await fetch(sourceUrl, {
      method: "HEAD",
      signal: AbortSignal.timeout(5_000),
      headers: { "User-Agent": "ethereum.org-image-sync/1.0" },
    })
    return response.ok ? response.headers.get("content-type") : null
  } catch {
    return null
  }
}

/**
 * Why an object on our own host is unusable, or null to keep it. Only a 404 or
 * a non-image type counts; 403, 5xx and network errors are not proof it's bad.
 */
async function checkExistingObject(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(5_000),
      headers: { "User-Agent": "ethereum.org-image-sync/1.0" },
    })
    if (response.status === 404) return "404"
    if (!response.ok) return null
    const type = response.headers.get("content-type")
    return type && !type.startsWith("image/") ? type : null
  } catch {
    return null
  }
}

/**
 * Upload an image from an external URL to S3.
 *
 * @param sourceUrl - The external image URL to fetch and upload
 * @param prefix - S3 key prefix (e.g., 'apps/logos', 'events')
 * @param customFilename - Optional full filename (with extension) to use instead of the URL-derived hash.
 * @returns S3 URL if successful, null on failure
 */
export async function uploadToS3(
  sourceUrl: string,
  prefix: string,
  customFilename?: string
): Promise<string | null> {
  // Skip empty or invalid URLs
  if (!sourceUrl || !isValidImageUrl(sourceUrl)) {
    console.warn(`[S3] Invalid or empty URL: ${sourceUrl || "(empty)"}`)
    return null
  }

  // Already hosted by us: pass through untouched, unless the object is missing
  // (404) or isn't an image (e.g. an HTML page uploaded under a .png key).
  // Any other failure keeps the URL (fail open).
  if (isAlreadyOnS3(sourceUrl)) {
    const problem = await checkExistingObject(sourceUrl)
    if (problem) {
      console.warn(`[S3] Dropping existing object (${problem}): ${sourceUrl}`)
      return null
    }
    return sourceUrl
  }

  const bucket = getBucket()
  const s3 = getS3Client()

  // Almost every source URL carries a usable extension, so the key can be
  // derived and checked before paying for the download. A miss falls through to
  // the fetch path, which re-checks against the Content-Type-derived key.
  const urlExt = getExtensionFromUrl(sourceUrl)
  const precheckKey = customFilename
    ? `${prefix}/${customFilename}`
    : urlExt
      ? generateKey(prefix, sourceUrl, urlExt)
      : null

  // Keys already known to be absent, so no path below probes one twice
  const probed = new Set<string>()

  if (precheckKey) {
    probed.add(precheckKey)
    try {
      await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: precheckKey }))
      return buildS3Url(bucket, precheckKey)
    } catch {
      // Not in the bucket yet; fall through and upload it.
    }
  }

  // The pre-check key is only a guess from the URL extension, and hosts often
  // serve something else -- `github.com/<org>.png` returns whatever format the
  // org uploaded. A HEAD settles the real key for one round trip instead of a
  // full download. Skipped for customFilename, whose key ignores the extension.
  if (!customFilename) {
    const servedType = await headContentType(sourceUrl)
    const servedExt = servedType
      ? getExtensionFromContentType(servedType)
      : null
    const servedKey = servedExt
      ? generateKey(prefix, sourceUrl, servedExt)
      : null

    if (servedKey && !probed.has(servedKey)) {
      probed.add(servedKey)
      try {
        await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: servedKey }))
        return buildS3Url(bucket, servedKey)
      } catch {
        // Still absent; the GET below uploads it.
      }
    }
  }

  // Fetch the image first to get accurate Content-Type
  try {
    const response = await fetch(sourceUrl, {
      signal: AbortSignal.timeout(10_000),
      headers: {
        "User-Agent": "ethereum.org-image-sync/1.0",
      },
    })

    if (!response.ok) {
      console.warn(
        `[S3] Image fetch failed: ${response.status} for ${sourceUrl}`
      )
      return null
    }

    const contentType = response.headers.get("content-type") || ""
    const isImageContentType = contentType.startsWith("image/")

    // Reject if Content-Type exists but isn't an image (e.g., text/html error page)
    if (contentType && !isImageContentType) {
      console.warn(
        `[S3] Non-image Content-Type: ${contentType} for ${sourceUrl}`
      )
      return null
    }

    // Try Content-Type first, fall back to URL extension when missing
    let ext = getExtensionFromContentType(contentType)
    if (!ext && !contentType) {
      ext = getExtensionFromUrl(sourceUrl)
      if (ext) {
        console.warn(
          `[S3] No Content-Type header, using URL extension: ${ext} for ${sourceUrl}`
        )
      }
    }

    if (!ext) {
      console.warn(
        `[S3] Cannot determine image type for ${sourceUrl} (Content-Type: ${contentType || "none"})`
      )
      return null
    }

    const key = customFilename
      ? `${prefix}/${customFilename}`
      : generateKey(prefix, sourceUrl, ext)

    // Check if already exists in S3 (skipped when a pre-check used this key)
    if (!probed.has(key)) {
      try {
        await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
        return buildS3Url(bucket, key)
      } catch {
        // Object doesn't exist, continue to upload
      }
    }

    const buffer = Buffer.from(await response.arrayBuffer())

    // Reject large images (>5MB)
    if (buffer.length > 5 * 1024 * 1024) {
      console.warn(
        `[S3] Image too large: ${buffer.length} bytes for ${sourceUrl}`
      )
      return null
    }

    // Upload to S3
    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType || IMAGE_TYPES[ext],
        CacheControl: "public, max-age=31536000, immutable",
      })
    )

    console.log(`[S3] Uploaded: ${sourceUrl} → ${key}`)
    return buildS3Url(bucket, key)
  } catch (error) {
    console.error(`[S3] Upload failed for ${sourceUrl}:`, error)
    return null
  }
}

/**
 * Batch upload multiple images with bounded concurrency.
 *
 * @param urls - Array of external image URLs
 * @param prefix - S3 key prefix
 * @returns Array of S3 URLs (null for failed uploads), in input order
 */
export async function uploadManyToS3(
  urls: string[],
  prefix: string,
  concurrency = 5
): Promise<(string | null)[]> {
  return parallelBatch(urls, (url) => uploadToS3(url, prefix), concurrency)
}
