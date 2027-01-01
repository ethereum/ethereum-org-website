import { normalizeSlug } from "@/lib/utils/url"

// `duration` is in seconds, so the player can show it without fetching the file
export const listenToPlaylists = {
  learn: [
    {
      title: "what-is-ethereum",
      audioFile: "/audio/what-is-ethereum.mp3",
      duration: 508.3,
      slug: "/what-is-ethereum/",
    },
    {
      title: "what-is-ether",
      audioFile: "/audio/eth.mp3",
      duration: 159.1,
      slug: "/what-is-ether/",
    },
    {
      title: "wallets",
      audioFile: "/audio/wallets.mp3",
      duration: 202.2,
      slug: "/wallets/",
    },
    {
      title: "web3",
      audioFile: "/audio/web3.mp3",
      duration: 338.9,
      slug: "/web3/",
    },
    {
      title: "smart-contracts",
      audioFile: "/audio/smart-contracts.mp3",
      duration: 191.8,
      slug: "/smart-contracts/",
    },
  ],
}

export const getPlaylistBySlug = (
  slug: string
): {
  playlist: (typeof listenToPlaylists)[keyof typeof listenToPlaylists]
  index: number
} => {
  for (const playlist of Object.values(listenToPlaylists)) {
    const index = playlist.findIndex(
      (item) => normalizeSlug(item.slug) === normalizeSlug(slug)
    )
    if (index !== -1) {
      return { playlist, index }
    }
  }
  return { playlist: [], index: -1 }
}
