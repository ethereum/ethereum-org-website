"use client"

import dynamic from "next/dynamic"

/** The player as its own chunk: server-rendered, client code loaded only where used. */
export const OptimisticRollupPlayer = dynamic(() =>
  import("./player").then((m) => m.OptimisticRollupPlayer)
)

export const ZkRollupPlayer = dynamic(() =>
  import("./zk-player").then((m) => m.ZkRollupPlayer)
)
