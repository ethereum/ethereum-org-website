---
title: Nodes as a service
description: An entry-level overview of node services, the pros and cons, and how to choose a provider.
lang: en
sidebarDepth: 2
---

## Introduction {#introduction}

Running your own [Ethereum node](/developers/docs/nodes-and-clients/#what-are-nodes-and-clients) can be challenging, especially when getting started or while scaling fast. There are a [number of services](#popular-node-services) that run optimized node infrastructures for you, so you can focus on developing your application or product instead. We'll explain how node services work, the pros and cons for using them and list providers if you are interested in getting started.

## Prerequisites {#prerequisites}

If you don't already have an understanding of what nodes and clients are, check out [Nodes and clients](/developers/docs/nodes-and-clients/).

## Stakers {#stakoooooooooooooors}

Solo stakers must run their own infrastructure rather than relying on third-party providers. This means running an execution client coupled with a consensus client. Before [The Merge](/roadmap/merge), it was possible to run a consensus client only and use a centralized provider for execution data; this is no longer possible - a solo staker must run both clients. However, there are services available to ease this process.

[Read more on running a node](/developers/docs/nodes-and-clients/run-a-node/).

The services described on this page are for non-staking nodes.

## How do node services work? {#how-do-node-services-work}

Node service providers run distributed node clients behind the scenes for you, so you don't have to.

These services typically provide an API key that you can use to write to and read from the blockchain. They often include access to [Ethereum testnets](/developers/docs/networks/#ethereum-testnets) in addition to Mainnet.

Some services offer you your own dedicated node that they manage for you, while others use load balancers to distribute activity across nodes.

Almost all node services are extremely easy to integrate with, involving one line changes in your code to swap out your self hosted node, or even switch between the services themselves.

Often times node services will run a variety of [node clients](/developers/docs/nodes-and-clients/#execution-clients) and [types](/developers/docs/nodes-and-clients/#node-types), allowing you to access full and archive nodes in addition to client specific methods in one API.

It's important to note that node services do not and should not store your private keys or information.

## What are the benefits of using a node service? {#benefits-of-using-a-node-service}

The main benefit for using a node service is not having to spend engineering time maintaining and managing nodes yourself. This allows you to focus on building your product rather than having to worry about infrastructure maintenance.

Running your own nodes can be very expensive from storage to bandwidth to valuable engineering time. Things like spinning up more nodes when scaling, upgrading nodes to the latest versions, and ensuring state consistency, can distract from building and spending resources on your desired web3 product.

## What are the cons of using a Node Service? {#cons-of-using-a-node-service}

By using a node service you are centralizing the infrastructure aspect of your product. For this reason, projects that hold decentralization to the upmost importance might prefer self-hosting nodes rather than outsourcing to a 3rd party.

Read more about the [benefits of running your own node](/developers/docs/nodes-and-clients/#benefits-to-you).

## Choosing a node service {#choosing-a-node-service}

Node services differ in who runs the nodes that answer your requests, and so in how much you have to trust them:

- **Own nodes**: the provider runs the nodes itself.
- **Routers**: the provider forwards your requests to other providers. This adds failover, but also another party that sees your requests.
- **Mixed**: the provider runs some nodes itself and forwards other requests to other providers.
- **Decentralized networks**: independent operators serve requests, so no single company can cut you off.

Any node service can see which addresses you query and could return wrong data. You can check its responses yourself with a [light client](/developers/docs/nodes-and-clients/light-clients/) such as [Helios](https://github.com/a16z/helios), or [run your own node](/developers/docs/nodes-and-clients/run-a-node/).

## Node services {#popular-node-services}

These services are listed in alphabetical order. For more providers, see the [developer tools catalog](/developers/tools/categories/network-infrastructure/).

<NodeServicesList />

## Further reading {#further-reading}

- [List of Ethereum node services](https://ethereumnodes.com/)

## Related topics {#related-topics}

- [Nodes and clients](/developers/docs/nodes-and-clients/)

## Related tutorials {#related-tutorials}

- [Guide to sending transactions using web3 and Alchemy](/developers/tutorials/sending-transactions-using-web3-and-alchemy/)
