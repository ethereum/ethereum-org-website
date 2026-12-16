---
title: "탈중앙화 사용자 인터페이스를 위한 IPFS"
description: "이 튜토리얼에서는 IPFS를 사용하여 탈중앙화 애플리케이션 (dapp)의 사용자 인터페이스를 저장하는 방법을 설명합니다. 애플리케이션의 데이터와 비즈니스 로직이 탈중앙화되어 있더라도, 검열 저항적인 사용자 인터페이스가 없다면 사용자는 애플리케이션에 대한 접근 권한을 잃을 수 있습니다."
author: "오리 포메란츠"
tags:
  - IPFS
  - dapps
  - 프론트엔드
skill: beginner
breadcrumb: "dapp UI를 위한 IPFS"
lang: ko
published: 2024-06-29
---

놀라운 새 dapp을 작성했습니다. 이를 위한 [사용자 인터페이스](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/)도 작성했습니다. 하지만 이제 누군가 클라우드의 단일 서버에 불과한 사용자 인터페이스를 다운시켜 검열을 시도할까 봐 걱정됩니다. 이 튜토리얼에서는 사용자 인터페이스를 <strong>[IPFS(InterPlanetary File System)](https://docs.ipfs.tech/)</strong>에 올려 검열을 피하는 방법을 배웁니다. 이를 통해 관심 있는 누구나 향후 접근을 위해 서버에 고정(pin)할 수 있습니다.

모든 작업을 수행하기 위해 타사 호스팅 서비스를 사용할 수도 있습니다. 이 튜토리얼은 작업량이 더 많더라도 자신이 무엇을 하고 있는지 이해할 수 있을 만큼 직접 해보고 싶은 사람들을 위한 것입니다.

## 로컬에서 시작하기 {#getting-started-locally}

여러 [타사 IPFS 제공업체](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service)가 있지만, 테스트를 위해 로컬에서 IPFS를 실행하여 시작하는 것이 가장 좋습니다.

1. [IPFS 사용자 인터페이스](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions)를 설치합니다.

2. 웹사이트가 있는 디렉터리를 생성합니다. [Vite](https://vite.dev/)를 사용하는 경우, 상대적인 에셋 경로로 사이트를 빌드하세요. 게이트웨이는 `/ipfs/<CID>/` 아래에서 사이트를 제공하므로, 기본 절대 경로(`/assets/...`)는 로드되지 않습니다. Vite 프로젝트에서 다음 명령을 실행하세요:

   ```sh
   pnpm vite build --base=./
   ```

   출력 결과는 `dist` 디렉터리에 있습니다. 또는 `vite.config.ts`에서 `base: './'`를 설정할 수도 있습니다.

3. IPFS Desktop에서 <strong>Import > Folder</strong>를 클릭하고 이전 단계에서 생성한 디렉터리를 선택합니다.

4. 방금 업로드한 폴더를 선택하고 <strong>Rename</strong>을 클릭합니다. 더 의미 있는 이름을 지정합니다.

5. 폴더를 다시 선택하고 <strong>Share link</strong>를 클릭합니다. URL을 클립보드에 복사합니다. 링크는 `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`와 유사할 것입니다. `ipfs.io`와 같은 퍼블릭 게이트웨이는 속도 제한이 있고 일부 콘텐츠를 차단할 수 있으므로, 테스트 시에는 로컬 게이트웨이를 사용하세요.

6. <strong>Status</strong>를 클릭합니다. **Advanced** 탭을 확장하여 게이트웨이 주소를 확인합니다. 예를 들어, 제 시스템의 주소는 `http://127.0.0.1:8080`입니다.

7. 링크 단계의 경로와 게이트웨이 주소를 결합하여 주소를 찾습니다. 예를 들어, 위 예시의 URL은 `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`입니다. 브라우저에서 해당 URL을 열어 사이트를 확인합니다.

## 업로드하기 {#uploading}

이제 IPFS를 사용하여 로컬에서 파일을 제공할 수 있지만, 이것만으로는 그다지 흥미롭지 않습니다. 다음 단계는 오프라인 상태일 때도 전 세계에서 파일에 접근할 수 있도록 만드는 것입니다.

잘 알려진 [피닝 서비스(pinning services)](https://docs.ipfs.tech/concepts/persistence/#pinning-services)가 여러 개 있습니다. 그중 하나를 선택하세요. 어떤 서비스를 사용하든 계정을 생성하고 IPFS Desktop에 있는 <strong>콘텐츠 식별자(CID)</strong>를 제공해야 합니다.

개인적으로는 [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides)가 가장 사용하기 쉬웠습니다. 사용 방법은 다음과 같습니다:

1. [대시보드](https://dashboard.4everland.org/overview)로 이동하여 지갑으로 로그인합니다.

2. 왼쪽 사이드바에서 <strong>Storage > 4EVER Pin</strong>을 클릭합니다.

3. <strong>Upload > Selected CID</strong>를 클릭합니다. 콘텐츠의 이름을 지정하고 IPFS Desktop에서 CID를 제공합니다. CID는 `Qm`로 시작하는 버전 0 CID(예: `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`)이거나, 일반적으로 `bafy`로 시작하는 [버전 1 CID](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1)(예: `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`)입니다.

4. 초기 상태는 <strong>Queued</strong>입니다. <strong>Pinned</strong>로 변경될 때까지 새로고침합니다.

5. CID를 클릭하여 링크를 가져옵니다. 제 애플리케이션은 [여기](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/)에서 확인할 수 있습니다.

6. 무료 계정은 저장 공간과 피닝 기간이 제한되어 있습니다. 현재 조건은 [4EVERLAND 요금제](https://docs.4everland.org/get-started/billing-and-pricing)를 확인하세요.

## IPFS에서 사용하기 {#using-from-ipfs}

이 시점에서 여러분은 IPFS 콘텐츠를 제공하는 중앙화된 게이트웨이에 대한 링크를 갖게 됩니다. 요약하자면, 사용자 인터페이스가 조금 더 안전해졌을 수는 있지만 여전히 검열 저항적인 것은 아닙니다. 진정한 검열 저항성을 확보하려면 사용자가 [브라우저에서 직접](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites) IPFS를 사용해야 합니다.

이를 설치하고(데스크톱 IPFS가 작동하는 상태에서) 임의의 게이트웨이(예: `http://127.0.0.1:8080/ipfs/<CID>`)에서 `/ipfs/<CID>`로 이동하면, 탈중앙화된 방식으로 제공되는 해당 콘텐츠를 얻을 수 있습니다.

## 단점 {#drawbacks}

IPFS 파일은 안정적으로 삭제할 수 없으므로, 사용자 인터페이스를 수정하는 동안에는 중앙화된 상태로 두거나 IPFS 위에서 가변성을 제공하는 시스템인 [IPNS(InterPlanetary Name System)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs)를 사용하는 것이 가장 좋습니다. 물론 가변적인 것은 무엇이든 검열될 수 있으며, IPNS의 경우 해당 개인 키를 가진 사람에게 압력을 가함으로써 검열이 이루어질 수 있습니다.

또한 일부 패키지는 IPFS와 호환성 문제가 있으므로, 웹사이트가 매우 복잡하다면 좋은 해결책이 아닐 수 있습니다. 그리고 당연하게도, 서버 연동에 의존하는 모든 것은 클라이언트 측을 IPFS에 두는 것만으로는 탈중앙화될 수 없습니다.

## ENS를 통한 검색 가능성 {#discoverability}

ENS 이름(예: vitalik.eth)의 [콘텐츠 해시](https://docs.ens.domains/ensip/7)를 IPFS CID로 설정할 수 있습니다. 그러면 사용자는 [eth.limo](https://eth.limo/)와 같이 ENS를 인식하는 게이트웨이(예: `https://vitalik.eth.limo`)를 통하거나, ENS 이름을 확인하는 브라우저에서 직접 사이트에 접속할 수 있습니다. 콘텐츠 해시를 업데이트하는 것은 온체인 트랜잭션이므로, 사용자 인터페이스의 새로운 버전마다 트랜잭션이 필요하다는 점을 기억하세요.

## 결론 {#conclusion}

이더리움이 탈중앙화 애플리케이션 (dapp)의 데이터베이스와 비즈니스 로직 측면을 탈중앙화할 수 있게 해주는 것처럼, IPFS는 사용자 인터페이스를 탈중앙화할 수 있게 해줍니다. 이를 통해 dapp에 대한 또 다른 공격 벡터를 차단할 수 있습니다.

[제 작업물은 여기에서 더 확인하실 수 있습니다](https://cryptodocguy.pro/).
