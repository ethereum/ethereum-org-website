---
title: "대체 불가능한 토큰 (NFT)"
metaTitle: "NFT란 무엇인가요? 의미, 예시 및 NFT 작동 방식"
description: "이더리움에서 대체 불가능 토큰이 어떻게 작동하는지, NFT를 소유한다는 것이 무엇을 의미하는지, 그리고 토큰, 메타데이터 및 이에 수반되는 권리를 확인하는 방법에 대해 알아보세요."
lang: ko
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "홀로그램으로 표시되는 이더리움 로고."
summaryPoints:
  - "NFT는 티켓이나 수집품과 같은 항목을 나타낼 수 있는 고유한 토큰입니다."
  - "이더리움에서 누가 토큰을 보유하고 있는지 확인할 수 있습니다."
  - "토큰에 수반되는 권리는 프로젝트의 조건에 따라 다릅니다."
---

## NFT란 무엇인가요? {#what-are-nfts}

NFT(대체 불가능 토큰)는 다른 토큰과 구별할 수 있는 디지털 토큰입니다. 같은 공연의 콘서트 티켓 두 장을 생각해 보세요. 하나는 A1 좌석이고 다른 하나는 B4 좌석입니다. 가격이 같더라도 두 티켓을 바꾸면 앉는 자리가 달라집니다.

