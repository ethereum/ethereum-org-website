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

## Secure your remaining assets {#secure-assets}

If you interacted with a scammer or suspect your wallet is compromised, take these steps immediately. If your account is empty, don't send ETH to it to pay fees: a malicious [EIP-7702 delegation](/guides/how-to-check-and-remove-eip-7702-delegation/) can take it instantly.

1. **Move remaining funds** to a new wallet with a **new recovery phrase**, created on a device you trust. A new account inside the same wallet is not safe
2. **Revoke token approvals.** Scammers often trick you into approving unlimited token spending. Revoking these permissions prevents further draining of your wallet
3. **Change passwords** on any exchange accounts that may be linked
4. **Enable two-factor authentication (2FA)** on all crypto-related accounts
5. **Check for an account delegation** and [remove it](/guides/how-to-check-and-remove-eip-7702-delegation/) if you didn't set it up yourself

If funds are being drained right now, [SEAL 911](https://securityalliance.org/our-work/seal-911) connects you with volunteer security researchers who respond to active hacks.

### How to revoke token approvals {#revoke-approvals}

When you interact with a dapp or smart contract, you may have granted it permission to spend your tokens. If a scammer tricked you into approving a malicious contract, they can continue draining your tokens even after the initial scam.

Use these tools to check and revoke approvals:

- [Revoke.cash](https://revoke.cash/): connect your wallet to see all active approvals and revoke them
- [Revokescout](https://revoke.blockscout.com/): check and revoke approvals via Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): check and revoke approvals via Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Step-by-step guide: How to revoke token access
</DocLink>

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

They promise to trace and recover your stolen crypto for an upfront fee. After you pay, they disappear.

**No legitimate service can reverse blockchain transactions.** Anyone promising this is lying. This is one of the most common follow-up scams.

## Learn to spot other scams {#scam-types}

Scammers reuse the same handful of tricks, from fake giveaways and impersonators to signature traps. Learning them is the best way to avoid being targeted again.

<DocLink href="/security/scams/">
  How to spot crypto scams
</DocLink>
