import type { Meta, StoryObj } from "@storybook/nextjs"

import WalletNotice from "./WalletNotice"

const meta = {
  title: "Pages / Find Wallet / WalletNotice",
  component: WalletNotice,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-[720px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Temporary warning for one wallet, set through `notice` in `src/data/wallets/wallet-data.ts`. Shown at the top of the wallet's detail modal and under the hero on its wallet page; wallets without a notice render nothing. Use it for time-limited issues such as a security incident, and remove it once resolved.",
      },
    },
  },
} satisfies Meta<typeof WalletNotice>

export default meta

type Story = StoryObj<typeof meta>

export const WithLink: Story = {
  args: {
    text: "Keystone reported a security breach in October 2026. An older-batch Keystone received on or after October 20, 2026 could be counterfeit even if it passes Keystone's authenticity check, so contact Keystone support before using one. Keystone says it will replace these devices. Buy only directly from Keystone.",
    url: "https://x.com/KeystoneWallet/status/2114719318722404578",
    learnMore: "Learn more",
  },
}

export const WithoutLink: Story = {
  args: {
    text: "This wallet's team reported an incident. Check its official channels before installing or updating.",
    learnMore: "Learn more",
  },
}
