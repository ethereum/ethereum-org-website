"use client"

import dynamic from "next/dynamic"

/** The players as their own chunks: server-rendered, client code loaded only where used. */
export const NodeClientsPlayer = dynamic(() =>
  import("./player").then((m) => m.NodeClientsPlayer)
)

export const NodeArchitecturePlayer = dynamic(() =>
  import("./architecture-player").then((m) => m.NodeArchitecturePlayer)
)

export const NodeAccessPlayer = dynamic(() =>
  import("./access-player").then((m) => m.NodeAccessPlayer)
)

export const ClientSetupPlayer = dynamic(() =>
  import("./setup-player").then((m) => m.ClientSetupPlayer)
)

export const NodeNetworksPlayer = dynamic(() =>
  import("./networks-player").then((m) => m.NodeNetworksPlayer)
)
