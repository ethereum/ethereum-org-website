---
title: Utengano wa mpendekezaji na mjengaji
description: Jifunze jinsi na kwa nini wathibitishaji wa Ethereum hutenganisha ujenzi wa kitalu na upendekezaji wa kitalu, na jinsi PBS iliyowekwa rasmi (ePBS) inavyoleta hili kwenye itifaki.
lang: sw
template: roadmap
---

Katika [Ethereum](/), mthibitishaji huchaguliwa kupendekeza kitalu katika kila sloti. Mpendekezaji anaweza kujenga kitalu hicho ndani ya mfumo wake au kukipata kutoka kwa mjenzi maalum. Mgawanyo huu unaitwa **utengano wa mpendekezaji na mjengaji (PBS)**. Kwenye Mtandao Mkuu leo, wathibitishaji wanaweza kutumia [MEV-Boost](https://github.com/flashbots/mev-boost) kupokea zabuni kupitia wapatanishi nje ya itifaki ya Ethereum.

Kuleta PBS kwenye itifaki (ePBS) ni muhimu kwa sababu kadhaa. Kwanza, inaweza kufanya kazi pamoja na orodha za ujumuishaji kupinga udhibiti wa miamala katika kiwango cha itifaki. Pili, inazuia wathibitishaji wa kawaida kushindwa na wahusika wa kitaasisi ambao wanaweza kuboresha zaidi faida ya ujenzi wao wa kitalu. Tatu, inasaidia katika kuongeza uwezo wa Ethereum kwa kuwezesha maboresho ya danksharding.

## PBS na upinzani wa udhibiti {#pbs-and-censorship-resistance}

Kutenganisha ujenzi wa kitalu na upendekezaji wa kitalu hakuzuii udhibiti peke yake. Orodha za ujumuishaji ni njia mojawapo ya kufanya iwe vigumu kwa wajenzi kuacha miamala halali.

Chini ya orodha za ujumuishaji zinazolazimishwa na chaguo la mchepuo ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), kamati ya wathibitishaji huchapisha orodha za miamala kutoka kwenye makusanyiko yao ya miamala ya ndani. Wathibitishaji wanaoshuhudia hukagua kuwa kitalu kinajumuisha miamala inayostahiki kutoka kwenye orodha walizopokea kwa wakati. FOCIL ilipendekezwa kwa ajili ya uboreshaji wa Hegotá, lakini watengenezaji wakuu waliikataa kwa Hegotá mnamo Desemba 2026.

[Mempool zilizosimbwa kwa njia fiche](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) pia zinaweza kufanya iwezekane kwa wajenzi na wapendekezaji kujua ni miamala gani wanayojumuisha kwenye kitalu hadi baada ya kitalu kuwa tayari kimetangazwa.

<ExpandableCard title="Ni aina gani za udhibiti ambazo PBS inatatua?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Mashirika yenye nguvu yanaweza kushinikiza wathibitishaji kudhibiti miamala kwenda au kutoka kwa anwani fulani. Wathibitishaji wanatii shinikizo hili kwa kugundua anwani zilizowekwa kwenye orodha nyeusi katika kusanyiko la miamala yao na kuziacha kutoka kwenye vitalu wanavyopendekeza. Baada ya PBS hii haitawezekana tena kwa sababu wapendekezaji wa bloku hawatajua ni miamala gani wanayotangaza kwenye vitalu vyao. Inaweza kuwa muhimu kwa watu fulani au programu kutii sheria za udhibiti, kwa mfano inapotungwa sheria katika eneo lao. Katika kesi hizi, utiifu unafanyika katika kiwango cha programu, wakati itifaki inabaki bila ruhusa na huru kutokana na udhibiti.

</ExpandableCard>

## PBS na MEV {#pbs-and-mev}

**Thamani ya juu inayoweza kutolewa (MEV)** inarejelea wathibitishaji kuongeza faida yao kwa kupanga miamala kwa njia inayowapendelea. Mifano ya kawaida ni pamoja na ubadilishanaji wa usuluhishi kwenye mabadilishano yaliyogatuliwa (k.m., kutangulia mauzo au ununuzi mkubwa) au kutambua fursa za kufilisi nafasi za fedha zilizogatuliwa (DeFi). Kuongeza MEV kunahitaji ujuzi wa kiufundi wa hali ya juu na programu maalum iliyoongezwa kwa wathibitishaji wa kawaida, na kufanya iwezekane zaidi kwamba waendeshaji wa kitaasisi watawashinda watu binafsi na wathibitishaji wa ridhaa katika uchimbaji wa MEV. Hii inamaanisha mapato ya uwekaji dhamana yana uwezekano wa kuwa juu zaidi kwa waendeshaji waliowekwa kati, na kuunda nguvu ya kuweka kati ambayo inakatisha tamaa uwekaji dhamana wa nyumbani.

