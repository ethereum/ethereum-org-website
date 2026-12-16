---
title: "오프체인 데이터 무결성을 위한 머클 증명"
description: "주로 오프체인에 저장되는 데이터의 온체인 데이터 무결성 보장하기"
author: "오리 포메란츠"
tags:
  - 스토리지
skill: advanced
breadcrumb: "머클 증명"
lang: ko
published: 2021-12-30
---

## 소개 {#introduction}

이상적으로는 모든 것을 이더리움 스토리지에 저장하고 싶을 것입니다. 이더리움 스토리지는 수천 대의 컴퓨터에 분산 저장되어 매우 높은 가용성(데이터를 검열할 수 없음)과 무결성(데이터를 무단으로 수정할 수 없음)을 갖추고 있습니다. 하지만 32바이트 단어를 저장하는 데 일반적으로 20,000 가스가 듭니다. 바이트당 600 가스가 넘는 비용은 많은 용도로 사용하기에 너무 비쌉니다.

이 문제를 해결하기 위해 이더리움 생태계는 [탈중앙화된 방식으로 데이터를 저장하는 여러 대안적인 방법](/developers/docs/storage/)을 개발했습니다. 보통 이러한 방법은 가용성과 가격 사이의 절충안을 포함합니다. 하지만 무결성은 대개 보장됩니다.

