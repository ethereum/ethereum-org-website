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
    text: "This wallet's team reported a security incident. Check their official announcement and confirm your setup is unaffected before continuing to use it.",
    url: "https://ethereum.org/security/",
    learnMore: "Learn more",
  },
}

export const WithoutLink: Story = {
  args: {
    text: "This wallet's team reported an incident. Check its official channels before installing or updating.",
    learnMore: "Learn more",
  },
}