PBS inatatua tatizo hili kwa kusanidi upya uchumi wa MEV. Badala ya mpendekezaji wa bloku kufanya utafutaji wao wenyewe wa MEV, wanachagua tu kitalu kutoka kwa vingi vinavyotolewa kwao na wajenga kizuizi. Wajenga kizuizi wanaweza kuwa wamefanya uchimbaji wa MEV wa hali ya juu, lakini tuzo yake inaenda kwa mpendekezaji wa bloku. Hii inamaanisha kwamba hata kama kundi dogo la wajenga kizuizi maalum linatawala uchimbaji wa MEV, tuzo yake inaweza kwenda kwa mthibitishaji yeyote kwenye mtandao, ikiwa ni pamoja na waweka dhamana wa nyumbani binafsi.

<ExpandableCard title="Kwa nini ni sawa kuweka kati ujenzi wa kitalu?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Watu binafsi wanaweza kuhamasishwa kuweka dhamana na makundi badala ya wao wenyewe kutokana na tuzo zilizoboreshwa zinazotolewa na mikakati ya hali ya juu ya MEV. Kutenganisha ujenzi wa kitalu na pendekezo la kitalu inamaanisha kwamba MEV iliyotolewa itasambazwa kwa wathibitishaji wengi zaidi badala ya kuwekwa kati na mtafutaji wa MEV mwenye ufanisi zaidi. Wakati huo huo, kuruhusu wajenga kizuizi maalum kuwepo kunaondoa mzigo wa ujenzi wa kitalu kutoka kwa watu binafsi, na pia inazuia watu binafsi kujiibia MEV wenyewe, huku ikiongeza idadi ya wathibitishaji binafsi, huru ambao wanaweza kuangalia kuwa vitalu ni vya uaminifu. Dhana muhimu ni "ulinganifu usio sawa wa mthibitishaji-mhakiki" ambayo inarejelea wazo kwamba uzalishaji wa kitalu uliowekwa kati ni sawa mradi tu kuna mtandao thabiti na uliogatuliwa kwa kiwango cha juu wa wathibitishaji wenye uwezo wa kuthibitisha kuwa vitalu ni vya uaminifu. Ugatuzi ni njia, sio lengo la mwisho - tunachotaka ni vitalu vya uaminifu.
</ExpandableCard>

## PBS na danksharding {#pbs-and-danksharding}

Danksharding ni njia ambayo Ethereum itaongeza uwezo wake kufikia miamala >100,000 kwa sekunde na kupunguza ada kwa watumiaji wa rollup. Inategemea PBS kwa sababu inaongeza mzigo wa kazi kwa wajenga kizuizi, ambao watalazimika kushughulikia kiasi kikubwa zaidi cha data za blobu katika kila sloti. Hili huenda likahitaji wajenzi maalum ambao wanaweza kutenga vifaa vikubwa vya kutosha kwa kazi hiyo. Hata hivyo, katika hali ya sasa ujenzi wa kitalu unaweza kuzidi kuwekwa kati kwa waendeshaji wa kisasa na wenye nguvu zaidi hata hivyo kutokana na uchimbaji wa MEV. Utengano wa mpendekezaji na mjengaji ni njia ya kukubaliana na ukweli huu na kuzuia usilete nguvu ya kuweka kati kwenye uthibitishaji wa kitalu (sehemu muhimu) au usambazaji wa tuzo za uwekaji dhamana. Faida kubwa ya ziada ni kwamba wajenga kizuizi maalum pia wako tayari na wana uwezo wa kuchukua kazi ya ziada ya data ambayo danksharding inahitaji.

## Maendeleo ya sasa {#current-progress}

Utengano wa mpendekezaji na mjengaji uliowekwa rasmi (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) unaleta utengano huu kwenye itifaki. Ni kipengele kikuu cha [uboreshaji wa Glamsterdam](/roadmap/glamsterdam/#epbs). Tazama [ukurasa wa Glamsterdam](/roadmap/glamsterdam/) kwa ratiba ya sasa ya mtandao wa majaribio na Mtandao Mkuu.

## Usomaji Zaidi {#further-reading}

- [Hali ya utafiti: upinzani wa udhibiti chini ya PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Miundo ya soko la ada inayofaa kwa PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS na upinzani wa udhibiti](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Orodha za ujumuishaji](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Utengano wa Mpendekezaji na Mjengaji Uliowekwa Rasmi](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Orodha za Ujumuishaji Zinazolazimishwa na Chaguo la Mchepuo (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
