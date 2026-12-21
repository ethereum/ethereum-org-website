---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá ni uboreshaji wa Ethereum uliopangwa baada ya Glamsterdam. Chunguza mabadiliko yaliyopangwa kwa mikoba, wathibitishaji na mtandao, na ufuatilie maendeleo ya uboreshaji."
lang: sw
template: upgrade
---

Hegotá ni uboreshaji wa mtandao wa [Ethereum](/) unaotarajiwa kufuata [Glamsterdam](/roadmap/glamsterdam/). Jina lake linachanganya "Bogotá" (uboreshaji wa tabaka la utekelezaji, uliopewa jina la eneo la awali la Devcon) na "Heze" (uboreshaji wa tabaka la mwafaka, uliopewa jina la nyota).

Hegotá inalenga kufanya iwezekane kwa akaunti kuhamia kwenye uthibitishaji unaokinza kwanta na kuandaa wathibitishaji kwa mabadiliko ya baadaye kwenye sahihi zao. Miamala ya fremu ndicho kipengele kikuu kilichopangwa kwa uboreshaji huu. Mtandao wa kwanza wa pamoja wa wasanidi wa tabaka la utekelezaji na tabaka la mwafaka (hegota-devnet-0) [ulizinduliwa mnamo Desemba 14, 2026](https://forkcast.org/calls/acdt/107/). Majaribio yanaendelea, na baadhi ya sehemu za vipimo na upeo bado zinakubaliwa.

Hegotá haina tarehe iliyothibitishwa ya uanzishaji wa Mtandao Mkuu. Katika [sasisho lake la Desemba 8, 2026](https://blog.ethereum.org/2026/12/08/pqai-2), Taasisi ya Ethereum ilipendekeza kutolewa katika robo ya kwanza ya 2027 ili kuleta ulinzi wa baada ya kwanta kwenye tabaka la utekelezaji. [Ramani ya njia](/roadmap/) inaonyesha makadirio ya sasa ya kazi kutoka [Forkcast](https://forkcast.org/upgrade/hegota/), ambayo yanaweza kutofautiana na lengo hilo. Kubadilisha kwenda kwenye sahihi za mwafaka za baada ya kwanta kunaundwa kando.

## Miamala ya fremu {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Miamala ya fremu (EIP-8141) inaleta aina ya muamala inayotenganisha hatua za kuangalia uidhinishaji, kuidhinisha malipo ya gesi na kutekeleza vitendo vilivyoombwa.

Akaunti nyingi za Ethereum leo zinategemea sahihi kutoka kwa ufunguo wa siri mmoja ili kuwasilisha miamala. [Udhanifu wa akaunti](/roadmap/account-abstraction/) tayari unaruhusu watumiaji kutumia sheria zinazobadilika zaidi za mkoba kupitia mikataba mahiri na zana zingine. Miamala ya fremu inajenga juu ya kazi hiyo kwa kuruhusu akaunti kufafanua jinsi miamala inavyoidhinishwa na jinsi ada zinavyolipwa ndani ya itifaki.

Hii inawapa wasanidi wa mikoba unyumbufu zaidi wa kusaidia vipengele kama vile mzunguko wa ufunguo, uidhinishaji mwingi, ukusanyaji wa mafungu wa vitendo na kulipa ada za muamala kwa niaba ya watumiaji. Pia inatoa njia kwa akaunti kutumia mifumo ya sahihi iliyoundwa kukinza mashambulizi ya kwanta.

Mikoba na miamala iliyopo haitakuwa inayokinza kwanta kiotomatiki wakati Hegotá inapoanzishwa. Mikoba itahitaji kusaidia aina mpya ya muamala na mbinu za uhamiaji, na programu zinazotegemea sahihi asili ya akaunti zinaweza kuhitaji mabadiliko. Kwa mpito mpana wa mtandao, tazama [mpango wa baada ya kwanta wa Ethereum](https://pq.ethereum.org/plan/).

## Mabadiliko mengine yaliyopangwa {#other-scheduled-changes}

- **Usajili wa ufunguo wa baada ya kwanta (EIP-8483)**: Inaruhusu [wathibitishaji](/glossary/#validator) walio na vitambulisho vya uondoaji vya tabaka la utekelezaji na wajenga kizuizi kusajili nyenzo kwa ajili ya uthibitishaji wa baada ya kwanta kabla ya uboreshaji wa mwafaka wa siku zijazo. Kusajili ufunguo hakubadilishi jinsi wathibitishaji au wajenzi wanavyoweka sahihi kwa sasa.
- **Hakuna wathibitishaji wapya wa 0x00 (EIP-8365)**: Inazuia wathibitishaji wapya kuundwa kwa kutumia [vitambulisho vya uondoaji](/staking/withdrawals/) asili vya `0x00`. Chini ya vipimo vya sasa, ETH iliyowekwa ili kuunda mthibitishaji kama huyo isingeweza kurejeshwa. Wathibitishaji waliopo wa `0x00` wanaweza kuendelea kuthibitisha, kupokea nyongeza na kusasisha vitambulisho vyao.
- **Usafishaji wa Mnyororo wa Beacon (EIP-8015)**: Inaondoa amana za zamani na nyanja za `eth1data` kutoka kwenye Mnyororo wa Beacon ambazo hazihitajiki tena tangu amana zihamie kwenye itifaki katika [Pectra](/roadmap/pectra/).
- **Kustaafisha ufunguo asili wa akaunti ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Inaruhusu akaunti inayotumia msimbo wa mkoba uliokaimishwa kuzima kabisa uwezo wa ufunguo wake asili wa kutuma miamala, huku ikiendelea kuwa na uwezo wa kusasisha ukaimishaji huo.
- **Kuzuia urejeshaji wa sahihi za zamani ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Inabadilisha jinsi utendakazi wa kurejesha sahihi wa itifaki (`ecrecover`) unavyoshughulikia akaunti zilizohamishwa, ili funguo zao za zamani zisiweze kuendelea kuidhinisha vitendo katika programu isipokuwa msimbo wa akaunti ukubali sahihi hiyo. Baadhi ya programu zinazotegemea utendakazi huu zinaweza kuhitaji mabadiliko.
- **Kuhifadhi agizo la EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Inahifadhi msimbo wa agizo kwa ajili ya viendelezi vinavyotumiwa na mitandao ya EVM nje ya Mtandao Mkuu wa Ethereum. Haiongezi tabia mpya kwenye Mtandao Mkuu.

[Jinsi sahihi za mthibitishaji zinavyolinda mtandao](/roadmap/security/quantum-resistance/#protecting-the-network)

## Nini kingine kipo kwenye Hegotá {#scope}

Katika [simu ya All Core Devs Execution mnamo Desemba 17, 2026](https://forkcast.org/calls/acde/251/), wasanidi wakuu walipanga EIP-7851, EIP-8151 na EIP-8163 na kukataa wagombea wengine wengi, ikiwa ni pamoja na pendekezo la kiwango cha kufagia cha mthibitishaji (EIP-8148) na mabadiliko mawili ya EVM kutoka kwenye ukaguzi wa usalama wa Glamsterdam (EIP-8455 na EIP-8456). Wahakiki wa ziada wa sahihi bado wanajadiliwa na hawajajumuishwa kwa chaguo-msingi.

Mtandao wa kwanza wa wasanidi wa Hegotá unajaribu miamala ya fremu, usajili wa ufunguo wa baada ya kwanta, usafishaji wa Mnyororo wa Beacon, mabadiliko ya mthibitishaji wa `0x00`, EIP-7851 na EIP-8151.

Fuatilia [Hegotá kwenye Forkcast](https://forkcast.org/upgrade/hegota/) kwa hali ya hivi punde ya ujumuishaji na hatua muhimu za majaribio. Vipengele vilivyopangwa ni mpango wa sasa; bado vinaweza kubadilika wakati wa majaribio kabla ya uanzishaji.

## FOCIL {#focil}

Orodha za ujumuishaji zinazotekelezwa na chaguo la mchepuo (FOCIL, EIP-7805) zilipendekezwa hapo awali kama kipengele kikuu cha tabaka la mwafaka la Hegotá ili kuboresha [ukinzani wa udhibiti](/roadmap/security/#censorship-resistance). Wasanidi wakuu [walikataa FOCIL kwa Hegotá mnamo Desemba 10, 2026](https://forkcast.org/calls/acdc/193/) baada ya watetezi wake kuondoa uungaji mkono wa kuijumuisha katika uboreshaji huu.

## Kusoma zaidi {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — hali ya moja kwa moja ya mapendekezo na hatua muhimu za majaribio
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — upeo wa kiufundi wa uboreshaji
- [Vipimo vya kiufundi vya EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — miamala ya fremu
- [Vipimo vya kiufundi vya EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — usajili wa nyenzo za baada ya kwanta
- [Mpito wa baada ya kwanta wa Ethereum](https://pq.ethereum.org/transition/) — kazi iliyopangwa katika uboreshaji wa siku zijazo
- [Ramani ya njia ya Ethereum](/roadmap/)