이 글에서는 [머클 증명](https://en.wikipedia.org/wiki/Merkle_tree)을 사용하여 블록체인에 데이터를 저장하지 않고도 데이터 무결성을 보장하는 <strong>방법</strong>을 배웁니다.

## 작동 방식 {#how-does-it-work}

이론적으로는 데이터의 해시만 온체인에 저장하고, 이를 필요로 하는 트랜잭션에 모든 데이터를 보낼 수 있습니다. 하지만 이 역시 너무 비쌉니다. 트랜잭션에 1바이트의 데이터를 추가하는 데 약 16 가스, 즉 킬로바이트당 약 16,000 가스가 듭니다. 메가바이트당 약 1,600만 가스가 드는 셈인데, 데이터를 해싱하는 추가 비용을 제외하더라도 많은 용도로 사용하기에는 여전히 너무 비쌉니다.

해결책은 데이터의 여러 하위 집합을 반복적으로 해싱하여, 보낼 필요가 없는 데이터에 대해서는 해시만 보낼 수 있게 하는 것입니다. 이는 각 노드가 그 아래에 있는 노드들의 해시인 트리 데이터 구조, 즉 머클 트리를 사용하여 수행합니다.

<MerkleProofDiagram />

루트 해시는 온체인에 저장해야 하는 유일한 부분입니다. 특정 값을 증명하려면, 루트를 얻기 위해 해당 값과 결합해야 하는 모든 해시를 제공합니다. 예를 들어, `C`를 증명하려면 `D`, `H(A-B)`, `H(E-H)`을 제공합니다.

## 구현 {#implementation}

[샘플 코드는 여기에서 제공됩니다](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). 샘플 리포지토리는 구형 툴체인(Hardhat 2, Waffle 및 ethers v5)을 사용한다는 점에 유의하세요. 이 글의 코드는 오늘날 `npm install ethers`가 설치하는 [ethers v6](https://docs.ethers.org/v6/getting-started/)에 맞게 업데이트되었습니다.

### 오프체인 코드 {#offchain-code}

이 글에서는 오프체인 연산에 JavaScript를 사용합니다. 대부분의 탈중앙화 애플리케이션(dapp)은 오프체인 구성 요소를 JavaScript로 작성합니다.

#### 머클 루트 생성 {#creating-the-merkle-root}

먼저 체인에 머클 루트를 제공해야 합니다.

```javascript
const ethers = require("ethers")
```

[ethers 패키지의 해시 함수를 사용합니다](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// 우리가 무결성을 검증해야 하는 원시 데이터입니다. 처음 두 바이트는
// 사용자 식별자이며, 마지막 두 바이트는 사용자가
// 현재 소유하고 있는 토큰의 양입니다.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

각 항목을 단일 256비트 정수로 인코딩하면 예를 들어 JSON을 사용하는 것보다 코드의 가독성이 떨어집니다. 하지만 이는 컨트랙트에서 데이터를 검색하기 위한 처리량이 훨씬 적어지므로 가스 비용이 훨씬 낮아진다는 것을 의미합니다. [온체인에서 JSON을 읽을 수 있지만](https://github.com/chrisdotn/jsmnSol), 피할 수 있다면 사용하지 않는 것이 좋습니다.

```javascript
// BigInts 형태의 해시 값 배열
const hashArray = dataArray
```

이 경우 데이터는 처음부터 256비트 값이므로 처리가 필요하지 않습니다. 문자열과 같이 더 복잡한 데이터 구조를 사용하는 경우, 먼저 데이터를 해싱하여 해시 배열을 얻어야 합니다. 이는 사용자가 다른 사용자의 정보를 알아도 상관없기 때문이기도 합니다. 그렇지 않다면 사용자 1이 사용자 0의 값을 모르고, 사용자 2가 사용자 3의 값을 모르게 하도록 해싱해야 했을 것입니다.

```javascript
// 해시 함수가 예상하는 문자열과
// 우리가 다른 모든 곳에서 사용하는 BigInt 간에 변환합니다.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

ethers 해시 함수는 `0x60A7`와 같은 16진수 숫자가 포함된 JavaScript 문자열을 받을 것으로 예상하고, 동일한 구조의 다른 문자열로 응답합니다. 하지만 나머지 코드에서는 `BigInt`를 사용하는 것이 더 쉬우므로, 16진수 문자열로 변환했다가 다시 되돌립니다.

```javascript
// 순서가 뒤바뀌어도 상관없도록 쌍의 대칭 해시를 만듭니다.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

이 함수는 대칭적입니다(a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b의 해시). 즉, 머클 증명을 확인할 때 증명의 값을 계산된 값 앞이나 뒤 중 어디에 넣을지 걱정할 필요가 없습니다. 머클 증명 확인은 온체인에서 수행되므로, 그곳에서 해야 할 일이 적을수록 좋습니다.

경고:
암호학은 보기보다 어렵습니다.
이 글의 초기 버전에는 해시 함수 `hash(a^b)`가 있었습니다.
이는 **나쁜** 아이디어였는데, `a`와 `b`의 합법적인 값을 알고 있다면 `b' = a^b^a'`를 사용하여 원하는 `a'` 값을 증명할 수 있었기 때문입니다.
이 함수를 사용하면 `hash(a') ^ hash(b')`가 알려진 값(루트로 가는 다음 분기)과 같아지도록 `b'`를 계산해야 하므로 훨씬 더 어렵습니다.

```javascript
// 특정 브랜치가 비어 있고, 값을
// 갖지 않음을 나타내는 값입니다.
const empty = 0n
```

값의 개수가 2의 정수 거듭제곱이 아닐 때는 빈 분기를 처리해야 합니다. 이 프로그램이 이를 처리하는 방법은 0을 자리 표시자로 넣는 것입니다.

![누락된 분기가 있는 머클 트리](merkle-empty-hash.png)

```javascript
// 해시 배열 트리의 한 레벨 위를 계산합니다. 이를 위해
// 순서대로 각 쌍의 해시를 취합니다.
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // 입력을 덮어쓰는 것을 방지하기 위해

  // 필요한 경우 빈 값을 추가합니다 (모든 리프가
  // 쌍을 이루어야 합니다)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

이 함수는 현재 계층의 값 쌍을 해싱하여 머클 트리에서 한 단계 "올라갑니다". 이것이 가장 효율적인 구현은 아니라는 점에 유의하세요. 입력을 복사하는 것을 피하고 루프에서 적절할 때 `empty`를 추가할 수도 있었지만, 이 코드는 가독성을 위해 최적화되었습니다.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // 단일 값만 남을 때까지 트리를 올라갑니다. 이 값이
  // 루트입니다.
  //
  // 레이어에 홀수 개의 항목이 있는 경우
  // oneLevelUp의 코드가 빈 값을 추가합니다. 따라서 예를 들어
  // 10개의 리프가 있다면 두 번째 레이어에는 5개의 브랜치, 세 번째에는 3개의
  // 브랜치, 네 번째에는 2개의 브랜치가 있으며 루트는 다섯 번째가 됩니다.

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

루트를 얻으려면 값이 하나만 남을 때까지 올라갑니다.

#### 머클 증명 생성 {#creating-a-merkle-proof}

머클 증명은 머클 루트를 다시 얻기 위해 증명하려는 값과 함께 해싱할 값들입니다. 증명할 값은 종종 다른 데이터에서 얻을 수 있으므로, 코드의 일부로 포함하기보다는 별도로 제공하는 것을 선호합니다.

```javascript
// 머클 증명은 함께 해시할 항목 목록의 값으로
// 구성됩니다. 대칭 해시 함수를 사용하기 때문에, 증명을 검증할 때는
// 항목의 위치가 필요하지 않으며, 증명을 생성할 때만 필요합니다
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // 최상단에 도달할 때까지
    while (currentLayer.length > 1) {
        // 홀수 길이의 레이어는 없습니다
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // currentN이 홀수이면, 그 이전 값을 증명에 추가합니다
            ? currentLayer[currentN-1]
               // 짝수이면, 그 이후 값을 추가합니다
            : currentLayer[currentN+1])

```

우리는 `(v[0],v[1])`, `(v[2],v[3])` 등을 해싱합니다. 따라서 짝수 값의 경우 다음 값이 필요하고, 홀수 값의 경우 이전 값이 필요합니다.

```javascript
        // 다음 상위 레이어로 이동합니다
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### 온체인 코드 {#onchain-code}

마지막으로 증명을 확인하는 코드가 있습니다. 온체인 코드는 [Solidity](https://docs.soliditylang.org/en/latest/)로 작성되었습니다. 가스가 상대적으로 비싸기 때문에 여기서는 최적화가 훨씬 더 중요합니다.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

저는 개발 중에 [Solidity에서 콘솔 출력](https://hardhat.org/docs/cookbook/debug-logs)을 할 수 있게 해주는 [Hardhat 개발 환경](https://hardhat.org/)을 사용하여 이를 작성했습니다. 컨트랙트 자체는 Hardhat에 의존하지 않으므로, 어떤 Solidity 툴체인으로든 컴파일할 수 있습니다.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // 매우 안전하지 않으므로, 프로덕션 코드에서는
    // 이 함수에 대한 접근을 엄격히 제한해야 하며, 아마도
    // 소유자로 제한해야 합니다.
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

머클 루트에 대한 설정(set) 및 가져오기(get) 함수입니다. 프로덕션 시스템에서 모든 사람이 머클 루트를 업데이트하도록 허용하는 것은 <em>매우 나쁜 아이디어</em>입니다. 여기서는 샘플 코드의 단순성을 위해 그렇게 했습니다. **데이터 무결성이 실제로 중요한 시스템에서는 이렇게 하지 마세요**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

이 함수는 쌍 해시를 생성합니다. 이는 `hash` 및 `pairHash`에 대한 JavaScript 코드를 Solidity로 번역한 것일 뿐입니다.

**참고:** 이것은 가독성을 위한 최적화의 또 다른 사례입니다. [함수 정의](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions)에 따르면, 데이터를 [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) 값으로 저장하고 변환을 피하는 것이 가능할 수 있습니다.

```solidity
    // 머클 증명을 검증합니다.
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

수학적 표기법으로 머클 증명 검증은 다음과 같습니다: `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. 이 코드는 이를 구현합니다.

## 머클 증명과 롤업은 어울리지 않습니다 {#merkle-proofs-and-rollups}

머클 증명은 [롤업](/developers/docs/scaling/#rollups)과 잘 맞지 않습니다. 그 이유는 롤업이 모든 트랜잭션 데이터를 L1에 기록하지만, 처리는 L2에서 하기 때문입니다. 머클 증명의 각 계층은 트랜잭션 데이터에 32바이트 해시를 추가합니다. 1024 단어의 데이터가 있다면, 머클 증명에는 10개의 계층, 즉 320바이트가 필요합니다. 해시는 무작위로 보이므로 롤업 압축으로도 거의 줄어들지 않습니다.

2024년 3월에 [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844)([프로토 댕크샤딩](/roadmap/danksharding/))이 활성화된 이후, 롤업은 트랜잭션 데이터를 블롭 형태로 L1에 게시합니다. 블롭은 자체 수수료 시장을 가지고 있으며 콜 데이터보다 훨씬 저렴합니다. 그럼에도 불구하고 L1에 데이터를 게시하는 것은 보통 롤업 트랜잭션 비용의 주요 부분을 차지하는 반면, L2 처리 및 스토리지는 저렴합니다. 이는 롤업에서 데이터를 사용할 때마다 머클 증명을 보내는 것보다, (트랜잭션에서 제공되는 것이 아니라 처음부터 온체인에서 계산할 수 있다고 가정할 때) 데이터를 L2 스토리지에 기록하는 것이 종종 더 저렴하다는 것을 의미합니다. 정확한 절충안은 블롭 공간과 L2 가스의 현재 가격에 따라 달라지며, 이는 [ETHBEAT](https://ethbeat.org/layer2s/costs)와 같은 사이트에서 비교할 수 있습니다.

## 결론 {#conclusion}

실제로는 머클 트리를 직접 구현할 일이 없을 수도 있습니다. OpenZeppelin의 [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) 컨트랙트와 그에 동반되는 JavaScript 라이브러리인 [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree)처럼 잘 알려져 있고 감사를 받은 라이브러리를 사용할 수 있으며, 일반적으로 암호학 원형을 직접 구현하지 않는 것이 가장 좋습니다. 하지만 이제 머클 증명을 더 잘 이해하고 언제 사용할 가치가 있는지 결정할 수 있기를 바랍니다.

머클 증명은 <em>무결성</em>을 보존하지만 <em>가용성</em>을 보존하지는 않는다는 점에 유의하세요. 데이터 스토리지가 접근을 허용하지 않기로 결정하고 접근을 위한 머클 트리를 구성할 수도 없다면, 다른 사람이 내 자산을 가져갈 수 없다는 사실은 작은 위안에 불과합니다. 따라서 머클 트리는 IPFS와 같은 일종의 탈중앙화된 스토리지와 함께 사용하는 것이 가장 좋습니다.

[제 작업물은 여기에서 더 볼 수 있습니다](https://cryptodocguy.pro/).
