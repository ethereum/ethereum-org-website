import { expect, test } from "@playwright/test"

import { showInstallPrompt } from "../../../src/components/Courses/install-prompt"

const installEvent = () =>
  Object.assign(new Event("beforeinstallprompt"), {
    prompt: () => Promise.resolve(),
    userChoice: Promise.resolve({ outcome: "dismissed" as const }),
  })

test("a refused prompt leaves the manual steps available", async () => {
  const event = installEvent()
  event.prompt = () =>
    Promise.reject(new DOMException("Denied", "NotAllowedError"))
  expect(await showInstallPrompt(event)).toBeNull()
})

test("a rejected userChoice leaves the manual steps available", async () => {
  const event = installEvent()
  event.userChoice = Promise.reject(new Error("Prompt unavailable"))
  expect(await showInstallPrompt(event)).toBeNull()
})

test("a completed prompt returns the user's choice", async () => {
  expect(await showInstallPrompt(installEvent())).toEqual({
    outcome: "dismissed",
  })
})
