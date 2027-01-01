/** Short fingerprint of a buffer: the last 8 hex characters of its SHA-1. */
export const getHashFromBuffer = async (
  buffer: BufferSource
): Promise<string> => {
  const hashBuffer = await crypto.subtle.digest("SHA-1", buffer)
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(-8)
}
