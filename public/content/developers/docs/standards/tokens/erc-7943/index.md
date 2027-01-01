---
title: ERC-7943 Universal Real World Asset Interface
description: "A shared compliance interface for tokenized real-world assets: transfer permission checks, freezing and enforcement transfers on top of common token standards."
lang: en
---

## Introduction {#introduction}

ERC-7943, also known as **uRWA** (Universal Real World Asset Interface), defines a common way for tokens representing real-world assets (securities, real estate, commodities, private credit) to expose their compliance rules on-chain.

These tokens often have requirements that plain tokens do not: only verified wallets may hold them, balances can be frozen under a legal obligation, and issuers may need to move tokens without the holder's signature. Each issuer implements these rules with its own functions, so wallets, exchanges and [decentralized finance (DeFi)](/defi/) protocols have to study every token before integrating it.

ERC-7943 standardizes that surface with six functions: four views to ask whether an account or a transfer is allowed and how many tokens are frozen, and two privileged functions to freeze tokens or enforce a transfer. It sits on top of a base token ([ERC-20](/developers/docs/standards/tokens/erc-20/), [ERC-721](/developers/docs/standards/tokens/erc-721/), [ERC-1155](/developers/docs/standards/tokens/erc-1155/) or [ERC-6909](https://eips.ethereum.org/EIPS/eip-6909)) and does not prescribe how the compliance logic works. An allowlist, an identity registry, a zero-knowledge proof or an oracle are all valid backends. Integrators get one way to ask, whatever the asset or the rules behind it.

## Prerequisites {#prerequisites}

- [Token standards](/developers/docs/standards/tokens/)
- [ERC-165](https://eips.ethereum.org/EIPS/eip-165) interface detection
- [Real-world assets](/real-world-assets/) as a use case

## How it works {#how-it-works}

An ERC-7943 token extends one base token standard and adds two groups of functions:

| Group             | Functions                                                 | Who calls them                                   |
| ----------------- | --------------------------------------------------------- | ------------------------------------------------ |
| Compliance checks | `canSend`, `canReceive`, `canTransfer`, `getFrozenTokens` | Anyone (wallets, protocols, frontends)           |
| Enforcement       | `setFrozenTokens`, `forcedTransfer`                       | Only privileged roles (issuer, compliance agent) |

`canSend`, `canReceive` and `canTransfer` MUST NOT revert and MUST NOT change state, so they are safe to call ahead of time to predict whether a transfer will succeed.

![Checks an ERC-7943 token runs on a transfer](./transfer-gates.svg)

A public transfer MUST NOT succeed if `canTransfer` would return `false`. `canTransfer` MUST include `canSend` on the sender, `canReceive` on the receiver, a check that the amount does not exceed the sender's unfrozen balance, and any other permissioned rule such as a pause. Balance and allowance checks stay with the base token.

The same rules extend to minting and burning:

- **Minting** in permissionless contexts MUST respect `canReceive` on the recipient. Privileged minting SHOULD respect it, but MAY bypass it.
- **Burning** in permissionless contexts MUST respect `canSend`, `canTransfer` and the unfrozen balance. Privileged burning MAY skip `canSend` and MAY burn frozen tokens, in which case the token MUST update the frozen amount and emit `Frozen` before the transfer event.

### Interface detection {#interface-detection}

A compliant contract MUST return `true` from ERC-165 `supportsInterface` for the variant it implements:

| Variant               | Base token         | `interfaceId` |
| --------------------- | ------------------ | ------------- |
| `IERC7943Fungible`    | ERC-20             | `0x3edbb4c4`  |
| `IERC7943NonFungible` | ERC-721            | `0xbf1ef5fe`  |
| `IERC7943MultiToken`  | ERC-1155, ERC-6909 | `0x41c4fbad`  |

## Interfaces {#interfaces}

### IERC7943Fungible {#ierc7943fungible}

```solidity
function canSend(address account) external view returns (bool allowed)
function canReceive(address account) external view returns (bool allowed)
function canTransfer(address from, address to, uint256 amount) external view returns (bool allowed)
function getFrozenTokens(address account) external view returns (uint256 amount)
function setFrozenTokens(address account, uint256 amount) external returns (bool result)
function forcedTransfer(address from, address to, uint256 amount) external returns (bool result)
```

- **`canSend` / `canReceive`** are account-level checks, typically reading allowlist or identity verification state. They MUST NOT depend on the counterparty or the amount. They are separate so an account can be blocked in one direction only, for example allowed to send but not to receive after its verification expires.
- **`canTransfer`** is the transfer-level check. It MUST return `false` if any permissioned rule would block the transfer, and MUST NOT return `false` because of balance or allowance. A `true` result therefore does not guarantee success: the sender still needs enough balance and, for `transferFrom`, enough allowance.
- **`getFrozenTokens`** returns the frozen amount, which MAY exceed the balance.
- **`setFrozenTokens`** overwrites the frozen amount, like `approve` overwrites an allowance. It MUST allow freezing more than the account holds, and emits `Frozen`.
- **`forcedTransfer`** moves tokens without the holder's signature, for enforcement or recovery. It MUST emit the base standard's transfer event(s) and `ForcedTransfer`. If a single party holds the privileged role, it MAY bypass `canTransfer` but SHOULD still check `canReceive`. If it moves frozen tokens, it MUST update the frozen amount and emit `Frozen` first. If several parties share the role, it SHOULD run the `canTransfer` checks and SHOULD NOT bypass frozen amounts.

![Frozen tokens reduce the unfrozen balance, and the frozen amount can exceed the balance](./frozen-balance.svg)

### IERC7943NonFungible {#ierc7943nonfungible}

Same semantics at token granularity. `canSend` and `canReceive` are unchanged:

```solidity
function canTransfer(address from, address to, uint256 tokenId) external view returns (bool allowed)
function getFrozenTokens(address account, uint256 tokenId) external view returns (bool frozenStatus)
function setFrozenTokens(address account, uint256 tokenId, bool frozenStatus) external returns (bool result)
function forcedTransfer(address from, address to, uint256 tokenId) external returns (bool result)
```

Freezing is a per-token boolean, and `getFrozenTokens` MAY return `true` even if the account does not hold the token.

### IERC7943MultiToken {#ierc7943multitoken}

Combines both dimensions, with frozen amounts per `tokenId`:

```solidity
function canTransfer(address from, address to, uint256 tokenId, uint256 amount) external view returns (bool allowed)
function getFrozenTokens(address account, uint256 tokenId) external view returns (uint256 amount)
function setFrozenTokens(address account, uint256 tokenId, uint256 amount) external returns (bool result)
function forcedTransfer(address from, address to, uint256 tokenId, uint256 amount) external returns (bool result)
```

## Events {#events}

```solidity
event ForcedTransfer(address indexed from, address indexed to, uint256 amount)
event Frozen(address indexed account, uint256 amount)
```

`ForcedTransfer` is emitted alongside the regular transfer event, so indexers that track balances from transfer events stay correct. Use it to label an enforcement action, not to update balances twice.

`Frozen` carries the new frozen value, not the change. It is emitted on every `setFrozenTokens` call and whenever a forced transfer or privileged burn updates the frozen amount.

The non-fungible variant uses `uint256 indexed tokenId` in `ForcedTransfer` and `uint256 indexed tokenId, bool indexed frozenStatus` in `Frozen`. The multi-token variant adds `uint256 indexed tokenId` before `amount` in both.

## Errors {#errors}

| Error                                | Meaning                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------- |
| `ERC7943CannotSend`                  | Sender failed `canSend`                                                   |
| `ERC7943CannotReceive`               | Receiver failed `canReceive`                                              |
| `ERC7943CannotTransfer`              | The transfer rules rejected this transfer                                 |
| `ERC7943InsufficientUnfrozenBalance` | Balance is enough but the unfrozen balance is not, or the token is frozen |

The first three are optional and MAY be replaced by more specific errors. `ERC7943InsufficientUnfrozenBalance` SHOULD be used for frozen-balance failures. If the amount exceeds the whole balance, the base standard's error applies instead.

## Integrating with ERC-7943 tokens {#integrating-with-erc-7943-tokens}

1. **Detect first.** Call `supportsInterface` with the variant id. If it returns `false`, treat the token as a plain token or apply your own fallback.
2. **Check before acting.** Call `canTransfer` before quoting or executing, and check balance and allowance separately. A `false` result means "blocked now", since compliance state changes.
3. **Check from the right context.** The checks MAY depend on `msg.sender`, the block timestamp or the block number, so a frontend can get a different result than your contract at execution time.
4. **Handle reverts anyway.** State can change between the check and the transaction, and reverts may use custom errors.
5. **Compute the unfrozen balance.** For fungible tokens it is `balanceOf - getFrozenTokens`, clamped at zero, and per `tokenId` for multi-token contracts. A non-fungible token is transferable only if `getFrozenTokens(account, tokenId)` returns `false`.
6. **Surface enforcement.** Index `ForcedTransfer` and `Frozen` so users can see why a balance changed or became unavailable.

## Security considerations {#security-considerations}

- **Privileged functions are the attack surface.** `forcedTransfer` and `setFrozenTokens` can move or lock users' assets. The standard leaves access control to the issuer, and it deserves the same scrutiny as the token itself. Multisigs and timelocks are recommended.
- **Front-running.** Like `approve` in ERC-20, both privileged functions can be front-run, for example by a holder moving funds before a freeze lands. Implementations MAY add functions that change the frozen amount by a delta or conditionally.
- **Hooks and reentrancy.** Receiver hooks run when tokens are sent to a contract through a safe path: `safeTransferFrom` in ERC-721, and every transfer in ERC-1155. A forced transfer only triggers them if the implementation uses that path, which the standard leaves open. Update frozen state before the transfer, follow checks-effects-interactions, and consider reentrancy guards.

## Reference implementations {#reference-implementations}

- [ERC-7943 reference contracts](https://github.com/ethereum/ERCs/tree/master/assets/erc-7943/contracts) for ERC-20, ERC-721 and ERC-1155 (educational, not audited)
- [OpenZeppelin `ERC20uRWA`](https://github.com/OpenZeppelin/openzeppelin-community-contracts/blob/master/contracts/token/ERC20/extensions/ERC20uRWA.sol) in the OpenZeppelin community contracts ([docs](https://docs.openzeppelin.com/community-contracts/api/token))
- [CMTAT](https://github.com/CMTA/CMTAT), the CMTA security token framework, with an [ERC-7943 integration guide](https://github.com/CMTA/CMTAT/blob/master/doc/technical/erc-7943-uRWA-integration.md)

## Further reading {#further-reading}

- [EIP-7943: uRWA - Universal Real World Asset Interface](https://eips.ethereum.org/EIPS/eip-7943)
- [EIP-6093: Custom errors for commonly-used tokens](https://eips.ethereum.org/EIPS/eip-6093)
- [ERC-7943 discussion on Ethereum Magicians](https://ethereum-magicians.org/t/erc-universal-rwa-interface/23972)
