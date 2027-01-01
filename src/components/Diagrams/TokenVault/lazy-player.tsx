"use client"

import dynamic from "next/dynamic"

/** The players as their own chunks: server-rendered, client code loaded only where used. */
export const VaultInterfacePlayer = dynamic(() =>
  import("./interface-player").then((m) => m.VaultInterfacePlayer)
)

export const VaultDepositPlayer = dynamic(() =>
  import("./sync-player").then((m) => m.VaultDepositPlayer)
)

export const AsyncVaultPlayer = dynamic(() =>
  import("./async-player").then((m) => m.AsyncVaultPlayer)
)
