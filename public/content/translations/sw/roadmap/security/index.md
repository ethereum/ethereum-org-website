---
title: Ethereum salama zaidi
description: Ramani ya njia ya Ethereum inaimarisha uzalishaji wa kitalu na upinzani wa udhibiti leo huku ikiandaa itifaki kwa kompyuta za kwanta, maendeleo katika AI na miongo ya utendakazi wa kutegemewa.
lang: sw
image: /images/roadmap/roadmap-security.png
alt: "Ramani ya njia ya Ethereum"
template: roadmap
summaryPoints:
  - Maboresho ya uimarishaji ya muda mfupi kama vile utengano wa mpendekezaji na mjengaji (PBS) uliowekwa rasmi na orodha za ujumuishaji yanatengenezwa kikamilifu
  - Watafiti wanatayarisha kriptografia na programu ya Ethereum kwa ajili ya kompyuta za kwanta na maendeleo katika AI
  - Urahisishaji wa itifaki huondoa utata na kupunguza eneo la ushambuliaji la Ethereum
---

Ethereum tayari ni jukwaa salama sana, lililogatuliwa la [mkataba mahiri](/glossary/#smart-contract). Ramani ya njia inalenga kuiweka hivyo kwa miongo kadhaa kwa **kuimarisha mtandao leo huku ikijiandaa kwa vitisho ambavyo vinaweza kuonekana miaka kadhaa kuanzia sasa**. Maboresho ya muda mfupi yanafuatiliwa kwenye [forkcast.org](https://forkcast.org), na rasimu ya ramani ya njia ya muda mrefu imechapishwa kwenye [strawmap.org](https://strawmap.org).

<ExpandableCard title="Je, Ethereum ni salama leo?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Ndiyo. Ethereum imefanya kazi mfululizo tangu 2015 bila kukatika. Maboresho kwenye ukurasa huu yanafanya mtandao ambao tayari ni salama kuwa mgumu zaidi kushambulia, kudhibiti, au kuvuruga.

</ExpandableCard>

## Ujenzi wa kitalu bila hitaji la uaminifu {#trustless-block-building}

Vitalu vingi vya Ethereum leo vinakusanywa kupitia mgawanyo wa kazi: wajenga kizuizi maalum huunda kitalu cha thamani zaidi wawezavyo, na [mthibitishaji](/glossary/#validator) ambaye ni zamu yake hupendekeza ofa bora zaidi. Hii inazuia ujenzi wa kitalu wa kitaalamu kulimbikiza [dhamana](/glossary/#staking) miongoni mwa waendeshaji wakubwa zaidi, lakini tangu 2022 imetegemea programu iliyo nje ya itifaki ambayo mtandao hauwezi kuthibitisha.

**Utengano wa mpendekezaji na mjengaji uliowekwa rasmi (ePBS, au EIP-7732)** unahamisha mgawanyiko huu kwenye itifaki, na kuondoa hitaji la kuamini wapitishaji (relays), ambao ni watu wa kati wa tatu wanaopitisha vitalu kati ya wajengaji na wathibitishaji kwa sasa. ePBS ni sehemu ya uboreshaji wa [Glamsterdam](/roadmap/glamsterdam/), ambao umekuwa ukitumika kwenye mtandao wa majaribio wa Sepolia tangu Oktoba 6, 2026 na kwenye [mtandao wa majaribio wa Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) tangu Desemba 15, 2026. [Uanzishaji wa Mtandao Mkuu umepangwa kufanyika Januari 26, 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Zaidi kuhusu utengano wa mpendekezaji na mjengaji</ButtonLink>

## Upinzani wa udhibiti {#censorship-resistance}

Mtandao unaopinga udhibiti unamaanisha hakuna mtu anayeweza kuzuia muamala halali kufikia mnyororo. **Orodha za ujumuishaji zinazolazimishwa na chaguo la mchepuo (FOCIL, au EIP-7805)** huwapa wathibitishaji wengi sauti katika kile ambacho kitalu lazima kijumuishe: wanachapisha orodha za miamala inayosubiri ambayo mjenga kizuizi anahitajika kujumuisha. Hakuna mhusika mmoja anayeweza kuacha muamala wako kimyakimya.

FOCIL ilipendekezwa kwa ajili ya [Hegotá](/roadmap/hegota/#focil), uboreshaji wa pamoja uliopangwa hapo awali baada ya Glamsterdam, lakini wasanidi wakuu [waliikataa kwa Hegotá mnamo Desemba 10, 2026](https://forkcast.org/calls/acdc/193/). Utafiti kuhusu mempool zilizosimbwa kwa siri, ambazo zingeficha yaliyomo kwenye miamala inayosubiri hadi ijumuishe kwa usalama kwenye kitalu, unaendelea.

## Ukamilifu wa haraka zaidi {#faster-finality}

Kwa watumiaji, [ukamilifu](/glossary/#finality) ni wakati ambapo muamala unakuwa wa kudumu, ambapo kuubadilisha kungemhitaji mshambuliaji kudhibiti kiasi kikubwa cha ETH iliyowekwa dhamana. Leo ukamilifu unachukua takriban dakika 15, na **watafiti wanataka kupunguza muda huo kwa kiasi kikubwa**. Utafiti umeangazia miundo kadhaa, ikiwa ni pamoja na ukamilifu wa sloti moja, ukamilifu wa sloti tatu na Minimmit, itifaki ambayo kitalu kinaweza kukamilishwa baada ya mzunguko mmoja wa kupiga kura. Mnamo Septemba 2026, kikundi cha Itifaki cha EF kilitaja ["mwafaka uliotenganishwa"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), ambao unatenganisha ukamilifu na uzalishaji wa kitalu, kama mwelekeo wake wa muundo kwa ukamilifu wa haraka zaidi. Usalama wa baada ya kwanta umechukua kipaumbele tangu wakati huo: mnamo Desemba 2026, wasanidi wakuu [waliondoa uwezekano wa mwafaka uliotenganishwa kwa muda mfupi](https://forkcast.org/calls/acdc/193/) na [kuchagua mabadiliko ya muda ya baada ya kwanta kuhusu jinsi wathibitishaji wanavyopiga kura](https://forkcast.org/calls/acdc/194/) kama kipengele kikuu cha uboreshaji ujao wa Izar. Ukamilifu ndani ya sekunde unasalia kuwa lengo la muda mrefu kwenye [strawmap](https://strawmap.org/), na hakuna uboreshaji wa kuharakisha ukamilifu uliopangwa.

Kama tahadhari dhidi ya sahihi za wathibitishaji zilizoghushiwa, adhabu za kiotomatiki (ukataji) kwa wathibitishaji wanaosaini kura zinazokinzana zimepangwa kusitishwa kwenye Mtandao Mkuu kuanzia Januari 7, 2027 hadi [uboreshaji wa Izar](/roadmap/security/quantum-resistance/#timeline) utakapohamisha wathibitishaji kwenye sahihi salama dhidi ya kwanta ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). Kiasi cha ETH iliyowekwa dhamana kinachohitajika ili kukamilisha vitalu vinavyokinzana hakibadiliki. Wathibitishaji bado wanaweza kupoteza dhamana kwa kupendekeza vitalu viwili tofauti kwa sloti moja, na jamii bado inaweza kumwadhibu mshambuliaji kupitia uboreshaji ulioratibiwa ikiwa itakubaliana kufanya hivyo. [Wathibitishaji wanahitaji kusasisha wateja wao](/staking/#validator-notice) kabla ya Januari 7, 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Zaidi kuhusu utafiti wa ukamilifu wa haraka zaidi</ButtonLink>

## Wathibitishaji wastahimilivu {#resilient-validators}

Mthibitishaji kwa kawaida ni mashine moja inayoshikilia ufunguo mmoja wa kusaini. **Teknolojia ya kithibitishaji kilichosambazwa (DVT)** inachukua nafasi ya mashine hiyo moja na kamati ya mashine zinazoshiriki ufunguo na kusaini pamoja, kwa hivyo kompyuta moja ikishindwa kufanya kazi au ufunguo mmoja ukiibiwa haimwangushi mthibitishaji. DVT inatumika kikamilifu na inatumiwa na waendeshaji wa uwekaji dhamana kwa kiwango kikubwa. Mnamo Januari 2026, Vitalik Buterin alipendekeza toleo lililorahisishwa la kiwango cha itifaki linaloitwa DVT-lite; ni pendekezo la mapema ambalo halijapangiwa mchepuo.

Mtandao pia unajilinda kupitia [anuwai ya wateja](/developers/docs/nodes-and-clients/client-diversity/): Ethereum inaendeshwa kwenye utekelezaji kadhaa wa programu zilizojengwa kwa kujitegemea, kwa hivyo hitilafu katika mteja mmoja inauacha mtandao uliosalia ukiwa salama.

Mawazo mawili ya awali ya utafiti, view-merge na [uchaguzi wa siri wa kiongozi](/roadmap/secret-leader-election/), si vipengele vinavyoendelea tena kwenye ramani ya njia.

<ButtonLink variant="outline" href="/staking/dvt/">Zaidi kuhusu teknolojia ya kithibitishaji kilichosambazwa</ButtonLink>

## Upinzani wa kwanta {#quantum-resistance}

Ethereum inatumia [kriptografia](/glossary/#cryptography) kuweka mtandao salama na kulinda fedha za watumiaji. Hatimaye, baadhi ya mbinu hizi za kriptografia zitakuwa **hatarini kwa kompyuta za kwanta**, ambazo zinaweza kutatua matatizo maalum ya hisabati kwa haraka sana kuliko mashine za kawaida.

**Hakuna kompyuta ya kwanta inayoweza kuvunja kriptografia ya Ethereum leo.** Vifaa vinavyohitajika bado havipo kwa kiwango kikubwa. Lakini utafiti wa hivi karibuni unapendekeza pengo linafungwa kwa haraka zaidi kuliko ilivyotarajiwa hapo awali. Mnamo Machi 2026, Google Quantum AI ilichapisha karatasi inayokadiria kuwa kuvunja kriptografia ya tao la duaradufu ya biti 256 (aina ambayo Ethereum inatumia kwa sahihi za akaunti) kunaweza kuhitaji takriban qubits 1,200 za kimantiki, karibu mara 20 chini ya makadirio ya awali.

Mabadiliko ya kriptografia huchukua miaka kupanga na kutekeleza kwa usalama, kwa hivyo maandalizi yanafanyika sasa, muda mrefu kabla ya vifaa kuwepo. Maeneo manne yametambuliwa kama yanayohitaji maboresho ya baada ya kwanta: sahihi za mwafaka wa mthibitishaji (BLS), mifumo ya ufungamanisho inayotumika kwa upatikanaji wa data (KZG), sahihi za akaunti (ECDSA), na mifumo ya uthibitisho wa maarifa-sifuri (ZK-proof) inayotumiwa na [mikusanyiko](/glossary/#rollups).

Taasisi ya Ethereum iliunda **timu maalum ya Usalama wa Baada ya Kwanta** mnamo Januari 2026, na kazi yake inafuatiliwa hadharani kwenye [pq.ethereum.org](https://pq.ethereum.org). Kazi inayoendelea inajumuisha saini za mthibitishaji zinazotegemea heshi (leanXMSS) zilizooanishwa na zkVM ndogo (leanVM) inayokusanya saini kubwa zaidi salama kwa kwanta kwa ufanisi, na, kufikia Desemba 2026, mitandao kadhaa ya majaribio ya baada ya kwanta.

[Miamala ya Fremu (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) [imepangiwa kwa uboreshaji uliopangwa wa Bogota](/roadmap/hegota/#frame-transactions). Ingeruhusu akaunti kuchagua jinsi ya kuthibitisha miamala kupitia [udhanifu wa akaunti](/roadmap/account-abstraction/) asilia, na kuipa mikoba njia ya kutumia saini salama dhidi ya kwanta. Hiyo ni hatua moja, si uhamiaji wa mtandao mzima.

Wathibitishaji wamepangwa kuanza kwanza. Wakiwa na Heze na mwandamani wa tabaka la utekelezaji, wanaweza kusajili funguo mpya. Katika Izar, wangehamia kwenye sahihi zinazokinza kwanta. Hakuna uboreshaji ulio na tarehe iliyothibitishwa. Mabadiliko ya hiari kwa akaunti yanafuata katika Bogota, ambayo wasanidi wakuu wanafanyia kazi kwa mwishoni mwa robo ya kwanza au mwanzoni mwa robo ya pili ya 2027. Hiyo pia si tarehe iliyothibitishwa. [Tazama ratiba kamili ya baada ya kwanta](/roadmap/security/quantum-resistance/#timeline).

Ethlabs imeweka [lengo la nusu ya kwanza ya 2027](https://pq.ethereum.org/plan/) kwa mpito mpana zaidi. Sio tarehe ya mwisho kwa watumiaji wa mkoba, na mikoba, programu na mitandao ya [tabaka la 2](/layer-2/) itatumia mbinu mpya kwa kasi yao wenyewe.

<ExpandableCard title="Je, kompyuta za kwanta zinaweza kuiba ETH yangu leo?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Hapana. Hakuna kompyuta ya kwanta leo inayoweza kuvunja kriptografia ya Ethereum. Hakuna anayejua ni lini mashine yenye uwezo itakuwepo, kwa hivyo Ethereum inajiandaa mapema sana. Kwa sasa, wamiliki wengi wa ETH hawahitaji kufanya chochote kwa sababu ya kompyuta ya kwanta. Njia mpya za kulinda akaunti zimepangwa, lakini usaidizi utatofautiana kulingana na mkoba, kwa hivyo fuatilia matangazo rasmi ya mkoba wako. Ikiwa unamiliki kiasi kikubwa cha ETH au unashikilia funguo za wengine, [angalia mwongozo wa hivi punde wa baada ya kwanta kwa kile cha kufanya sasa](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Zaidi kuhusu upinzani wa kwanta</ButtonLink>

## Ustahimilivu wa AI {#ai-resilience}

Miundo ya AI sasa hupata hitilafu katika programu za uzalishaji haraka kuliko watu wanavyoweza kuzikagua, na inaanza kuboresha algoriti za miongo kadhaa. Hilo linaweka shinikizo kwenye programu ya Ethereum na hesabu iliyo nyuma ya kriptografia yake. Tofauti na shambulio la kwanta, algoriti bora haitahitaji aina mpya za maunzi.

**Hakuna mbinu ya AI inayojulikana hadharani inayoweza kuvunja saini za Ethereum leo.** Lakini Taasisi ya Ethereum sasa inachukulia AI kama tishio la dharura zaidi kati ya hayo mawili, na mnamo Desemba 2026 ilifanya usalama wa baada ya kwanta na AI kuwa kipaumbele kikuu kwa wafanyakazi wake wote. Jibu ni uimarishaji: kuhamia kwenye kriptografia ya kihafidhina, inayotegemea heshi, uthibitishaji rasmi wa vijenzi vya msingi, na timu nyingi huru za wateja, ili hitilafu katika moja isiangushe mtandao.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Zaidi kuhusu ustahimilivu wa AI</ButtonLink>

## Itifaki rahisi na yenye ufanisi zaidi {#simpler-and-more-efficient-protocol}

Utata hutengeneza fursa za hitilafu na udhaifu. Sehemu ya ramani ya njia inalenga **kurahisisha Ethereum na kuondoa deni la kiufundi** ili itifaki iwe rahisi kudumisha, kukagua, na kuelewa. Itifaki rahisi pia inawapa washambuliaji eneo dogo la kuchunguza.

Iliyowasilishwa hadi sasa:

- **[Pectra (Mei 2025)](/roadmap/pectra/)**: Ilianzisha EIP-7702, ambayo inaruhusu akaunti zinazomilikiwa na watu wa nje kukaimisha kwa msimbo wa mkataba mahiri, hatua muhimu kuelekea udhanifu kamili wa akaunti.
- **[Fusaka (Desemba 2025)](/roadmap/fusaka/)**: Ilisambaza PeerDAS (EIP-7594), ambayo inasambaza mzigo wa kazi wa upatikanaji wa data kwenye mtandao. Pia iliongeza vigezo vya blobu, ikipanua uwezo wa upitishaji wa data kwa mikusanyiko.
- **[Dencun (Machi 2024)](/roadmap/dencun/)**: Ilianzisha miamala ya blobu (EIP-4844) kwa data ya rollup ya bei nafuu na kuzuia `SELFDESTRUCT` (EIP-6780) ili kuondoa chanzo cha muda mrefu cha utata.
- **[Shapella (Aprili 2023)](/staking/withdrawals/)**: Iliwezesha wathibitishaji kutoa ETH iliyowekwa dhamana (EIP-4895), na kuondoa kizuizi cha mapema cha uwekaji dhamana wa [Uthibitisho wa Dau (PoS)](/glossary/#pos).
- **London (Agosti 2021)**: Ilifanyia marekebisho makubwa upangaji wa bei ya gesi kwa EIP-1559, ikianzisha ada ya msingi na utaratibu wa kuteketeza kwa gharama za muamala zinazotabirika zaidi.

Inayoendelea:

- **[Glamsterdam](/roadmap/glamsterdam/) (inatumika kwenye Sepolia na Hoodi)**: Uboreshaji unajumuisha ePBS (EIP-7732), orodha za ufikiaji za kiwango cha kitalu (EIP-7928), na mabadiliko kwenye upangaji wa bei ya gesi. Uanzishaji wa Mtandao Mkuu umepangwa kufanyika Januari 26, 2027.
- **[Heze, Izar na Bogota](/roadmap/hegota/#stages) (inapangwa)**: Heze na mwandamani wa tabaka la utekelezaji zinaleta usajili wa ufunguo wa baada ya kwanta (EIP-8483). Izar inahamisha wathibitishaji kwenye sahihi zinazokinza kwanta. Miamala ya fremu (EIP-8141) inafuata katika Bogota. Kazi hii ilipangwa hapo awali kama uboreshaji mmoja ulioitwa Hegotá. FOCIL (EIP-7805) ilikataliwa kwa Hegotá mnamo Desemba 2026.
- **Inayoendelea**: Juhudi za kurahisisha [EVM](/developers/docs/evm/), kuoanisha utekelezaji wa wateja, na kuondoa hatua kwa hatua vipengele vilivyopitwa na wakati zinaendelea katika timu zote za wateja. Kazi kuhusu [ubilahali](/roadmap/statelessness/) (kuruhusu washiriki kuthibitisha mnyororo bila kuhifadhi data yake yote) inaundwa upya kulingana na miti ya heshi ya mfumo wa namba mbili iliyo salama dhidi ya kwanta, ambayo ingechukua nafasi ya muundo wa awali wa [mti wa Verkle](/roadmap/verkle-trees/). Mbinu ya mwisho bado haijathibitishwa.

## Maendeleo ya sasa {#current-progress}

Kufikia Desemba 2026:

- **Ujenzi wa kitalu na upinzani wa udhibiti**: ePBS na orodha za ufikiaji za kiwango cha kitalu zinatumika kwenye mitandao ya majaribio ya Sepolia na Hoodi kama sehemu ya Glamsterdam. FOCIL ilikataliwa kwa Hegotá mnamo Desemba 2026.
- **Ukamilifu**: Ukamilifu wa haraka zaidi sasa unakuja baada ya kazi ya baada ya kwanta. Wasanidi wakuu waliondoa uwezekano wa mwafaka uliotenganishwa kwa muda mfupi mnamo Desemba 2026, na hakuna uboreshaji wa kuharakisha ukamilifu uliopangwa.
- **Upinzani wa kwanta**: Kazi kuhusu saini za mthibitishaji za baada ya kwanta na uthibitisho wa mwafaka inaendelea. Angalia [wakati mabadiliko ya baada ya kwanta yanatarajiwa kuwasili](/roadmap/security/quantum-resistance/#timeline).
- **Urahisishaji**: Pectra na Fusaka zilitolewa; Glamsterdam na Heze zinabeba awamu inayofuata ya usafishaji.

Hakuna sehemu ya kazi hii iliyokamilika, na ratiba zote ni makadirio ambayo yanaweza kubadilika.

## Kusoma zaidi {#further-reading}

- [Jinsi kompyuta za kwanta na AI zinavyoweza kubadilisha usalama wa kidijitali](/pqai/)
- [Forkcast: Kifuatiliaji cha uboreshaji wa mtandao wa Ethereum](https://forkcast.org)
- [Strawmap: rasimu ya ramani ya njia ya tabaka la 1 (L1) la Ethereum](https://strawmap.org) - _Usanifu wa EF_
- [Ethereum ya Baada ya Kwanta](https://pq.ethereum.org) - _Taasisi ya Ethereum_
- [Kifuatiliaji cha ramani ya njia ya Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Uthibitisho wa Dau (PoS) na ukamilifu](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)
