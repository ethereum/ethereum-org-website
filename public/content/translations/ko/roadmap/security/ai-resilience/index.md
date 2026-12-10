---
title: "고급 AI에 대비하는 이더리움"
description: "AI의 발전이 이더리움의 보안을 어떻게 변화시키는지, 어떤 위험이 있고 없는지, 그리고 이에 대응하여 프로토콜이 어떻게 강화되고 있는지 알아봅니다."
lang: ko
image: /images/roadmap/roadmap-security.png
alt: "이더리움 로드맵"
template: roadmap
summaryPoints:
  - AI 도구는 이제 사람이 검토하는 것보다 더 빠르게 소프트웨어 버그를 찾아내며, 공격자와 방어자 모두에게 도움을 줍니다
  - 이더리움은 보수적인 암호학, 정형 검증, 그리고 여러 독립적인 팀을 통해 보안을 강화하며 대응하고 있습니다
  - 여러분의 ETH는 현재 안전하며, 아무런 조치도 취할 필요가 없습니다
---

불과 몇 년 만에 AI 모델은 코드 한 줄을 겨우 완성하는 수준에서 세계에서 가장 엄격하게 검토되는 소프트웨어의 실제 취약점을 찾아내는 수준으로 발전했습니다. 수십 년 동안 가치를 보호하도록 구축된 네트워크의 경우, 이는 보안 환경을 변화시킵니다. 이 페이지에서는 AI가 이더리움에 어떤 변화를 가져오는지, 어떤 것은 변하지 않는지, 그리고 이에 대응하여 프로토콜이 어떻게 강화되고 있는지 설명합니다.

이더리움 재단은 고급 AI와 [양자 컴퓨터의 위협](/roadmap/security/quantum-resistance/)에 함께 대비하고 있습니다. 동일한 작업의 상당 부분이 두 가지 모두를 해결하기 때문입니다. 목표는 "포스트 양자(post-quantum)" 및 "포스트 AI(post-AI)" 이더리움, 즉 두 가지가 모두 존재하는 세상에서도 안전하게 유지되도록 구축하는 것입니다.

<ExpandableCard title="현재 이더리움은 AI의 위협을 받고 있나요?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

공개적으로 알려진 AI 기술 중 이더리움 계정을 보호하는 서명을 해독할 수 있는 것은 없으며, 여러분이 취해야 할 조치는 없습니다. 더 가까운 위험은 소프트웨어에 있습니다. AI는 코드의 버그를 더 쉽게 찾을 수 있게 해주며, 이것이 바로 이더리움 클라이언트와 앱을 구축하는 팀들이 지금 코드를 강화하고 있는 이유입니다.

</ExpandableCard>

## AI가 가져오는 변화 {#what-ai-changes}

