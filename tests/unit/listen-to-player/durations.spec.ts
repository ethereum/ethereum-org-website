import { readFileSync } from "fs"
import { join } from "path"

import { expect, test } from "@playwright/test"

import { listenToPlaylists } from "@/data/listen-to-feature/playlist"

const KBPS = [
  0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0,
]
const SAMPLE_RATES = [44100, 48000, 32000, 0]

/** Adds up the frames of an MPEG-1 Layer III file, so variable bitrate works too. */
const getMp3Duration = (file: Buffer) => {
  let offset = 0
  if (file.toString("latin1", 0, 3) === "ID3") {
    offset =
      10 + file.subarray(6, 10).reduce((sum, byte) => sum * 128 + byte, 0)
  }

  let seconds = 0
  while (offset + 4 <= file.length) {
    const isFrame = file[offset] === 0xff && (file[offset + 1] & 0xfe) === 0xfa
    if (!isFrame) break
    const header = file[offset + 2]
    const bitrate = KBPS[header >> 4] * 1000
    const sampleRate = SAMPLE_RATES[(header >> 2) & 3]
    if (!bitrate || !sampleRate) break
    const padding = (header >> 1) & 1
    offset += Math.floor((144 * bitrate) / sampleRate) + padding
    seconds += 1152 / sampleRate
  }

  // Only a small tag may follow the last frame
  expect(file.length - offset, "bytes left unread").toBeLessThan(1024)
  return seconds
}

test.describe("listen-to playlist durations", () => {
  for (const { audioFile, duration } of Object.values(
    listenToPlaylists
  ).flat()) {
    test(`${audioFile} is as long as the playlist says`, () => {
      const actual = getMp3Duration(
        readFileSync(join(process.cwd(), "public", audioFile))
      )
      expect(
        Math.abs(duration - actual),
        `set its duration to ${actual.toFixed(1)}`
      ).toBeLessThan(0.2)
    })
  }
})
