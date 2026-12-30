---
title: Weka dhamana ya ETH yako ukiwa nyumbani
description: "Jinsi ya kuweka dhamana ya ETH yako ukiwa nyumbani: endesha mthibitishaji wako mwenyewe wa Ethereum ukiwa na ETH 32, pata tuzo moja kwa moja kutoka kwenye itifaki na usaidie kulinda mtandao."
lang: sw
template: staking
image: /images/staking/leslie-solo.png
sidebarDepth: 2
summaryPoints:
  - Pokea tuzo za juu zaidi moja kwa moja kutoka kwenye itifaki kwa kuweka mthibitishaji wako akifanya kazi vizuri na akiwa mtandaoni
  - Endesha maunzi ya nyumbani na uongeze binafsi kwenye usalama na ugatuzi wa mtandao wa Ethereum
  - Ondoa hitaji la kuamini wengine, na usiwahi kuachia udhibiti wa funguo za fedha zako
---

<Alert variant="warning" id="validator-notice">
<AlertContent>
<AlertTitle size="lg">Waendeshaji wa nodi na wathibitishaji: sasisha viteja vyenu mnamo Januari 2027</AlertTitle>
<AlertDescription>

- **Kabla ya Januari 7, 2027 saa 06:27:35 UTC (Mtandao Mkuu):** sasisha mteja wako wa mwafaka kwenye toleo linaloauni [kusitishwa kwa ukataji wa mtoa uthibitisho](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727). Ikiwa unaendesha wathibitishaji, sasisha nodi yako ya kinara na kiteja cha mthibitishaji. Weka ulinzi wa ukataji ukiwa umewashwa. Kiteja chako cha utekelezaji hakihitaji sasisho kwa hili, isipokuwa kama kinajumuisha utendaji wa mwafaka, kama vile Erigon yenye Caplin. [Tazama matoleo na hatua za Januari 7](https://pq.ethereum.org/for-you/#operators-7-jan).
- **Kabla ya Januari 26, 2027 saa 14:40:23 UTC (Mtandao Mkuu):** sasisha kiteja chako cha utekelezaji na mteja wako wa mwafaka kwenye matoleo yanayoauni [Glamsterdam](/roadmap/glamsterdam/). [Tazama matoleo na hatua za Januari 26](https://pq.ethereum.org/for-you/#operators-26-jan).
- **Usajili wa ufunguo wa baada ya kwanta bado haujaanza.** Hakuna cha kusajili leo. Usisajili funguo au kutuma ETH popote hadi timu yako ya kiteja au mwongozo rasmi wa uwekaji dhamana utakapochapisha maagizo. [Fuata mwongozo kwa waweka dhamana wa nyumbani](https://pq.ethereum.org/for-you/#stakers).
- **Kagua vitambulisho vyako vya uondoaji.** Wathibitishaji wenye vitambulisho vya `0x01` au `0x02` wataweza kusajili. Wathibitishaji wenye vitambulisho vya `0x00` wanaweza kuendelea kufanya kazi, lakini lazima [wabadilishe kwenda kwenye vitambulisho vya uondoaji vya utekelezaji](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) kabla ya kuweza kusajili. Chini ya rasimu ya sasa ya uboreshaji wa baadaye wa Izar, mthibitishaji wa `0x00` ambaye hajasajiliwa atalazimishwa kujitoa na fedha zake zitabaki zimefungwa. Sheria hizi si za mwisho, na hakuna tarehe ya mwisho iliyowekwa.
- **Usiwahi kuendesha ufunguo mmoja wa kusaini kwenye mashine mbili.**
- **Hakuna mtu kutoka Taasisi ya Ethereum au timu ya kiteja atakayetuma ujumbe kwako kuhusu hili.** Usiwahi kushiriki funguo zako au kirai cha mbegu.
- **Ikiwa unashikilia ETH pekee au unatumia programu,** huhitaji kufanya chochote kwa ajili ya mabadiliko ya Januari 7.

[Tazama mwongozo wa hivi punde kwa wathibitishaji](https://pq.ethereum.org/for-you/#run)

</AlertDescription>
</AlertContent>
</Alert>

## Kuweka dhamana ukiwa nyumbani ni nini? {#what-is-solo-staking}

Kuweka dhamana ukiwa nyumbani ni kitendo cha [kuendesha nodi ya Ethereum](/run-a-node/) iliyounganishwa kwenye intaneti na kuweka amana ya angalau ETH 32 ili kuanzisha [mthibitishaji](#faq), na kukupa uwezo wa kushiriki moja kwa moja kwenye mwafaka wa mtandao.

Kuweka dhamana ukiwa nyumbani ndiyo njia ya moja kwa moja ya kuweka dhamana. Hakuna mikataba mahiri, waendeshaji, au watunzaji wanaosimama kati yako na itifaki. Unashikilia funguo zako mwenyewe, unashiriki kikamilifu katika kuthibitisha mtandao wa [Ethereum](/), na kupokea tuzo za mtandao moja kwa moja. Kila mbinu nyingine ya uwekaji dhamana huongeza matabaka ya teknolojia, programu za kati, au huduma juu ya shughuli hii kuu ya mtandao.

**Kuweka dhamana ukiwa nyumbani huongeza ugatuzi wa mtandao wa Ethereum**, na kuifanya Ethereum kuwa sugu zaidi dhidi ya udhibiti na imara dhidi ya mashambulizi. Mbinu zingine za uwekaji dhamana huenda zisisaidie mtandao kwa njia sawa. Kuweka dhamana ukiwa nyumbani ndilo chaguo bora zaidi la uwekaji dhamana kwa ajili ya kulinda Ethereum.

Nodi ya Ethereum inajumuisha kiteja cha tabaka la utekelezaji (EL), pamoja na kiteja cha tabaka la mwafaka (CL). Viteja hivi ni programu zinazofanya kazi pamoja, zikiwa na seti halali ya funguo za kusaini, ili kuthibitisha miamala na vitalu, kuthibitisha kichwa sahihi cha mnyororo, kujumuisha uthibitisho, na kupendekeza vitalu.

Waweka dhamana wa nyumbani wanawajibika kuendesha maunzi yanayohitajika ili kuendesha viteja hivi. Inapendekezwa sana kutumia mashine maalum kwa ajili ya hili ambayo unaiendesha ukiwa nyumbani–hii ina faida kubwa sana kwa afya ya mtandao.

Mweka dhamana wa nyumbani hupokea tuzo moja kwa moja kutoka kwenye itifaki kwa kuweka mthibitishaji wao akifanya kazi vizuri na akiwa mtandaoni.

## Kwa nini uweke dhamana ukiwa nyumbani? {#why-stake-solo}

Kuweka dhamana ukiwa nyumbani kunakuja na majukumu zaidi lakini kunakupa udhibiti wa juu zaidi wa fedha zako na usanidi wako wa uwekaji dhamana.

<Grid>
  <Card title="Hifadhi tuzo zote" icon={<HandCoins />} description="Waweka dhamana wa nyumbani hupokea 100% ya tuzo za itifaki, zinazolipwa moja kwa moja na itifaki wakati mthibitishaji wako yuko mtandaoni." />
  <Card title="Kujitegemea" icon={<KeyRound />} description="Weka funguo zako mwenyewe na uwe na ulinzi kamili wa fedha zako wakati wote. Chagua mchanganyiko wa viteja na maunzi unaokuruhusu kupunguza hatari yako. Hakuna mtu mwingine anayeweza kukufanyia maamuzi haya au kuzuia utoaji wako." />
  <Card title="Anuwai ya wateja na ya kijiografia" icon={<GlobeLock />} description="Waweka dhamana wa nyumbani wanaoendesha viteja vya wachache kwenye maunzi yaliyoenea katika maeneo mengi huimarisha ugatuzi na usalama wa mtandao." />
</Grid>

## Mambo ya kuzingatia kabla ya kuweka dhamana ukiwa nyumbani {#considerations-before-staking-solo}

Ingawa tunatamani kuweka dhamana ukiwa nyumbani kufikiwe na kusiwe na hatari kwa kila mtu, huu sio ukweli. Kuna baadhi ya mambo ya vitendo na mazito ya kuzingatia kabla ya kuchagua kuweka dhamana ya ETH yako ukiwa nyumbani.

<ExpandableCard title="Usomaji wa lazima" eventCategory="SoloStaking" eventName="clicked required reading">
Unapoendesha nodi yako mwenyewe unapaswa kutumia muda kujifunza jinsi ya kutumia programu uliyochagua. Hii inahusisha kusoma nyaraka husika na kufuatilia njia za mawasiliano za timu hizo za wasanidi.

Kadiri unavyoelewa zaidi kuhusu programu unayoendesha na jinsi Uthibitisho wa Dau (PoS) unavyofanya kazi, ndivyo itakavyokuwa na hatari ndogo kama mweka dhamana, na itakuwa rahisi zaidi kurekebisha matatizo yoyote yanayoweza kutokea njiani kama mwendeshaji wa nodi.
</ExpandableCard>

<ExpandableCard title="Uzoefu wa kutumia kompyuta" eventCategory="SoloStaking" eventName="clicked comfortable with computers">
Usanidi wa nodi unahitaji kiwango cha kuridhisha cha uelewa unapofanya kazi na kompyuta, ingawa zana mpya zinafanya hili kuwa rahisi zaidi kadiri muda unavyosonga. Kuelewa kiolesura cha mstari wa amri kunasaidia, lakini hakuhitajiki tena kwa lazima.

Pia inahitaji usanidi wa kimsingi sana wa maunzi, na uelewa fulani wa vipimo vya chini vinavyopendekezwa.
</ExpandableCard>

<ExpandableCard title="Mahitaji ya vifaa" eventCategory="SoloStaking" eventName="clicked hardware requirements">
Mwongozo wa sasa wa jamii kwa maunzi ya mthibitishaji na kipimo data unadumishwa katika [mapendekezo ya maunzi na kipimo data (EIP-7870)](https://eips.ethereum.org/EIPS/eip-7870). Kama mwongozo wa haraka, panga kuwa na 4 TB NVMe SSD, 64 GB ya RAM (kiasi kidogo kinaweza kufanya kazi, lakini hiki ndicho kiwango kinachopendekezwa), CPU imara ya kisasa yenye viini vingi, na muunganisho wa intaneti wa takriban 50 Mbps za kupakua / 25 Mbps za kupakia.

Tangu uboreshaji wa Fusaka ulipoanzisha PeerDAS, nodi ya uwekaji dhamana inahitaji tu kuhifadhi na kupakua sehemu ndogo ya data ya blobu ya mtandao, na hivyo kupunguza kwa kiasi kikubwa mahitaji ya diski na kipimo data kwa waweka dhamana wa nyumbani.
</ExpandableCard>

<ExpandableCard title="Usimamizi salama wa funguo" eventCategory="SoloStaking" eventName="clicked secure key management">
Kama vile jinsi funguo za siri zinavyolinda anwani yako ya Ethereum, utahitaji kuzalisha funguo mahususi kwa ajili ya mthibitishaji wako. Lazima uelewe jinsi ya kuweka misemo yoyote ya mbegu au funguo za siri salama na zikiwa zimelindwa.{' '}

[Usalama wa Ethereum na uzuiaji wa ulaghai](/security/ethereum/)
</ExpandableCard>

<ExpandableCard title="Matengenezo" eventCategory="SoloStaking" eventName="clicked maintenance">
Maunzi mara kwa mara hushindwa kufanya kazi, miunganisho ya mtandao hupata hitilafu, na programu ya kiteja mara kwa mara inahitaji kuboreshwa. Matengenezo ya nodi hayawezi kuepukika na mara kwa mara yatahitaji uangalizi wako. Utataka kuhakikisha kuwa unafahamu kuhusu uboreshaji wowote wa mtandao unaotarajiwa, au uboreshaji mwingine muhimu wa kiteja.
</ExpandableCard>

<ExpandableCard title="Upatikanaji wa kutegemewa" eventCategory="SoloStaking" eventName="clicked reliable uptime">
Tuzo zako zinalingana na muda ambao mthibitishaji wako yuko mtandaoni na anathibitisha ipasavyo. Muda wa kutofanya kazi husababisha adhabu zinazolingana na idadi ya wathibitishaji wengine ambao hawako mtandaoni kwa wakati mmoja, lakini [haitasababisha ukataji](#faq). Kipimo data pia ni muhimu, kwani tuzo hupunguzwa kwa uthibitisho ambao haupokelewi kwa wakati. Mahitaji yatatofautiana, lakini [mapendekezo ya sasa ya maunzi na kipimo data (EIP-7870)](https://eips.ethereum.org/EIPS/eip-7870) yanapendekeza takriban 50 Mbps za kupakua na 25 Mbps za kupakia.
</ExpandableCard>

<ExpandableCard title="Hatari ya ukataji" eventCategory="SoloStaking" eventName="clicked slashing risk">
Tofauti na adhabu za kutotenda kwa kutokuwa mtandaoni, <em>ukataji</em> ni adhabu nzito zaidi iliyotengwa kwa makosa ya kudhuru. Kwa kuendesha kiteja cha wachache huku funguo zako zikiwa zimepakiwa kwenye mashine moja tu kwa wakati mmoja, hatari yako ya kukatwa inapunguzwa. Hata hivyo, waweka dhamana wote lazima wafahamu hatari za ukataji.

<a href="https://medium.com/prysmatic-labs/eth2-slashing-prevention-tips-f6faa5025f50/"> Zaidi kuhusu ukataji na mzunguko wa maisha wa mthibitishaji</a>
</ExpandableCard>

## Ulinganisho wa chaguo za uwekaji dhamana {#comparison-of-staking-options}

<StakingComparison page="solo" />

## Jinsi inavyofanya kazi {#how-it-works}

<StakingHowSoloWorks />

Pindi nodi yako inapofanyiwa usawazishaji na funguo zako kuzalishwa, unaweka dhamana yako ili kuanzisha mthibitishaji wako. Mthibitishaji mmoja anahitaji angalau ETH 32, na anaweza kushikilia hadi ETH 2048. Mtandao hutambua amana ndani ya takriban dakika 13, lakini wathibitishaji wapya hupitia foleni ya uanzishaji kabla ya kuanza kuthibitisha; urefu wake hutofautiana kulingana na mahitaji.

Ukiwa unafanya kazi utapata tuzo za ETH. Ukiwa na vitambulisho vya uondoaji vya kujumuisha (0x02), tuzo huongezwa kwenye dhamana yako kiotomatiki; ukiwa na vitambulisho vya utoaji wa kawaida (0x01), tuzo zilizo juu ya ETH 32 za awali huhamishwa mara kwa mara kwenye anwani yako ya utoaji.

Ikiwa utahitaji, unaweza kujitoa kama mthibitishaji, jambo ambalo huondoa hitaji la kuwa mtandaoni na kusimamisha tuzo zozote zaidi. Salio lako lililosalia kisha litatolewa kwenye anwani ya utoaji uliyoteua wakati wa usanidi. Kujitoa kunaweza kuanzishwa kwa funguo zako za kusaini za mthibitishaji, au kuanzishwa moja kwa moja kutoka kwenye anwani yako ya utoaji kwa muamala wa tabaka la utekelezaji, kwa hivyo udhibiti wa mwisho wa fedha zako daima unabaki kwenye anwani yako ya utoaji.

### Kujumuisha na kiwango cha juu cha ETH 2048 {#compounding}

Wathibitishaji wana mojawapo ya aina mbili za vitambulisho vya uondoaji:

- **Utoaji wa kawaida (0x01)**: salio tendaji la mthibitishaji limezuiwa kwa ETH 32, na salio lolote lililo juu ya hapo huhamishwa kiotomatiki kwenye anwani yako ya utoaji kila baada ya siku chache.
- **Kujumuisha (0x02)**: salio tendaji la mthibitishaji linaweza kukua hadi ETH 2048. Tuzo hujumuishwa kiotomatiki, na unapata tuzo kwa kila ETH nzima iliyo juu ya kiwango cha chini cha ETH 32, kwa hivyo unaweza kuweka dhamana ya viwango vinavyobadilika kama vile ETH 40, sio tu vigawe vya 32. Salio lililo juu ya ETH 2048 pekee ndilo linalohamishwa kiotomatiki; kutoa kitu kingine chochote kunamaanisha kuanzisha utoaji wa kiasi wewe mwenyewe kutoka kwenye anwani yako ya utoaji, jambo ambalo hugharimu gesi.

Ikiwa unaendesha wathibitishaji wengi, unaweza kuwaunganisha kuwa mthibitishaji mmoja anayejumuisha bila kujitoa na kuingia tena kwenye mtandao, na hivyo kupunguza gharama zako za matengenezo. Uunganishaji huombwa kutoka kwenye anwani yako ya utoaji na unategemea foleni za uchakataji. Kubadilisha mthibitishaji kutoka vitambulisho vya 0x01 hadi 0x02 hutumia utaratibu huu huu, na **hakuwezi kutenduliwa** bila kujitoa kikamilifu na kuweka amana tena.

[Zaidi kuhusu utoaji wa uwekaji dhamana](/staking/withdrawals/)

## Anza kwenye Staking Launchpad {#get-started-on-the-staking-launchpad}

Staking Launchpad ni programu huria itakayokusaidia kuwa mweka dhamana. Itakuongoza katika kuchagua viteja vyako, kuzalisha funguo zako na kuweka amana ya ETH yako kwenye [mkataba wa amana ya uwekaji dhamana](/staking/deposit-contract/). Orodha hakiki imetolewa ili kuhakikisha umeshughulikia kila kitu ili kusanidi mthibitishaji wako kwa usalama.

<StakingLaunchpadWidget />

## Mambo ya kuzingatia kuhusu zana za usanidi wa nodi na kiteja {#node-tool-considerations}

Kuna idadi inayokua ya zana na huduma za kukusaidia kuweka dhamana ya ETH yako ukiwa nyumbani, lakini kila moja inakuja na hatari na faida tofauti.

Viashiria vya sifa vinatumika hapa chini kuashiria uwezo au udhaifu unaoonekana ambao zana iliyoorodheshwa ya uwekaji dhamana inaweza kuwa nao. Tumia sehemu hii kama rejeleo la jinsi tunavyofafanua sifa hizi unapochagua zana za kukusaidia katika safari yako ya uwekaji dhamana.

<StakingConsiderations page="solo" />

## Gundua zana za usanidi wa nodi na kiteja {#node-and-client-tools}

Kuna chaguo mbalimbali zinazopatikana za kukusaidia na usanidi wako. Tumia viashiria vilivyo hapo juu kukuongoza kupitia zana zilizo hapa chini.

<ProductDisclaimer />

### Zana za nodi {#node-tools}

<StakingProductsCardGrid category="nodeTools" />

Tafadhali kumbuka umuhimu wa kuchagua [kiteja cha wachache](/developers/docs/nodes-and-clients/client-diversity/) kwani inaboresha usalama wa mtandao, na kupunguza hatari yako. Zana zinazokuruhusu kusanidi kiteja cha wachache zinaonyeshwa kama <em style={{ textTransform: "uppercase" }}>"viteja vingi."</em>

### Vizalishaji vya Funguo {#key-generators}

Zana hizi zinaweza kutumika kama mbadala wa [CLI ya Amana ya Uwekaji Dhamana](https://github.com/ethereum/staking-deposit-cli/) ili kusaidia katika uzalishaji wa funguo.

<StakingProductsCardGrid category="keyGen" />

Una pendekezo la zana ya uwekaji dhamana tuliyokosa? Angalia [sera yetu ya uorodheshaji wa bidhaa](/contributing/adding-staking-products/) ili kuona kama itafaa, na kuiwasilisha kwa ajili ya ukaguzi.

## Gundua miongozo ya uwekaji dhamana ukiwa nyumbani {#staking-guides}

<StakingGuides />

## Uwekaji dhamana wa kikosi: kuweka dhamana ukiwa nyumbani kwa ustahimilivu wa hitilafu {#squad-staking}

**Teknolojia ya kithibitishaji kilichosambazwa (DVT)** inaruhusu mthibitishaji mmoja kuendeshwa kwenye kundi la mashine badala ya moja tu. Ufunguo wa mthibitishaji hugawanywa katika hisa kwa kutumia uzalishaji wa funguo uliosambazwa, na kiwango cha kundi (kwa mfano, nodi zozote 3 kati ya 4) lazima zisaini pamoja; ufunguo kamili hauwahi kuwepo kwenye mashine yoyote moja. Ikiwa mashine moja itashindwa kufanya kazi, kwenda nje ya mtandao, au kusanidiwa vibaya, kundi lililosalia huweka mthibitishaji akithibitisha.

Kwa waweka dhamana wa nyumbani hii inawezesha "uwekaji dhamana wa kikosi": kushirikiana na marafiki au wanajamii wengine ili kuendesha wathibitishaji pamoja, kuondoa pointi moja za kushindwa za usanidi wa pekee na kupunguza hatari ya ukataji kutoka kwa mashine moja inayofanya vibaya. Obol na Mtandao wa SSV zote hutoa utekelezaji wa DVT wa uzalishaji, unaotumika leo katika uwekaji dhamana ukiwa nyumbani, kuweka hisa kama huduma, na mabwawa ya uwekaji dhamana.

[Zaidi kuhusu teknolojia ya kithibitishaji kilichosambazwa (DVT)](/staking/dvt/)

## Endesha wathibitishaji kwa ajili ya itifaki ya uwekaji dhamana {#run-validators-for-a-staking-protocol}

Ikiwa una maunzi na ujuzi wa kuendesha nodi lakini una chini ya ETH 32, baadhi ya itifaki za uwekaji dhamana zitalinganisha mthibitishaji wako na ETH kutoka kwa waweka dhamana wao wa pamoja. Unaweka dhamana ndogo kama dhamana na kuendesha mthibitishaji kwenye mashine yako mwenyewe; itifaki hutoa dhamana iliyosalia, na unapata sehemu ya tuzo.

Huu ni mbinu mseto: unabaki na majukumu (na kuridhika) ya kuendesha maunzi yako mwenyewe, lakini mthibitishaji wako anafanya kazi chini ya mikataba mahiri ya itifaki, utawala, na sheria za utendaji, ambayo ni wasifu tofauti wa uaminifu kutoka kwa kuweka dhamana ya ETH yako mwenyewe moja kwa moja.

Jifunze zaidi kuhusu jinsi itifaki hizi zinavyofanya kazi, ikiwa ni pamoja na dhana zao za uaminifu na mbinu za tokeni, kwenye [ukurasa wa uwekaji dhamana wa pamoja](/staking/pools/).

## Njia zaidi za kutumia nodi yako {#more-ways-to-use-your-node}

Huhitaji kuweka dhamana hata kidogo ili kuweka ujuzi wa uendeshaji wa nodi kufanya kazi. Mtu yeyote anaweza [kuendesha nodi ya Ethereum](/run-a-node/) bila kuweka amana ya ETH yoyote. Unapata mwonekano uliothibitishwa na wewe mwenyewe wa mnyororo, mwisho wako wa siri wa kutuma miamala na kuingiliana na programu, na unachangia katika afya na ustahimilivu wa mtandao. Kuendesha nodi pia ni njia nzuri ya kujenga uzoefu kabla ya kuanzisha mthibitishaji, bila kuweka ETH hatarini.

<StakingCommunityCallout className="my-16" />

## Maswali yanayoulizwa mara kwa mara {#faq}

Haya ni baadhi ya maswali ya kawaida kuhusu uwekaji dhamana ambayo yanafaa kujulikana.

<ExpandableCard title="Mthibitishaji ni nini?">

<em>Mthibitishaji</em> ni huluki pepe inayoishi kwenye Ethereum na kushiriki katika mwafaka wa itifaki ya Ethereum. Wathibitishaji wanawakilishwa na salio, ufunguo wa umma, na sifa zingine. <em>Kiteja cha mthibitishaji</em> ni programu inayofanya kazi kwa niaba ya mthibitishaji kwa kushikilia na kutumia ufunguo wake wa siri. Kiteja kimoja cha mthibitishaji kinaweza kushikilia jozi nyingi za funguo, na kudhibiti wathibitishaji wengi.

</ExpandableCard>

<ExpandableCard title="Je, ninaweza kuweka amana ya zaidi ya 32 ETH?">
Ndiyo. Mthibitishaji aliye na vitambulisho vya uondoaji vya _kujumuisha_ (0x02) anaweza kushikilia salio tendaji la hadi ETH 2048, huku kiwango cha chini cha kuanzisha kikibaki ETH 32. Tuzo kwenye mthibitishaji anayejumuisha huongezwa kwenye dhamana yake kiotomatiki, na anapata tuzo kwa kila ETH nzima iliyo juu ya kiwango cha chini cha ETH 32, kwa hivyo unaweza kuweka dhamana ya viwango ambavyo si vigawe vya 32. Tazama [Kujumuisha na kiwango cha juu cha ETH 2048](#compounding).

Wathibitishaji walio na vitambulisho vya _utoaji wa kawaida_ (0x01) wanasalia kuzuiwa kwa salio tendaji la ETH 32, huku salio lolote lililo juu ya hapo likihamishwa kiotomatiki kwenye anwani ya utoaji kila baada ya siku chache.

Kwa mthibitishaji anayejumuisha, salio lililo juu ya kiwango cha juu cha ETH 2048 pekee ndilo linalohamishwa kiotomatiki. Ili kutoa chochote kilicho chini ya hapo, unaanzisha utoaji wa kiasi kutoka kwenye anwani yako ya utoaji (muamala unaogharimu gesi), ambao unaweza kupunguza salio lolote lililo juu ya kiwango cha chini cha ETH 32. Ikiwa unaendesha wathibitishaji wengi, unaweza pia kuwaunganisha kuwa mthibitishaji mmoja anayejumuisha bila kujitoa kwenye mtandao.

[Zaidi kuhusu utoaji wa uwekaji dhamana](/staking/withdrawals/)
</ExpandableCard>

<ExpandableCard title="Je, nitakatwa nikiwa nje ya mtandao? (kwa ufupi: Hapana.)">
Kwenda nje ya mtandao wakati mtandao unakamilisha ipasavyo HAITASABABISHA ukataji. <em>Adhabu ndogo za kutotenda</em> hutozwa ikiwa mthibitishaji wako hapatikani ili kuthibitisha kwa kipindi fulani (kila kimoja kina urefu wa dakika 6.4), lakini hii ni tofauti sana na <em>ukataji</em>. Adhabu hizi ni kidogo kuliko tuzo ambayo ungepata kama mthibitishaji angepatikana ili kuthibitisha, na hasara inaweza kurudishwa kwa takriban kiasi sawa cha muda wa kurudi mtandaoni tena.

Kumbuka kwamba adhabu za kutotenda zinalingana na idadi ya wathibitishaji ambao hawako mtandaoni kwa wakati mmoja. Katika hali ambapo sehemu kubwa ya mtandao iko nje ya mtandao kwa wakati mmoja, adhabu kwa kila mmoja wa wathibitishaji hawa itakuwa kubwa kuliko wakati mthibitishaji mmoja hapatikani.

Katika hali mbaya zaidi ikiwa mtandao utaacha kukamilisha kutokana na zaidi ya theluthi moja ya wathibitishaji kuwa nje ya mtandao, watumiaji hawa watakumbwa na kile kinachojulikana kama <em>uvujaji wa kutotenda wa kipeo cha pili</em>, ambao ni upunguzaji mkubwa wa ETH kutoka kwenye akaunti za wathibitishaji walio nje ya mtandao. Hii huwezesha mtandao hatimaye kujiponya wenyewe kwa kuteketeza ETH ya wathibitishaji wasiotenda hadi salio lao lifikie ETH 16, ambapo watatolewa kiotomatiki kutoka kwenye bwawa la wathibitishaji. Wathibitishaji waliosalia mtandaoni hatimaye watajumuisha zaidi ya 2/3 ya mtandao tena, na kutosheleza wingi mkuu unaohitajika ili kukamilisha mnyororo kwa mara nyingine tena.
</ExpandableCard>

<ExpandableCard title="Ninawezaje kuhakikisha sikatwi?">
Kwa ufupi, hili haliwezi kuhakikishwa kikamilifu, lakini ikiwa utatenda kwa nia njema, kuendesha kiteja cha wachache na kuweka funguo zako za kusaini kwenye mashine moja tu kwa wakati mmoja, hatari ya kukatwa inakaribia sifuri.

Kuna njia chache tu mahususi zinazoweza kusababisha mthibitishaji kukatwa na kutolewa kwenye mtandao. Wakati wa kuandika haya, ukataji uliotokea umekuwa pekee matokeo ya usanidi wa maunzi usio wa lazima ambapo funguo za kusaini huhifadhiwa kwenye mashine mbili tofauti kwa wakati mmoja. Hili linaweza kusababisha <em>kura mbili</em> bila kukusudia kutoka kwa funguo zako, ambalo ni kosa linaloweza kukatwa.

Kuendesha kiteja cha wingi mkuu (kiteja chochote kinachotumiwa na zaidi ya 2/3 ya mtandao) pia kuna hatari ya uwezekano wa ukataji endapo kiteja hiki kina hitilafu inayosababisha mchepuo wa mnyororo. Hili linaweza kusababisha mchepuo wenye hitilafu ambao unakamilishwa. Ili kurekebisha kurudi kwenye mnyororo uliokusudiwa itahitaji kuwasilisha <em>kura ya kuzunguka</em> kwa kujaribu kutendua kitalu kilichokamilishwa. Hili pia ni kosa linaloweza kukatwa na linaweza kuepukwa kwa urahisi kwa kuendesha kiteja cha wachache badala yake.

Hitilafu sawa katika <em>kiteja cha wachache hazingeweza kukamilisha</em> na hivyo hazingesababisha kura ya kuzunguka, na zingesababisha tu adhabu za kutotenda, <em>sio ukataji</em>.

<ul>
  <li><a href="https://clientdiversity.org/">Jifunze zaidi kuhusu umuhimu wa kuendesha kiteja cha wachache.</a></li>
  <li><a href="/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/">Jifunze zaidi kuhusu tuzo, adhabu, na ukataji</a></li>
</ul>
</ExpandableCard>

<ExpandableCard title="Kiteja kipi ni bora?">
Viteja binafsi vinaweza kutofautiana kidogo katika suala la utendaji na kiolesura cha mtumiaji, kwani kila kimoja hutengenezwa na timu tofauti kwa kutumia lugha mbalimbali za programu. Hata hivyo, hakuna hata kimoja kilicho "bora." Viteja vyote vya uzalishaji ni programu bora, ambazo zote hufanya kazi kuu sawa za kusawazisha na kuingiliana na mnyororo wa vitalu.

Kwa kuwa viteja vyote vya uzalishaji hutoa utendaji sawa wa kimsingi, kwa kweli ni muhimu sana uchague <strong>kiteja cha wachache</strong>, ikimaanisha kiteja chochote ambacho HAKITUMIWI kwa sasa na wengi wa wathibitishaji kwenye mtandao. Hili linaweza kuonekana kuwa kinyume na matarajio, lakini kuendesha kiteja cha wengi au cha wingi mkuu kunakuweka katika hatari kubwa ya ukataji endapo kutatokea hitilafu katika kiteja hicho. Kuendesha kiteja cha wachache kunapunguza sana hatari hizi.

<a href="https://mirror.xyz/jmcook.eth/S7ONEka_0RgtKTZ3-dakPmAHQNPvuj15nh0YGKPFriA">Jifunze zaidi kuhusu kwa nini anuwai ya wateja ni muhimu</a>
</ExpandableCard>

<ExpandableCard title="Je, ninaweza kutumia tu VPS (seva pepe ya kibinafsi)?">
Ingawa seva ya siri ya mtandaoni (VPS) inaweza kutumika kama mbadala wa maunzi ya nyumbani, ufikiaji wa kimwili na eneo la kiteja chako cha mthibitishaji <em>ni muhimu</em>. Suluhu za wingu zilizowekwa kati kama vile Amazon Web Services au Digital Ocean zinaruhusu urahisi wa kutolazimika kupata na kuendesha maunzi, kwa gharama ya kuweka mtandao kati.

Kadiri viteja vingi vya mthibitishaji vinavyoendeshwa kwenye suluhu moja ya hifadhi ya wingu iliyowekwa kati, ndivyo inavyokuwa hatari zaidi kwa watumiaji hawa. Tukio lolote linalowatoa watoa huduma hawa nje ya mtandao, iwe kwa shambulio, matakwa ya udhibiti, au kukatika tu kwa umeme/intaneti, litasababisha kila kiteja cha mthibitishaji kinachotegemea seva hii kwenda nje ya mtandao kwa wakati mmoja.

Adhabu za nje ya mtandao zinalingana na idadi ya wengine ambao hawako mtandaoni kwa wakati mmoja. Kutumia VPS huongeza sana hatari kwamba adhabu za nje ya mtandao zitakuwa kali zaidi, na huongeza hatari yako ya uvujaji wa kipeo cha pili au ukataji endapo kukatika ni kukubwa vya kutosha. Ili kupunguza hatari yako mwenyewe, na hatari kwa mtandao, watumiaji wanahimizwa sana kupata na kuendesha maunzi yao wenyewe.
</ExpandableCard>

<ExpandableCard title="Ninawezaje kufungua tuzo zangu au kurudishiwa ETH yangu?">

Kila utoaji unahitaji mthibitishaji wako awe na anwani ya utoaji iliyowekwa. Waweka dhamana wapya huweka hii wakati wa uzalishaji wa funguo na kuweka amana. Waweka dhamana kutoka siku za mwanzo za mtandao ambao bado hawajaweka anwani ya utoaji watahitaji kusasisha vitambulisho vyao vya uondoaji kabla ya kutoa.

Kwa wathibitishaji walio na vitambulisho vya utoaji wa kawaida (0x01), malipo ya tuzo (ETH iliyokusanywa zaidi ya 32 za awali) husambazwa mara kwa mara kwenye anwani ya utoaji kiotomatiki. Kwa wathibitishaji wanaojumuisha (0x02), tuzo husalia zimewekwa dhamana na kujumuishwa kiotomatiki. Unaweza kutoa salio lolote lililo juu ya ETH 32 kwa kuanzisha utoaji wa kiasi kutoka kwenye anwani yako ya utoaji.

Ili kufungua na kupokea salio lako lote nyuma lazima ujitoe kwenye mthibitishaji wako. Unaweza kufanya hivi kwa kutumia funguo zako za kusaini za mthibitishaji, au kuanzisha moja kwa moja kutoka kwenye anwani yako ya utoaji kwa muamala wa tabaka la utekelezaji, ikimaanisha fedha zako zinasalia kuweza kurejeshwa hata kama funguo zako za kusaini zimepotea.

<ButtonLink href="/staking/withdrawals/">Zaidi kuhusu utoaji wa uwekaji dhamana</ButtonLink>
</ExpandableCard>

## Usomaji zaidi {#further-reading}

- [Takwimu za anuwai ya wateja na miongozo ya uhamiaji](https://clientdiversity.org/)
- [Kusaidia Anuwai ya Wateja](https://www.attestant.io/posts/helping-client-diversity/) - _Jim McDonald 2022_
- [Anuwai ya wateja kwenye tabaka la mwafaka la Ethereum](https://mirror.xyz/jmcook.eth/S7ONEka_0RgtKTZ3-dakPmAHQNPvuj15nh0YGKPFriA) - _jmcook.eth 2022_
- [Jinsi Ya: Kununua Maunzi ya Mthibitishaji wa Ethereum](https://www.youtube.com/watch?v=C2wwu1IlhDc) - _EthStaker 2022_
- [EIP-7870: Mapendekezo ya maunzi na kipimo data](https://eips.ethereum.org/EIPS/eip-7870)
- [Uboreshaji wa Pectra: kiwango cha juu cha salio tendaji na zaidi](/roadmap/pectra/maxeb/)

<QuizWidget quizKey="staking-solo" />
