---
title: I was scammed or lost funds
metaTitle: Scam help & reporting
description: What to do if you have been scammed, how to secure your remaining assets, and where to report fraud.
lang: en
---

Cryptocurrency scams target people of all experience levels, including professionals in finance and technology. You are not alone, and being here is the right first step.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**No one can reverse blockchain transactions.** If someone contacts you claiming they can recover your funds for a fee, that is almost certainly a second scam. See [recovery scams](#recovery-scams) below.

</AlertDescription>
</AlertContent>
</Alert>

## What happened? {#what-happened}

- [I sent crypto to a scammer, or signed something I shouldn't have](#secure-assets)
- [My exchange account was hacked, or I can't withdraw my funds](#exchanges)
- [I bought a token that's worthless or that I can't sell](#worthless-tokens)
- [I bought testnet ETH or tokens](#testnet-tokens)
- [Someone is offering to recover my funds](#recovery-scams)

## Secure your remaining assets {#secure-assets}

If you interacted with a scammer or suspect your wallet is compromised, take these steps immediately. If your account is empty, don't send ETH to it to pay fees: a compromised account can be set up to take anything that arrives instantly.

1. **Move remaining funds** to a new wallet with a **new recovery phrase**, created on a device you trust. A new account inside the same wallet is not safe
2. **Revoke token approvals.** Scammers often trick you into approving unlimited token spending. Revoking these permissions prevents further draining of your wallet. If your recovery phrase or private key was exposed, skip this step: the scammer can move your tokens directly, so treat that account as lost
3. **Change passwords** on any exchange accounts that may be linked
4. **Enable two-factor authentication (2FA)** on all crypto-related accounts
5. **Check whether your account is linked to someone else's code.** Scammers can trick you into signing an "account delegation" that lets them control your account. [Check for one and remove it](/guides/how-to-check-and-remove-eip-7702-delegation/) if you didn't set it up yourself. Like revoking, this only helps if your recovery phrase is still safe

If funds are being drained right now, [SEAL 911](https://securityalliance.org/our-work/seal-911) connects you with volunteer security researchers who respond to active hacks. Reach them only through their official website, since scammers pose as recovery helpers too.

### How to revoke token approvals {#revoke-approvals}

When you interact with a dapp or smart contract, you may have granted it permission to spend your tokens. If a scammer tricked you into approving a malicious contract, they can continue draining your tokens even after the initial scam.

Use these tools to check and revoke approvals:

- [Revoke.cash](https://revoke.cash/): connect your wallet to see all active approvals and revoke them
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): check and revoke approvals via Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): check and revoke approvals via Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Step-by-step guide: How to revoke token access
</DocLink>

## If you use a centralized exchange {#exchanges}

Exchanges like Coinbase, Kraken or Binance hold crypto on your behalf. Unlike a wallet you control, they can sometimes freeze or recover funds that are still inside their platform, so contact them quickly.

- **If your exchange account was hacked,** contact the exchange's support team right away, but only through its official website or app. Fake support accounts on social media and in search ads target people in exactly this situation. Then change your password, set up two-factor authentication again, and check for withdrawal addresses, API keys or devices you don't recognize
- **If you sent crypto from an exchange to a scammer,** the exchange can't reverse the withdrawal. Report it to the exchange and to law enforcement anyway. If the funds landed at another exchange, that exchange may be able to freeze them
- **If a "platform" won't let you withdraw** unless you first pay a fee, tax or deposit, it's a scam. Stop sending money. Real exchanges deduct fees from your balance; they never ask you to send more first
- **If an exchange shuts down or freezes withdrawals,** getting money back usually goes through an official legal process, such as a bankruptcy claim. Scammers send fake "claim your funds" emails that show the exchange's name but come from a different address, so check the sender's full email address, not just the name, and only follow links from the exchange's official website or the court-appointed administrator

## If you bought a worthless token {#worthless-tokens}

Anyone can create a token, give it any name and make it look valuable, including a copy of a real token. If you bought one that crashed to zero, can't be sold or turned out to be fake:

- **Don't send more money** or approve anything to "unlock" or sell it. Tokens built so that only the creator can sell are a common trap
- **Ignore tokens you didn't expect.** If one arrived in your wallet, don't visit links in its name or try to sell it
- **Check the contract address** against the one listed on the project's official website before you buy anything again
- **Report the token's contract address** on Chainabuse or Etherscan to warn others

Losses from a token losing value usually can't be recovered, and anonymous creators who abandon a project with investors' money (a "rug pull") are rarely caught.

<DocLink href="/guides/how-to-id-scam-tokens/">
  How to identify scam tokens
</DocLink>

## If you bought testnet ETH or tokens {#testnet-tokens}

Testnets are practice networks for developers. Their ETH and tokens, such as Sepolia ETH, are meant to be free and have **no real value**. If someone sold you testnet tokens as if they were real, or promised to convert them into real ETH, it was a scam.

If your wallet shows a balance you didn't expect, check which network it's on. Developers who need testnet ETH can get it for free from [faucets](/developers/docs/networks/#sepolia).

## Report scam addresses and websites {#report}

Reporting helps warn other users and may assist law enforcement investigations. Document everything: transaction hashes, wallet addresses, screenshots, and any communication with the scammer.

### Report a scam address {#report-address}

- [Chainabuse](https://www.chainabuse.com/): community-driven scam and fraud reporting database. Submit reports and search for known scam addresses
- [Etherscan report](https://info.etherscan.com/report-address/): flag an address on the most-used Ethereum block explorer
- [CryptoScamDB](https://cryptoscamdb.org/): open-source database tracking cryptocurrency scams

### Report a scam website or social media account {#report-website}

- [PhishTank](https://phishtank.org/): submit and verify phishing URLs
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): report phishing sites to Google so they get blocked in Chrome and other browsers
- [Netcraft](https://report.netcraft.com/report): report malicious and fraudulent websites
- Report directly on the social media platform where the scam occurred (Twitter/X, Discord, Telegram all have reporting features)

### Report to law enforcement {#report-law-enforcement}

- **United States:** [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/)
- **United Kingdom:** [Report Fraud](https://www.reportfraud.police.uk/) (England, Wales and Northern Ireland; in Scotland, call Police Scotland on 101)
- **European Union:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Other countries:** file a report with your local police. Cryptocurrency fraud is a crime in most jurisdictions

## Analyze what happened {#analyze}

Understanding where your funds went can help with reports and may support recovery efforts if the funds land on a centralized exchange.

- [Blockscout](https://eth.blockscout.com/): open-source block explorer to look up any transaction hash or wallet address to see where funds were sent
- [Etherscan](https://etherscan.io/): look up any transaction hash or wallet address to see where funds were sent
- [Chainabuse lookup](https://www.chainabuse.com/): check if an address has already been reported by other victims
- [MetaSleuth](https://metasleuth.io/) by BlockSec: visual transaction tracing tool that maps fund flows

**If funds were sent to a centralized exchange** (like Coinbase, Binance, Kraken), contact their support team immediately with the transaction details. Exchanges can sometimes freeze accounts flagged for fraud.

## The hard truth {#hard-truth}

Because Ethereum is decentralized, no central authority can reverse transactions or recover stolen funds. Once a transaction is confirmed on the blockchain, it is final.

Reporting is still valuable. Reports help law enforcement track organized fraud rings, and flagging addresses on Chainabuse and Etherscan warns future potential victims.

## Watch out for recovery scams {#recovery-scams}

Recovery scams specifically target people who have already lost funds. Scammers monitor social media for people talking about being scammed, then reach out posing as "blockchain investigators" or "crypto recovery experts."

They promise to trace and recover your stolen crypto for an upfront fee. After you pay, they disappear. Some pose as police or government agencies, or send you to fake crime-reporting websites, so type the address of an official reporting site into your browser yourself.

**No legitimate service can reverse blockchain transactions.** Anyone promising this is lying. This is one of the most common follow-up scams.

## Learn to spot other scams {#scam-types}

Scammers reuse the same handful of tricks, from fake giveaways and impersonators to signature traps. Learning them is the best way to avoid being targeted again: see [how to spot crypto scams](/security/scams/).
