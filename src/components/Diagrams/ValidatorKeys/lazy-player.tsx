"use client"

import dynamic from "next/dynamic"

/** The players as their own chunks: server-rendered, client code loaded only where used. */
export const ValidatorKeysPlayer = dynamic(() =>
  import("./player").then((m) => m.ValidatorKeysPlayer)
)

export const KeyDerivationPlayer = dynamic(() =>
  import("./derivation-player").then((m) => m.KeyDerivationPlayer)
)
