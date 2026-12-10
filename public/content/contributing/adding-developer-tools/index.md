---
title: Adding developer tools
lang: en
description: Our criteria for listing developer tools on ethereum.org
---

We want to make sure we list the best developer resources possible so that people can build with confidence and have the support they need.

If there's a helpful developer tool that we've missed, feel free to suggest it somewhere appropriate.

We currently list developer tools throughout our [developer portal](/developers/).

**Feel free to suggest new additions to appropriate pages.**

## How we decide {#ways-to-contribute}

Developer tool submissions will be assessed by the following criteria:

**Is it meaningfully differentiated from tools already listed?**

- New categories or types of tools
- New features compared to existing similar tools
- Targeted at a distinct use-case not covered by existing similar tools

**Is the tool well documented?**

- Does documentation exist?
- Is it sufficient to use the tool?
- Has it been recently updated?

**Is the tool widely used?**

- We will consider metrics such as GitHub stars, download statistics, and whether it is used by known companies or projects

**Is the tool of sufficient quality?**

- Are there recurring bugs?
- Is the tool reliable?
- Is the tool actively maintained?

**Is the tool open source?**

Many projects in the Ethereum space are open source. We are more likely to list open-source projects that allows community developers to inspect the code and contribute to it.

---

## Product Ordering {#product-ordering}

Unless products are specifically ordered otherwise, such as alphabetically, products will be displayed from least to most recently added to the page. In other words, the newest products get added to the bottom of the list.

---

## Node services {#node-services}

The [node services](/developers/docs/nodes-and-clients/nodes-as-a-service/) list is curated and kept short. It lists services that are useful to Ethereum developers and that best reflect [Ethereum's core values](/values/): censorship resistance, open source, privacy and security (CROPS). A service that does not meet the bar below may still appear in the [developer tools catalog](/developers/tools/).

### Requirements {#node-services-requirements}

Every listed node service must:

- Be live and serve Ethereum Mainnet JSON-RPC
- Have developer documentation specific to Ethereum
- Publish a privacy policy and terms of service
- Have been publicly available for at least 1 year, with at least one Ethereum project outside the company relying on it
- Offer nothing that works against its users, such as front-running

### How we score {#node-services-scoring}

We score each service from 0 to 3 on each CROPS property, using public evidence we can check:

| Score | Censorship resistance | Open source | Privacy | Security |
| --- | --- | --- | --- | --- |
| 0 | KYC for any access, documented transaction filtering, or undisclosed geo-blocking | Nothing relevant is open source | No privacy policy, or request data, IP addresses or wallet addresses shared for marketing | No status page, incident history or security documentation, or requests routed to providers it does not name |
| 1 | An account is required for all access | Only SDKs, client libraries or examples are open source | A general privacy policy that does not cover RPC request data | A public status page or security documentation, and it runs its own nodes or names the providers it routes to |
| 2 | Some access without an account: a keyless endpoint, wallet sign-in without email, or pay-per-request with crypto | Software that serves requests (a gateway, verifier or node tooling) is open source | A policy that states what is logged about RPC requests and for how long, or real access without an account | Level 1, plus an independent audit or certification, public incident history, or `eth_getProof` support |
| 3 | No single party can cut users off: independent operators, access without an account, and crypto payment | The serving software is open source and anyone can run an equivalent service | Minimal or no RPC logging and access without an account, or no single party sees all of a user's requests | Level 2, plus responses users can verify (proofs, light clients) or responses checked across providers |

We list services that score at least 7 of 12. We re-check listed services regularly and remove those that no longer meet the bar or that we can no longer verify.

### What we do not list {#node-services-exclusions}

- Services that route requests to other providers without saying which ones
- Services whose Ethereum documentation is a generic page for many chains
- Marketing claims, usage figures or prices in the listing itself; listings show checkable facts only

### Request a node service listing {#node-services-request}

Open an issue with the node service form. We review the issue against these criteria before any listing is added.

<ButtonLink href="https://github.com/ethereum/ethereum-org-website/issues/new?template=suggest_node_service.yaml">
  Suggest a node service
</ButtonLink>

---

## Add your developer tool {#how-decisions-about-the-site-are-made}

If you want to add a developer tool to ethereum.org and it meets the criteria, create an issue on GitHub.

<ButtonLink href="https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=feature+%3Asparkles%3A%2Ccontent+%3Afountain_pen%3A&template=suggest_dev_tool.yaml">
  Create issue
</ButtonLink>