AI는 두 가지 다른 방식으로 이더리움의 보안에 영향을 미칩니다. 소프트웨어의 버그 검색 속도를 높이고, [암호학](/glossary/#cryptography)의 기반이 되는 수학 연구를 가속화할 수 있습니다.

### 소프트웨어 버그 찾기 {#finding-bugs}

AI 모델은 이미 사람이 검토하는 것보다 더 빠르게 프로덕션 소프트웨어에서 버그를 찾아내고 있습니다. 이더리움 재단은 세계에서 가장 면밀히 조사되는 코드베이스 중 하나인 Linux 커널의 수천 개 버그도 여기에 포함된다고 언급합니다.&#x2060;<sup>[[1]](#further-reading)</sup>

네트워크를 실행하는 클라이언트, 앱을 구축하는 [스마트 컨트랙트](/glossary/#smart-contract), 사람들이 사용하는 지갑 등 이더리움 위에 구축된 모든 것은 소프트웨어입니다. 공격자가 결함을 찾는 데 도움이 되는 도구는 방어자에게도 도움이 됩니다. 중요한 것은 누가 먼저 결함을 발견하고 얼마나 빨리 수정하느냐입니다.

### 암호학 기반 수학의 약화 {#weakening-the-math}

암호학은 풀기 매우 어렵다고 여겨지는 수학 문제에 의존합니다. 예를 들어, 이더리움의 서명은 타원 곡선과 관련된 문제에 의존합니다. AI 모델은 수십 년 동안 유지되어 온 알고리즘을 개선하기 시작했으며, 이더리움 재단 연구원들은 암호학의 기반이 되는 수학도 예외가 아닐 것으로 예상합니다.&#x2060;<sup>[[1]](#further-reading)</sup>

그렇다고 해서 AI가 이더리움의 암호학을 무력화한다는 의미는 아닙니다. 이더리움 재단 연구원들의 말에 따르면:

> 이것이 AI가 우리의 암호학이 의존하는 난이도 가정을 깰 수 있거나 깰 것이라는 것을 즉각적으로 의미하지는 않습니다.

하지만 이는 오늘날의 가정이 얼마나 오래 유지될지에 대한 불확실성을 더합니다. 양자 공격과 달리, 더 나은 알고리즘은 새로운 종류의 하드웨어가 필요하지 않습니다. 누군가 알고리즘을 발견하는 즉시 오늘날의 비양자 컴퓨터에서 실행될 수 있습니다.

암호학적 가정은 갑자기 약화될 수도 있습니다. 2026년 12월, 이더리움 재단 연구원들은 일부 프라이버시 앱과 영지식 증명 시스템에서 사용되는 타원 곡선인 BN254가 "이제 고전적인 비양자 공격자를 포함하여 안전하지 않은 것으로 간주되어야 한다"고 경고했습니다.&#x2060;<sup>[[2]](#further-reading)</sup> 이 경고는 취약점이 어떻게 발견되었는지는 밝히지 않았습니다. 이는 미국 보안 기관들이 AI 기업들이 사용 중인 일부 암호학에 영향을 미치는 발견을 공개했다고 밝힌 지 며칠 만에 나온 것으로, 즉각적이고 광범위한 위협은 없는 것으로 평가되었습니다.&#x2060;<sup>[[3]](#further-reading)</sup> 이더리움 자체는 위험하지 않으며, 일반 지갑에 있는 ETH와 토큰은 아무런 조치도 필요하지 않습니다.

## 이더리움의 대응 방법 {#how-ethereum-is-responding}

AI에 대한 이더리움의 해답은 단일 기능이 아닙니다. 이는 <strong>강화(hardening)</strong>에 대한 헌신입니다. 훨씬 더 나은 도구를 가진 공격자라도 모든 계층을 뚫기 어렵게 만드는 것입니다.

### 보수적인 암호학 {#conservative-cryptography}

이더리움 재단은 사용 가능한 가장 보수적이고 잘 연구된 수학에 의존하는 <strong>해시 기반 암호학(hash-based cryptography)</strong>으로의 전환을 지지하고 있습니다. 이더리움은 이미 해시 함수의 보안에 의존하고 있으므로, 이는 새로운 가정을 추가하지 않습니다. 이더리움 재단 연구원들은 이 모든 작업에 이더리움이 출시 이후 사용해 온 해시 함수인 케착-256을 권장합니다. 수년간의 해독 시도를 견뎌냈고 여전히 넓은 안전 여유를 가지고 있기 때문입니다.&#x2060;<sup>[[4]](#further-reading)</sup>

동일한 조치가 양자 컴퓨터로부터도 보호하므로, 두 가지 위협이 하나의 계획을 공유하는 것입니다. 검증자 서명, 사용자 계정, 그리고 [롤업](/glossary/#rollups)이 게시하는 데이터가 모두 전환될 것이지만, 계정이 어떤 서명 체계를 사용할지는 아직 결정 중입니다. [이더리움이 양자 컴퓨터에 대비하는 방법](/roadmap/security/quantum-resistance/#the-plan)에서 각 부분을 더 자세히 설명합니다.

### 정형 검증 {#formal-verification}

테스트는 누군가 테스트하려고 생각한 경우에 코드가 작동함을 보여줄 수 있습니다. <strong>정형 검증</strong>은 한 걸음 더 나아갑니다. 수학적 증명을 사용하여 코드가 사양에 명시된 대로 정확하게 작동함을 보여주며, 이는 전체 버그 클래스를 한 번에 배제합니다. 공격자가 기계의 속도로 버그를 검색할 수 있을 때 이는 더욱 중요합니다.

이더리움 연구원들은 핵심 구성 요소가 정형 검증되기를 원합니다. EthLib가 한 가지 예입니다. 해시 함수와 서명부터 합의 규칙에 이르기까지 기계가 확인한 증명을 갖춘 이더리움 구성 요소의 라이브러리입니다.&#x2060;<sup>[[5]](#further-reading)</sup> 이더리움 재단은 또한 이더리움 트랜잭션이 올바르게 실행되었음을 증명하는 시스템인 zkEVM과 이들이 의존하는 증명 시스템의 정형 검증을 지원합니다.&#x2060;<sup>[[6]](#further-reading)</sup>

### 기능보다 보안 우선 {#security-before-features}

이더리움 재단은 프로토콜 보안 팀의 규모를 두 배로 늘렸으며, 보안 강화를 위한 엔지니어링 시간을 확보하기 위해 [Hegotá 업그레이드](/roadmap/hegota/)에서 자체 제안 중 하나를 철회했습니다.&#x2060;<sup>[[1]](#further-reading)</sup> 2026년 12월, 재단은 "다른 로드맵의 진행을 희생하더라도" 포스트 양자 및 AI 보안을 모든 직원의 최우선 과제로 삼았습니다.&#x2060;<sup>[[7]](#further-reading)</sup>

더 단순한 프로토콜은 공격자가 악용할 여지를 줄여줍니다. [이더리움 단순화](/roadmap/security/#simpler-and-more-efficient-protocol)와 기술 부채 제거도 동일한 노력의 일환입니다.

### 여러 독립적인 팀 {#independent-teams}

이더리움은 [독립적으로 구축된 여러 클라이언트](/developers/docs/nodes-and-clients/client-diversity/)에서 실행되므로, 하나에 버그가 발생하더라도 전체 네트워크가 중단되지 않습니다. [버그 바운티 프로그램](/bug-bounty/)은 문제를 발견하고 책임감 있게 보고하는 모든 사람에게 보상을 제공하며, AI 도구는 이러한 모든 팀이 문제를 더 빨리 찾고 수정하는 데 도움을 줄 수 있습니다.

## 여러분에게 미치는 영향 {#what-this-means-for-you}

- **ETH를 보유하고 있는 경우:** 현재 여러분이 취해야 할 조치는 없습니다. 업그레이드에 여러분의 조치가 필요한 경우, 지갑에서 안내해 드릴 것입니다. **어떤 업그레이드도 여러분에게 ETH를 다른 사람에게 보내거나 복구 구문을 공유하도록 요구하지 않습니다.** 사기꾼들이 AI와 암호학 무력화에 대한 헤드라인을 이용해 공포를 조장할 수 있으니 주의하세요.
- **AI는 사기 수법도 변화시켰습니다.** 딥페이크 비디오, 복제된 음성, 가짜 웹사이트로 유도하는 AI 챗봇이 오늘날 모두 사용되고 있습니다. [암호화폐 사기를 식별하는 방법 알아보기](/security/scams/).
- **AI 에이전트가 지갑을 사용하도록 허용하는 경우:** 필요한 자금만 있는 별도의 계정을 제공하고 지출 한도를 설정하세요. [승인 및 위임 관리 방법 알아보기](/security/ethereum/#manage-approvals-permits-and-delegations).
- **이더리움 기반으로 구축하는 경우:** 공격자가 어떤 사람보다 코드를 더 빨리 읽을 수 있는 AI 도구를 가지고 있다고 가정하세요. 감사, 정형 기법, 버그 바운티를 활용하고, 동일한 AI 도구를 사용하여 공격자보다 먼저 문제를 찾으세요. 앱, 롤업 또는 브릿지가 BN254 증명에 의존하는 경우 지금 방어 체계를 재검토하세요.

## 타임라인 {#timeline}

AI 복원력은 [양자 내성 암호학으로의 전환](/roadmap/security/quantum-resistance/#timeline)과 타임라인을 공유합니다. 이는 목표일 뿐 확정된 약속은 아니며 변경될 수 있습니다.

- **2027년 1월:** 타임라인에 대한 계획된 검토&#x2060;<sup>[[8]](#further-reading)</sup>
- **2027년 1분기 (계획):** 이더리움 재단은 지갑이 양자 내성 서명을 제공하기 시작할 수 있도록 하는 Hegotá 업그레이드 배포를 선호합니다.&#x2060;<sup>[[7]](#further-reading)</sup>
- **2027년 상반기 (목표):** 메인넷에서의 양자 내성 트랜잭션, 검증자를 위한 업그레이드 준비 완료&#x2060;<sup>[[8]](#further-reading)</sup>
- **2027년 말 (목표):** [2026년 12월 2일 이더리움 재단이 제시한](https://x.com/ethereumfndn/status/2128199550837948711) 포스트 양자 보안

<LinkWithArrow href="https://pq.ethereum.org">이더리움의 포스트 양자 및 AI 보안 작업에 대한 최신 소식 팔로우하기</LinkWithArrow>

## 자주 묻는 질문 {#faq}

<ExpandableCard title="AI가 이더리움의 암호학을 무력화할 수 있나요?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

지금까지 밝혀진 바에 따르면 그렇지 않습니다. 이더리움 계정과 검증자를 보호하는 서명을 해독할 수 있는 AI 기술은 공개적으로 알려진 바가 없으며, 많은 연구자들은 갑작스러운 해독 가능성을 낮게 보고 있습니다. 그럼에도 불구하고 더 나은 알고리즘이 언제든 나타날 수 있기 때문에 대비하고 있습니다. 보수적인 해시 기반 암호학으로 전환하면 이러한 위험을 줄일 수 있습니다.

</ExpandableCard>

<ExpandableCard title="왜 AI와 양자 컴퓨팅은 하나의 문제로 다뤄지나요?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

두 가지 모두 오늘날의 서명이 의존하는 수학을 약화시킬 수 있으며, 타원 곡선 암호학을 해시 기반 암호학으로 대체하면 두 가지 문제 모두를 해결할 수 있습니다. 이를 하나의 프로그램으로 취급하면 두 번의 개별적인 마이그레이션을 피할 수 있습니다. AI 위협의 소프트웨어 측면은 강화 및 정형 검증이라는 자체적인 해답이 필요합니다. 일부 연구자들은 두 목표를 상호 보완적이라기보다는 별개로 보며, 새로운 암호학을 위해 클라이언트 소프트웨어를 다시 작성하면 보호해야 할 새로운 코드가 추가된다고 지적합니다.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="'포스트 AI'는 이더리움이 미래의 모든 AI로부터 안전하다는 뜻인가요?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

아닙니다. "포스트 AI"는 목표일 뿐 보장이 아닙니다. 2027년 계획을 주도하는 Ethlabs 연구원들은 이를 가능한 한 적은 가정에 기반한 암호학과 대규모로 버그를 찾는 AI 모델에 맞서 강화된 클라이언트 소프트웨어라고 설명합니다.&#x2060;<sup>[[10]](#further-reading)</sup> 어떤 시스템도 미래의 모든 기능에 대해 안전하다고 인증받을 수는 없습니다. 목표는 이더리움을 가능한 한 뚫기 어렵게 만들고 지속적으로 개선하는 것입니다.

</ExpandableCard>

## 추가 읽을거리 {#further-reading}

1. [PQAI #0: 포스트 양자, 포스트 AI 세계를 위한 이더리움 준비](https://blog.ethereum.org/2026/11/23/pqai-0) - _이더리움 재단_
2. [BN254 곡선에 대한 보안 경고](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _이더리움 재단_
3. [암호학 및 사이버 보안 기능의 최근 발전에 대한 공동 성명](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA 및 ONCD_
4. [PQAI #1: 모든 것을 지배하는 하나의 해시: 이더리움의 포스트 양자, 포스트 AI 시대를 위한 케착-256](https://blog.ethereum.org/2026/11/24/pqai-1) - _이더리움 재단_
5. [EthLib: 정형 검증된 이더리움 기본 요소](https://github.com/ethereum/EthLib) - _GitHub_
6. [검증된 zkEVM 프로젝트](https://verified-zkevm.org/) - _이더리움 재단_
7. [PQAI #2: 암호학적 전쟁 모드](https://blog.ethereum.org/2026/12/08/pqai-2) - _이더리움 재단_
8. [이더리움의 포스트 양자 로드맵](https://pq.ethereum.org/roadmap/) - _이더리움 재단_
9. [pqai27에 대한 초기 생각](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [포스트 양자 및 포스트 AI 타임라인에 대한 Ethlabs의 견해](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_

- [양자 컴퓨터에 대비하는 이더리움](/roadmap/security/quantum-resistance/)
- [보안이 중요한 이유](/security/)