이에 비해 1 [ETH](/glossary/#ether)는 다른 ETH와 상호 교환이 가능합니다. 이러한 속성을 <strong>대체 가능성</strong>이라고 합니다.

<VideoWatch slug="learn-nfts-and-defi" />

## NFT를 구매하면 무엇을 소유하게 되나요? {#internet-of-assets}

이더리움에서는 어떤 주소가 토큰을 보유하고 있는지 확인할 수 있습니다. 티켓의 경우, 주최자가 어떤 토큰에 입장 권한을 부여할지 결정합니다. 예술품의 경우, 토큰을 소유한다고 해서 자동으로 저작권이나 인쇄물 판매 권한이 부여되는 것은 아닙니다. 작품을 사용하기 전에 라이선스를 확인하세요.

### 무엇을 검증할 수 있나요? {#nft-comparison}

| 질문 | 확인하는 곳 |
| --- | --- |
| 이것은 어떤 ERC-721 토큰인가요? | 네트워크, 컨트랙트 주소 및 토큰 ID를 확인하세요. 서로 다른 컨트랙트가 동일한 ID를 사용할 수 있습니다. |
| 누가 발행했나요? | 컨트랙트 주소를 크리에이터나 주최자가 공개한 주소와 비교하세요. 누구나 컬렉션 이름을 복사할 수 있습니다. |
| 예술품은 어디에 있나요? | 토큰 메타데이터에 이미지가 포함되어 있거나 다른 곳에 저장된 파일을 가리킬 수 있습니다. 토큰이 이더리움에 남아 있더라도 파일을 사용할 수 없게 될 수 있습니다. |
| 전송할 수 있나요? | 컨트랙트 규칙과 발행자가 항목 사용에 대해 부과한 제한 사항을 확인하세요. |

## NFT는 어디에 사용되나요? {#nft-use-cases}

NFT는 다음을 포함하여 다양한 용도로 사용됩니다.

- 이벤트 참석 증명
- 코스 수료 인증
- 게임 내 소유 가능한 아이템
- 디지털 아트
- [현실 세계 자산](/real-world-assets/) 토큰화
- 온라인 신원 증명
- 콘텐츠 접근 제어
- 티켓팅
- 탈중앙화된 인터넷 도메인 이름
- [탈중앙화 금융 (DeFi)](/glossary/#defi)의 담보

당신이 통제권을 잃거나 중개자에게 수익을 희생하지 않고 NFT를 사용하여 자신의 작품을 공유하고 싶은 아티스트일 수 있습니다. 새로운 컨트랙트를 생성하고 NFT의 수, 속성 및 특정 예술품에 대한 링크를 지정할 수 있습니다. 아티스트로서 <strong>지급받아야 할 로열티를 스마트 컨트랙트에 프로그래밍</strong>할 수 있습니다(예: NFT가 전송될 때마다 판매 가격의 5%를 컨트랙트 소유자에게 전송). 또한 컨트랙트를 배포한 [지갑](/glossary/#wallet)을 소유하고 있기 때문에 자신이 NFT를 생성했다는 것을 항상 증명할 수 있습니다. 구매자는 자신의 지갑 [주소](/glossary/#address)가 스마트 컨트랙트의 토큰과 연결되어 있기 때문에 컬렉션의 <strong>진품 NFT</strong>를 소유하고 있음을 쉽게 증명할 수 있습니다. 그들은 진품임을 확신하며 이더리움 생태계 전반에서 이를 사용할 수 있습니다.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>나만의 NFT 아트/수집품을 탐색, 구매 또는 생성해 보세요...</div>
  <ButtonLink href="/apps/categories/collectibles">
    NFT 아트 탐색하기
  </ButtonLink>
</AlertContent>
</Alert>

또는 스포츠 경기 티켓을 생각해 보세요. <strong>이벤트 주최자가 판매할 티켓 수를 선택할 수 있는 것</strong>처럼, NFT 크리에이터는 복제본이 몇 개나 존재할지 결정할 수 있습니다. 때로는 5,000장의 일반 입장권처럼 완전히 동일한 복제본일 수도 있습니다. 때로는 지정석 티켓처럼 매우 유사하지만 각각 조금씩 다른 여러 개가 발행되기도 합니다. 이러한 티켓은 티켓 판매 대행사에게 수수료를 지불하지 않고 피어 투 피어로 사고팔 수 있으며, 구매자는 컨트랙트 주소를 확인하여 항상 티켓의 진위 여부를 확신할 수 있습니다.

ethereum.org에서 **NFT는 사람들이 당사의 GitHub 리포지토리에 의미 있게 기여했거나**(웹사이트 프로그래밍, 문서 작성 또는 수정 등), 콘텐츠를 번역했거나, 커뮤니티 콜에 참석했음을 증명하는 데 사용되며, 심지어 자체 NFT 도메인 이름도 가지고 있습니다. ethereum.org에 기여하면 [POAP](/glossary/#poap) NFT를 청구할 수 있습니다. 일부 암호화폐 밋업에서는 POAP를 티켓으로 사용하기도 했습니다. [기여에 대해 더 알아보기](/contributing/#poap). 또한 [ethereum.org 수집품](/collectibles/) 페이지를 탐색하여 커뮤니티 달성 NFT를 확인할 수 있습니다.

![ethereum.org POAP](./poap.png)

이 웹사이트는 또한 NFT로 구동되는 대체 도메인 이름인 <strong>ethereum.eth</strong>를 가지고 있습니다. 우리의 `.org` 주소는 도메인 이름 시스템(DNS) 제공업체에 의해 중앙 집중식으로 관리되는 반면, ethereum`.eth`는 이더리움 네임 서비스(ENS)를 통해 이더리움에 등록됩니다. 그리고 이는 우리가 소유하고 관리합니다. [ENS 기록 확인하기](https://app.ens.domains/name/ethereum.eth)

[ENS에 대해 더 알아보기](https://app.ens.domains)

<Divider />

## NFT는 어떻게 작동하나요? {#how-nfts-work}

이더리움 블록체인의 다른 디지털 항목과 마찬가지로 NFT는 '스마트 컨트랙트'라는 특별한 이더리움 기반 컴퓨터 프로그램을 통해 생성됩니다. 이러한 컨트랙트는 컨트랙트가 할 수 있는 작업을 결정하는 [ERC-721](/glossary/#erc-721) 또는 [ERC-1155](/glossary/#erc-1155) 표준과 같은 특정 규칙을 따릅니다.

NFT 스마트 컨트랙트는 몇 가지 주요 작업을 수행할 수 있습니다.

- **NFT 생성:** 새로운 NFT를 만들 수 있습니다.
- **소유권 할당:** 특정 이더리움 주소에 연결하여 누가 어떤 NFT를 소유하고 있는지 추적합니다.
- **각 NFT에 ID 부여:** 각 NFT에는 고유성을 부여하는 번호가 있습니다. 또한 일반적으로 NFT가 나타내는 것을 설명하는 정보(메타데이터)가 첨부되어 있습니다.

누군가 NFT를 '생성'하거나 '발행(mint)'할 때, 그들은 기본적으로 스마트 컨트랙트에게 특정 NFT의 소유권을 자신에게 부여하라고 지시하는 것입니다. 이 정보는 블록체인에 안전하고 공개적으로 저장됩니다.

또한 컨트랙트 생성자는 추가 규칙을 더할 수 있습니다. 특정 NFT를 얼마나 많이 만들 수 있는지 제한하거나, NFT의 소유자가 바뀔 때마다 소액의 로열티 수수료를 받도록 결정할 수 있습니다.

### NFT 보안 {#nft-security}

이더리움의 보안은 [지분 증명 (PoS)](/glossary/#pos)에서 비롯됩니다. 이 시스템은 악의적인 행동에 대해 경제적인 불이익을 주도록 설계되어 이더리움을 위조 불가능하게 만듭니다. 이것이 NFT를 가능하게 하는 요소입니다. NFT 트랜잭션이 포함된 [블록](/glossary/#block)이 [완결된](/glossary/#finality) 상태가 되면, 공격자가 이를 변경하는 데 수백만 ETH의 비용이 듭니다. 이더리움 소프트웨어를 실행하는 사람이라면 누구나 NFT에 대한 부정한 조작을 즉시 감지할 수 있으며, 악의적인 행위자는 경제적 처벌을 받고 퇴출당하게 됩니다.

NFT와 관련된 보안 문제는 대부분 피싱 사기, 스마트 컨트랙트 취약점 또는 사용자 오류(개인 키를 무심코 노출하는 등)와 관련이 있으므로, NFT 소유자에게는 철저한 지갑 보안이 매우 중요합니다.

<ButtonLink href="/security/ethereum/">
  보안에 대해 더 알아보기
</ButtonLink>

## 더 읽어보기 {#further-reading}

- [초보자를 위한 NFT 가이드](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, 2020년 1월_
- [Etherscan NFT 트래커](https://etherscan.io/nft-top-contracts)
- [Blockscout NFT 트래커](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [ERC-721 토큰 표준](/developers/docs/standards/tokens/erc-721/)
- [ERC-1155 토큰 표준](/developers/docs/standards/tokens/erc-1155/)
- [NFT 표준 위키](https://nft-standards.gitbook.io/nft-standards-wiki)
## 기타 자료 {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
