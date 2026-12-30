---
title: "Hegotá: kutoka uboreshaji mmoja hadi kadhaa"
metaTitle: "Hegotá: mpango uliorekebishwa wa Heze, Izar na Bogotá"
description: "Hegotá ulikuwa mpango asili wa uboreshaji mmoja wa Ethereum unaochanganya Heze na Bogotá. Tazama kwa nini wasanidi wakuu walitenganisha kazi, na kile ambacho Heze, Izar na Bogotá kila moja imepangwa kuleta."
lang: sw
template: upgrade
---

Hegotá awali ilipangwa kama uboreshaji mmoja wa mtandao wa [Ethereum](/) unaochanganya Heze na Bogotá. Mnamo Desemba 29, 2026, wasanidi wakuu [walikubaliana kutenganisha usajili wa ufunguo wa mthibitishaji na miamala ya fremu](https://forkcast.org/calls/acde/252/), ili wathibitishaji waweze kufanya mpito kwanza. Mpango uliorekebishwa unajumuisha Heze na mwandani wa tabaka la utekelezaji, ikifuatiwa na Izar na baadaye Bogotá.

Jina "Hegotá" lilichanganya "Heze" (uboreshaji wa tabaka la mwafaka, uliopewa jina la nyota) na "Bogotá" (uboreshaji wa tabaka la utekelezaji, uliopewa jina la eneo la awali la Devcon). Sasa linaelezea mpango asili, sio uanzishaji wa mtandao ujao. Maboresho haya yote yangekuja baada ya [Glamsterdam](/roadmap/glamsterdam/), ambayo imepangwa kwa ajili ya Mtandao Mkuu mnamo Januari 26, 2027.

## Mpango uliorekebishwa {#stages}

1. **Heze, pamoja na mwandani wa tabaka la utekelezaji**: inaruhusu wathibitishaji na wajenga kizuizi [kusajili funguo za baada ya kwanta](#heze). Mchepuo mwandani bado hauna jina. Hakuna tarehe ya Mtandao Mkuu iliyowekwa: [Forkcast](https://forkcast.org/upgrade/heze/) inakadiria robo ya kwanza ya 2027 kama makadirio ya kazi, sio uamuzi.
2. **Izar**: [inahamisha wathibitishaji kwenye sahihi za baada ya kwanta](/roadmap/security/quantum-resistance/#timeline) kwa muundo wa muda unaoitwa PQ Orbit. Inawezekana ikabadilisha tu tabaka la mwafaka. Hakuna tarehe ya Mtandao Mkuu iliyowekwa: [Forkcast](https://forkcast.org/upgrade/izar/) pia inakadiria robo ya kwanza ya 2027, baada ya Heze, kama makadirio ya kazi.
3. **Bogotá**: inaleta [miamala ya fremu](#frame-transactions) na mabadiliko yanayohusiana ya akaunti kwenye tabaka la utekelezaji. Katika simu ya Desemba 29, wasanidi wakuu waliweka lengo la kazi la mwishoni mwa robo ya kwanza au mwanzoni mwa robo ya pili ya 2027. Hiyo sio tarehe iliyothibitishwa. Uboreshaji unaolingana wa tabaka la mwafaka unatarajiwa, lakini jina na yaliyomo yake hayajakubaliwa.

## Mabadiliko yaliyopangwa kwa Heze na mwandani wake {#heze}

Usajili wa ufunguo wa baada ya kwanta (EIP-8483) unahitaji mabadiliko kwenye matabaka yote mawili, na ndiyo EIP pekee iliyopangwa kwa mwandani wa tabaka la utekelezaji. Mabadiliko mengine yako kwenye tabaka la mwafaka.

- **Usajili wa ufunguo wa baada ya kwanta ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Inawapa [wathibitishaji](/glossary/#validator) na wajenga kizuizi njia ya kusajili funguo za baada ya kwanta kabla hazijahitajika. Haya ni maandalizi, sio mabadiliko yenyewe: kusajili ufunguo hakubadilishi jinsi mtu yeyote anavyoweka sahihi leo.
- **Hakuna wathibitishaji wapya wa 0x00 ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Inazuia amana kuunda wathibitishaji wapya kwa kutumia [vitambulisho vya uondoaji](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) asili vya `0x00`. Sheria inatumika wakati amana inachakatwa, kwa hivyo inajumuisha pia amana ambazo bado zinasubiri wakati uboreshaji unapoanzishwa. Chini ya vipimo vya sasa, ETH katika amana iliyokataliwa haiwezi kurejeshwa. Wathibitishaji waliopo wa `0x00` hawaathiriwi: wanaweza kuendelea kuthibitisha, kupokea nyongeza na kubadilisha kwenda kwenye vitambulisho vya uondoaji vya utekelezaji.
- **Usafishaji wa Mnyororo wa Beacon ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Inaondoa amana za zamani na nyanja za `eth1data` kutoka kwenye Mnyororo wa Beacon ambazo hazihitajiki tena tangu amana zihamie kwenye itifaki katika [Pectra](/roadmap/pectra/).

### Nani anasajili ufunguo {#registration}

Majukumu mawili yanahusika, na yanaweza kuwa ya watu tofauti:

- **Mwendeshaji** anaendesha mthibitishaji, na kuandaa ufunguo mpya wa baada ya kwanta.
- **Mdhibiti wa anwani ya utoaji** anaidhinisha usajili. Lazima utumwe kutoka kwenye anwani iliyo katika vitambulisho vya uondoaji vya mthibitishaji.

Wathibitishaji walio na vitambulisho vya uondoaji vya `0x01` au `0x02` wanaweza kusajili. Wathibitishaji ambao bado wana vitambulisho vya `0x00` lazima wabadilishe kwenda kwenye vitambulisho vya uondoaji vya utekelezaji kwanza.

Kile kinachotokea kwa wathibitishaji ambao hawasajili kinaamuliwa na Izar, sio Heze. [Rasimu ya sasa ya Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) ingemweka mthibitishaji akiwa hai tu ikiwa ana usajili uliokamilishwa au ujumuishaji halali kwenye mthibitishaji mwingine. Wengine wangetolewa. Mthibitishaji aliyetolewa aliye na vitambulisho vya `0x00` hana anwani ya utoaji, kwa hivyo fedha zake zingebaki zimefungwa. Makataa ya usajili na sheria za usajili uliochelewa bado ziko wazi.

Usajili bado haujaanza. [Angalia ilani kwa wathibitishaji](/staking/#validator-notice).

## Miamala ya fremu, iliyopangwa kwa Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Miamala ya fremu (EIP-8141) inaleta aina ya muamala inayotenganisha hatua za kuangalia uidhinishaji, kuidhinisha malipo ya gesi na kutekeleza vitendo vilivyoombwa.

Akaunti nyingi za Ethereum leo zinategemea sahihi kutoka kwa ufunguo wa siri mmoja ili kuwasilisha miamala. [Udhanifu wa akaunti](/roadmap/account-abstraction/) tayari unaruhusu watumiaji kutumia sheria zinazobadilika zaidi za mkoba kupitia mikataba mahiri na zana zingine. Miamala ya fremu inajenga juu ya kazi hiyo kwa kuruhusu akaunti kufafanua jinsi miamala inavyoidhinishwa na jinsi ada zinavyolipwa ndani ya itifaki.

Hii inawapa wasanidi wa mikoba unyumbufu zaidi wa kusaidia vipengele kama vile mzunguko wa ufunguo, uidhinishaji mwingi, ukusanyaji wa mafungu wa vitendo na kulipa ada za muamala kwa niaba ya watumiaji. Pia inatoa njia kwa akaunti kutumia mifumo ya sahihi iliyoundwa kukinza mashambulizi ya kwanta.

Mikoba na miamala iliyopo haitakuwa inayokinza kwanta kiotomatiki wakati Bogotá inapoanzishwa. Akaunti zinapaswa kuchagua kuingia, mikoba itahitaji kusaidia aina mpya ya muamala na mbinu za uhamiaji, na programu zinazotegemea sahihi asili ya akaunti zinaweza kuhitaji mabadiliko. Kwa mpito mpana wa mtandao, tazama [mpango wa baada ya kwanta wa Ethereum](https://pq.ethereum.org/plan/).

## Mabadiliko mengine yaliyopangwa kwa Bogotá {#other-scheduled-changes}

Kupitisha aina mpya ya sahihi na kustaafisha ufunguo wa zamani ni hatua tofauti. Ufunguo asili wa akaunti unaweza kutumika katika miamala na katika mikataba inayokagua sahihi, na kila njia ina pendekezo lake.

- **Kustaafisha ufunguo asili wa akaunti ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Inaruhusu akaunti inayotumia msimbo wa mkoba uliokaimishwa kuzima kabisa uwezo wa ufunguo wake asili wa kutuma miamala, huku ikiendelea kuwa na uwezo wa kusasisha ukaimishaji huo.
- **Kuzuia urejeshaji wa sahihi za zamani ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Inabadilisha jinsi utendakazi wa kurejesha sahihi wa itifaki (`ecrecover`) unavyoshughulikia akaunti zilizohamishwa, ili funguo zao za zamani zisiweze kuendelea kuidhinisha vitendo katika programu zinazoutegemea. Mikataba iliyo na msimbo wao wenyewe wa kuhakiki sahihi haijajumuishwa na inahitaji uangalizi tofauti.
- **Kuhifadhi agizo la EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Inahifadhi msimbo wa agizo kwa ajili ya viendelezi vinavyotumiwa na mitandao ya EVM nje ya Mtandao Mkuu wa Ethereum. Haiongezi tabia mpya kwenye Mtandao Mkuu.

Pendekezo zaidi, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), lingeruhusu akaunti iliyohamishwa kuidhinisha sahihi moja kwa mikataba inayokubali tu `ecrecover`. Inajaribiwa kwenye mtandao wa wasanidi, lakini haijathibitishwa kwa uboreshaji.

### Nini kinatokea kwa SELFDESTRUCT {#selfdestruct}

Mabadiliko haya hayaondoi `SELFDESTRUCT`. Wasanidi wakuu [waliacha mpango wa kuizima](https://forkcast.org/calls/acde/252/) (EIP-4758) kutoka kwenye uboreshaji huu. Badala yake, [rasimu ya EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) inaongeza sheria moja finyu zaidi, ambayo haijaanza kutumika: ikiwa akaunti inayotuma muamala wa fremu inaita `SELFDESTRUCT`, ingehifadhi nonsi, msimbo na hifadhi yake, huku salio lake bado lingeenda kwa mnufaika. Kila akaunti nyingine ingefanya kazi kama inavyofanya leo.

## Maamuzi ya upeo na majaribio {#scope}

Vyanzo vya zamani bado vinaelezea Hegotá kama uboreshaji mmoja, ikiwa ni pamoja na [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), ambayo ilitangulia uamuzi wa Desemba 29. Pale zinapotofautiana na [mpango uliorekebishwa](#stages), simu ya wasanidi wakuu ni ya hivi karibuni zaidi. Forkcast sasa inafuatilia [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) na [Bogotá](https://forkcast.org/upgrade/bogota/) kama maboresho tofauti.

Katika [simu ya All Core Devs Execution mnamo Desemba 17, 2026](https://forkcast.org/calls/acde/251/), wasanidi wakuu walipanga EIP-7851, EIP-8151 na EIP-8163 na kukataa wagombea wengine wengi, ikiwa ni pamoja na pendekezo la kiwango cha kufagia cha mthibitishaji (EIP-8148) na mabadiliko mawili ya EVM kutoka kwenye ukaguzi wa usalama wa Glamsterdam (EIP-8455 na EIP-8456). Wahakiki wa ziada wa sahihi bado wanajadiliwa na hawajajumuishwa kwa chaguo-msingi. Wasanidi wakuu wamependekeza kusitisha mabadiliko kwenye vipimo vya Bogotá karibu na warsha ya Januari 16–18, 2027.

Mtandao wa kwanza wa pamoja wa wasanidi wa tabaka la utekelezaji na tabaka la mwafaka (hegota-devnet-0) [ulizinduliwa mnamo Desemba 14, 2026](https://forkcast.org/calls/acdt/107/). Unajaribu miamala ya fremu, usajili wa ufunguo wa baada ya kwanta, usafishaji wa Mnyororo wa Beacon, mabadiliko ya mthibitishaji wa `0x00`, EIP-7851 na EIP-8151. Wa pili, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), ulizinduliwa mnamo Desemba 29, 2026. Yote miwili ilipewa jina kabla ya mpango kubadilika.

Vipengele vilivyopangwa ni mpango wa sasa. Bado vinaweza kubadilika wakati wa majaribio kabla ya uanzishaji.

## FOCIL {#focil}

Orodha za ujumuishaji zinazotekelezwa na chaguo la mchepuo (FOCIL, EIP-7805) zilipendekezwa hapo awali kama kipengele kikuu cha tabaka la mwafaka la Hegotá ili kuboresha [ukinzani wa udhibiti](/roadmap/security/#censorship-resistance). Wasanidi wakuu [walikataa FOCIL kwa Hegotá mnamo Desemba 10, 2026](https://forkcast.org/calls/acdc/193/) baada ya watetezi wake kuondoa uungaji mkono wa kuijumuisha katika uboreshaji huu.

## Kusoma zaidi {#further-reading}

- [Simu ya All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — uamuzi wa Desemba 29, 2026 wa kutenganisha maboresho
- [Vipimo vya kiufundi vya EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — usajili wa nyenzo za baada ya kwanta
- [Vipimo vya kiufundi vya EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, muundo wa rasimu wa Izar
- [Vipimo vya kiufundi vya EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — miamala ya fremu
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) na [Bogotá](https://forkcast.org/upgrade/bogota/) — mapendekezo na hatua muhimu za majaribio kwa kila uboreshaji
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — upeo wa uboreshaji asili uliounganishwa
- [Mpito wa baada ya kwanta wa Ethereum](https://pq.ethereum.org/transition/) — kazi iliyopangwa katika uboreshaji wa siku zijazo
- [Ramani ya njia ya Ethereum](/roadmap/)
