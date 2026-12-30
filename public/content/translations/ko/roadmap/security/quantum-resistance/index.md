---
title: "양자 컴퓨터에 대비하는 이더리움"
description: "양자 컴퓨터가 이더리움에 미칠 수 있는 영향, 이더리움이 포스트 양자 보안을 준비하는 방법, 변경 사항이 적용되는 시기, 그리고 사용자가 취해야 할 조치에 대해 알아봅니다."
lang: ko
image: /images/roadmap/roadmap-future.png
alt: "이더리움 로드맵"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">현재 여러분의 ETH는 안전합니다. 대부분의 보유자는 아직 아무것도 할 필요가 없습니다.</AlertTitle>
<AlertDescription>

공개적으로 시연된 양자 컴퓨터 중 이더리움의 암호학을 깰 수 있는 것은 없습니다. 더 강력한 기계가 언젠가 그 일부를 깰 수 있으므로, 이더리움은 이를 미리 준비하고 있습니다.

2026년 12월 기준, [이더리움의 포스트 양자 계획의 목표](https://pq.ethereum.org/plan/)는 2027년 상반기까지 포스트 양자 이더리움 베이스 레이어를 구축하는 것입니다. 이는 네트워크를 위한 목표일 뿐, 지갑 사용자를 위한 마감 기한이 아닙니다. 지갑, 앱, 사용자들은 시간이 지남에 따라 점진적으로 전환될 것입니다.

</AlertDescription>
</AlertContent>
</Alert>

## 양자 내성이 왜 중요한가요? {#why-quantum-resistance-matters}

이더리움은 암호학을 사용하여 누가 무엇을 소유하고 있는지 증명합니다. 트랜잭션을 보낼 때, 지갑은 비밀키로 서명합니다. 누구나 서명을 확인할 수 있지만, 키의 소유자만이 서명을 생성할 수 있습니다. 이더리움을 보호하는 컴퓨터인 [검증자](/glossary/#validator)들도 같은 방식으로 새로운 블록에 대한 투표에 서명합니다.

충분히 강력한 양자 컴퓨터는 공개된 정보로부터 비밀키를 알아내어 이러한 서명을 위조할 수 있습니다. 오늘날의 양자 컴퓨터는 너무 작고 오류가 많아 이를 수행할 수 없습니다. 언제 그런 능력을 갖춘 기계가 등장할지는 아무도 모르지만, [오늘날의 서명을 깨는 데 필요한 기계에 대한 연구 추정치](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/)는 계속해서 작아지고 있습니다.

조기 업그레이드는 맞는 키를 가진 사람이 나타나기 전에 자물쇠를 바꾸는 것과 같습니다. 이는 압박 속에서 서둘러 변경하는 대신, 이더리움이 새로운 보안 방식을 신중하게 설계, 테스트 및 도입할 수 있는 시간을 제공합니다.

## 이더리움은 어떻게 준비하고 있나요? {#the-plan}

이더리움은 위험에 처한 부분들을 해시 함수 기반의 방법으로 대체할 계획입니다. 이는 이더리움이 이미 사용하고 있는 암호학의 한 종류로, 충분히 큰 매개변수와 함께 사용될 경우 양자 컴퓨터에 대해서도 안전하게 유지될 것으로 예상됩니다. 이 작업은 세 가지 영역을 다룹니다.

### 계정 보호 {#protecting-accounts}

계획된 업그레이드를 통해 지갑은 양자 내성 서명을 포함한 새로운 유형의 서명을 추가할 수 있게 됩니다. 목표는 모든 토큰을 새로운 주소로 옮기는 대신, 기존 계정을 유지하면서 보안 방식을 전환하는 것입니다. 새로운 서명 유형을 추가하는 것만으로는 충분하지 않습니다. 계정의 원래 키가 새로운 서명을 우회할 수 없도록 원래 키도 폐기되어야 합니다. [Hegotá 업그레이드에 예정된](/roadmap/hegota/#other-scheduled-changes) 변경 사항들은 이를 가능하게 하도록 설계되었습니다. DeFi 프로토콜 및 브릿지와 같은 일부 앱들도 자체적인 보안 업데이트가 필요할 수 있습니다.

### 네트워크 보호 {#protecting-the-network}

검증자들은 양자 내성 서명으로 전환할 것입니다. 이 서명들은 오늘날의 서명보다 훨씬 크며, 검증자들은 끊임없이 투표에 서명합니다. 네트워크가 원활하게 작동하도록 유지하기 위해, 연구원들은 많은 서명을 누구나 확인할 수 있는 하나의 작은 증명으로 결합하는 방법을 개발하고 있습니다.

### 확장성 네트워크 보호 {#protecting-scaling-networks}

[레이어 2](/layer-2/) 네트워크는 누구나 확인할 수 있도록 이더리움에 데이터를 게시합니다. 이더리움이 해당 데이터를 검증하는 데 사용하는 방법인 [KZG 커밋먼트](/roadmap/danksharding/#what-is-kzg)는 양자 컴퓨터에 의해 깨질 수 있으므로 대체될 것입니다. 각 레이어 2 네트워크 또한 브릿지 및 관리자 키와 같은 자체 시스템을 업그레이드해야 합니다.

## 변경 사항은 언제 적용되나요? {#timeline}

변경 사항은 여러 네트워크 업그레이드를 통해 단계적으로 도입될 것입니다. 계획된 업그레이드는 실제 적용되기 전에 변경될 수 있습니다.

2026년 12월 기준, [이더리움의 포스트 양자 계획](https://pq.ethereum.org/plan/)은 다음 단계들을 제시합니다:

- **현재**: 연구 및 클라이언트 팀들이 테스트 네트워크에서 새로운 방법들을 테스트하고 있습니다.
- **2027년 1분기 (유력)**: [Hegotá 네트워크 업그레이드](/roadmap/hegota/)를 통해 계정이 양자 안전 서명을 선택할 수 있게 될 예정입니다. 이더리움 재단은 이번 분기에 이를 출시하는 것을 선호하지만, 코어 개발자들은 아직 날짜를 정하지 않았습니다. 사람들이 새로운 방법을 사용하려면 먼저 지갑이 이를 지원해야 합니다.
- **검증자 서명 (아직 미정)**: Hegotá는 검증자들이 현재 키와 함께 양자 내성 키를 등록할 수 있도록 할 예정입니다([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). 키를 등록하는 것 자체로는 아무것도 바뀌지 않지만, 전환 전에 모든 검증자가 키를 등록해야 합니다. 이후 검증자들이 어떻게 전환할지, 그리고 그것이 Izar에서 이루어질지 아니면 이후 업그레이드에서 이루어질지는 아직 결정 중입니다.
- **2027년 상반기 (목표)**: 포스트 양자 이더리움 베이스 레이어 구축으로, 2026년 12월 8일 Ethlabs가 설정한 목표입니다.
- **그 이후**: 지갑, 앱, 사용자들이 새로운 방식으로 전환합니다. 이는 시간이 걸릴 것이며, 확정된 날짜는 없습니다.

이러한 업그레이드 중 어느 것도 아직 확정된 날짜가 없으며, 지갑 사용자를 위한 마감 기한도 아닙니다.

## 사용자는 무엇을 해야 하나요? {#what-users-need-to-do}

**대부분의 보유자는 현재 아무것도 할 필요가 없습니다.** 평소처럼 지갑을 계속 사용하세요. 새로운 방식이 준비되면, 지갑 제공업체들이 전환 방법을 설명할 것으로 예상됩니다.

상당량의 ETH를 보유하고 있거나 다른 사람의 키를 보관하고 있다면, 설정을 변경하기 전에 아래의 최신 지침을 확인하세요. 지금 당장 계정을 양자 안전하게 만들어준다고 판매되는 모든 것을 주의하세요.

지갑을 양자 안전하게 만들어줄 수 있다고 말하는 사람과 **절대 복구 구문을 공유하지 마세요**. 그것은 사기입니다. 지갑 키를 "마이그레이션"하거나 "등록"하라고 요구하거나, 업그레이드를 위해 ETH를 어딘가로 보내라고 요구하는 사람은 무시하세요.

<Card size="lg" title="이더리움의 포스트 양자 작업 팔로우하기" description="pq.ethereum.org는 보유자, 개발자, 스테이커 및 인프라 팀을 위한 가이드와 함께 계획, 진행 상황 및 연구를 추적합니다." ctaLabel="나에게 어떤 의미인지 확인하기" href="https://pq.ethereum.org/for-you/" />

## 흔한 오해 {#misconceptions}

- **"양자 컴퓨터는 이미 암호화폐를 훔칠 수 있다."** 공개적으로 시연된 양자 컴퓨터 중 이더리움 계정을 보호하는 서명을 깰 수 있는 것은 없습니다.
- **"양자 컴퓨터가 이더리움의 모든 것을 깨뜨릴 것이다."** 암호학의 일부만이 위험에 처해 있습니다. 이더리움의 새로운 방식이 사용하는 해시 함수는 양자 컴퓨터가 깰 수 없는 것으로 알려져 있습니다.
- **"모든 사람은 2027년 상반기까지 지갑을 전환해야 합니다."** 아닙니다. [이더리움의 포스트 양자 계획](https://pq.ethereum.org/plan/)은 이더리움 베이스 레이어에 대한 목표를 설정한 것이지, 모든 지갑, 앱 또는 사용자가 전환해야 하는 마감 기한이 아닙니다. [대부분의 보유자는 현재 아무런 조치를 취할 필요가 없습니다](https://pq.ethereum.org/for-you/).
- **"양자 안전 지갑이나 토큰을 사야 한다."** 구매해야 할 것은 아무것도 없습니다. 이를 판매하는 사람을 주의하세요.
- **"모든 토큰을 새로운 주소로 옮겨야 할 것이다."** 계획은 기존 계정을 유지하면서 보안 방식을 변경할 수 있도록 하는 것입니다.

## 자주 묻는 질문 {#faq}

<ExpandableCard title="비활성 지갑은 어떻게 되나요?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

이는 아직 미해결 문제입니다. 일부 계정은 수년 동안 사용되지 않았습니다. 소유자가 전환해야 한다는 사실을 모르거나 접근 권한을 잃었을 수 있습니다. 이더리움 커뮤니티는 이를 어떻게 처리할지 아직 합의하지 않았습니다. 여전히 제어할 수 있는 비활성 계정이 있다면, 새로운 방식이 제공될 때 전환할 수 있을 것입니다.

</ExpandableCard>

<ExpandableCard title="일부 계정이 다른 계정보다 더 노출되어 있나요?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

네, 약간 그렇습니다. 계정이 첫 번째 트랜잭션을 보낼 때, 해당 공개키가 온체인에 표시됩니다. 미래의 양자 컴퓨터가 계정을 공격하려면 그 공개키가 필요합니다. 자금을 받기만 하고 온체인에 서명(예: 토큰 허가)을 게시한 적이 없는 계정은 주소만 표시되므로 약간의 추가적인 보호를 받습니다. 이 보호는 계정이 처음으로 트랜잭션을 보낼 때 끝납니다. 모든 계정은 새로운 방식이 제공되면 여전히 전환해야 합니다.

</ExpandableCard>

<ExpandableCard title="언제 전환해야 하는지 어떻게 알 수 있나요?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

새로운 방식이 제공되면 지갑 제공업체가 알려줄 것으로 예상됩니다. 또한 [pq.ethereum.org에서 진행 상황과 최신 지침을 팔로우](https://pq.ethereum.org/for-you/)할 수도 있습니다. 신속한 조치를 촉구하는 예상치 못한 메시지를 주의하세요.

</ExpandableCard>

<ExpandableCard title="EIP-7702가 내 계정을 양자 안전하게 만들어주나요?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

그 자체로는 아닙니다. EIP-7702 위임은 계정에 스마트 컨트랙트 코드를 추가하지만, 원래 키가 여전히 계정을 제어합니다. 양자 안전 계정에는 새로운 서명 유형과 이전 키를 폐기하는 방법이 필요합니다.

</ExpandableCard>

<ExpandableCard title="DeFi 앱, 브릿지 또는 레이어 2 네트워크의 자금은 어떻게 되나요?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

계정을 전환하면 해당 계정이 제어하는 자산이 보호됩니다. 앱, 브릿지 및 레이어 2 네트워크는 자체 보안을 갖추고 있으며 별도로 업데이트될 것입니다. 각 프로젝트의 계획에 대한 자체 공지를 따르세요.

</ExpandableCard>

## 더 읽어보기 {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: 이더리움의 포스트 양자 작업에 대한 계획, 진행 상황 및 연구
- [PQAI 전환 트래커](https://forkcast.org/pqai/) - _Forkcast_: 계획된 각 업그레이드 및 제안의 실시간 상태
- [PQAI #0: 포스트 양자, 포스트 AI 세계를 위한 이더리움 준비](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: 이 작업이 지금 진행되는 이유
- [고급 AI에 대비하는 이더리움](/roadmap/security/ai-resilience/): 이더리움이 AI의 발전에 맞서 소프트웨어와 암호학을 강화하는 방법
- [양자 취약점을 책임감 있게 공개하여 암호화폐 보호하기](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: 오늘날의 서명을 깨는 데 필요한 양자 컴퓨터의 추정치
