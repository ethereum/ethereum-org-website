---
title: Kuongeza Uwezo wa Ethereum
description: Rollups hukusanya miamala pamoja nje ya mtandao, na kupunguza gharama kwa mtumiaji. Mablobu, yaliyoongezwa na Proto-Danksharding na kupanuliwa na PeerDAS, hufanya data ambayo rollups huweka kwenye Ethereum kuwa nafuu zaidi.
lang: sw
image: /images/roadmap/roadmap-transactions.png
alt: "Ramani ya njia ya Ethereum"
template: roadmap
---

Uwezo wa Ethereum huongezwa kwa kutumia [matabaka ya 2](/layer-2/learn/#how-does-layer-2-work) (pia hujulikana kama rollups), ambayo hukusanya miamala pamoja na kutuma matokeo kwenye Ethereum. Rollups tayari hufanya miamala kuwa nafuu zaidi kuliko kwenye Mtandao Mkuu wa Ethereum, na inawezekana kuziboresha zaidi ili kupunguza gharama kwa watumiaji wa mwisho. Rollups pia hutegemea baadhi ya vijenzi vilivyowekwa kati ambavyo wasanidi wanaweza kuviondoa kadiri rollups zinavyokomaa.

## Kufanya data iwe nafuu {#making-data-cheaper}

Mikusanyiko hukusanya idadi kubwa ya miamala, kuitekeleza na kuwasilisha matokeo kwenye Ethereum. Hii inazalisha data nyingi ambayo inahitaji kupatikana wazi ili mtu yeyote aweze kujitekelezea miamala na kuthibitisha kuwa mwendeshaji wa rollup alikuwa mwaminifu. Ikiwa mtu atapata tofauti, anaweza kuibua changamoto.

### Proto-Danksharding {#proto-danksharding}

Data ya rollup kihistoria imekuwa ikihifadhiwa kwenye Ethereum kwa kudumu, jambo ambalo ni ghali. Zaidi ya 90% ya gharama ya muamala ambayo watumiaji hulipa kwenye mikusanyiko inatokana na uhifadhi huu wa data. Ili kupunguza gharama za miamala, tunaweza kuhamisha data kwenye hifadhi mpya ya muda ya 'blobu'. Mablobu ni nafuu kwa sababu si ya kudumu; yanafutwa kutoka kwenye Ethereum mara tu yanapokuwa hayahitajiki tena. Kuhifadhi data ya rollup kwa muda mrefu inakuwa jukumu la watu wanaoihitaji, kama vile waendeshaji wa rollup, mabadilishano, huduma za kuorodhesha n.k. Kuongeza miamala ya blobu kwenye Ethereum ni sehemu ya sasisho linalojulikana kama "Proto-Danksharding".

Kwa Proto-Danksharding, inawezekana kuongeza mablobu mengi kwenye vitalu vya Ethereum. Hii inawezesha ongezeko lingine kubwa (>100x) kwa uwezo wa upitishaji wa Ethereum na kupunguza gharama za miamala.

### Danksharding {#danksharding}

Hatua ya pili ya kupanua data ya blobu ni ngumu kwa sababu inahitaji mbinu mpya za kuangalia kama data ya rollup inapatikana kwenye mtandao na inategemea [wathibitishaji](/glossary/#validator) kutenganisha majukumu yao ya ujenzi wa [kitalu](/glossary/#block) na pendekezo la kitalu. Pia inahitaji njia ya kuthibitisha kwa njia ya kificho kwamba wathibitishaji wamethibitisha vijisehemu vidogo vya data ya blobu.

Hatua hii ya pili inajulikana kama ["danksharding"](/roadmap/danksharding/). Aina ya kwanza ya [usampulishaji wa upatikanaji wa data (DAS)](/developers/docs/data-availability), ambayo inaruhusu mtandao kuthibitisha kuwa data inapatikana kwa kusampulisha kwa nasibu kilobaiti chache kwa wakati mmoja, ilianza kutumika kama [PeerDAS](/roadmap/fusaka/peerdas/) mnamo Desemba 2025. [Utengano wa mpendekezaji na mjengaji uliowekwa rasmi](/roadmap/pbs/) umepangwa kwa ajili ya Glamsterdam. Inaleta kwenye itifaki utengano ambao tayari upo nje yake kupitia MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Zaidi kuhusu danksharding</ButtonLink>

## Kugawa madaraka ya mikusanyiko {#decentralizing-rollups}

[Mikusanyiko](/layer-2) tayari inaongeza uwezo wa Ethereum. [Mfumo ikolojia tajiri wa miradi ya rollup](https://ethbeat.org/layer2s/tvs) unawawezesha watumiaji kufanya miamala haraka na kwa bei nafuu, kukiwa na anuwai ya hakikisho la usalama. Hata hivyo, mikusanyiko imeanzishwa kwa kutumia mipangaji iliyowekwa kati (kompyuta zinazofanya uchakataji wote wa miamala na ujumuishaji kabla ya kuiwasilisha kwenye Ethereum). Hii iko hatarini kudhibitiwa, kwa sababu waendeshaji wa mpangaji wanaweza kuwekewa vikwazo, kuhongwa au kuathiriwa kwa njia nyingine. Wakati huo huo, [mikusanyiko inatofautiana](https://ethbeat.org/layer2s/summary) katika jinsi inavyothibitisha data inayoingia. Njia bora ni kwa "wathibitishaji" kuwasilisha [uthibitisho wa ulaghai](/glossary/#fraud-proof) au uthibitisho wa uhalali, lakini si mikusanyiko yote imefikia hapo bado. Hata ile mikusanyiko inayotumia uthibitisho wa uhalali/ulaghai hutumia kundi dogo la wathibitishaji wanaojulikana. Kwa hivyo, hatua muhimu inayofuata katika kuongeza uwezo wa Ethereum ni kusambaza jukumu la kuendesha mipangaji na wathibitishaji kwa watu wengi zaidi.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Zaidi kuhusu mikusanyiko</ButtonLink>

## Kuongeza Uwezo wa Mtandao Mkuu wa Ethereum kwa zkEVM {#zkevm}

Mikusanyiko sio njia pekee ya kuongeza uwezo. Leo kila [mthibitishaji](/glossary/#validator) hutekeleza upya kila muamala katika kila kitalu, jambo ambalo linazuia kiasi ambacho Mtandao Mkuu wa Ethereum unaweza kuchakata bila kuongeza mahitaji ya maunzi. Kwa zkEVM, mthibitishaji mmoja hutekeleza kitalu na kuzalisha [uthibitisho wa maarifa-sifuri](/zero-knowledge-proofs/) kwamba utekelezaji ulikuwa sahihi, na wathibitishaji hukagua uthibitisho huo badala yake. Kukagua uthibitisho ni nafuu zaidi kuliko kutekeleza upya, kwa hivyo Mtandao Mkuu unaweza kuchakata miamala zaidi bila kuwalazimu wathibitishaji kutumia maunzi ghali.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Zaidi kuhusu zkEVM</ButtonLink>

## Maendeleo ya sasa {#current-progress}

Proto-Danksharding ilitekelezwa kwa mafanikio kama sehemu ya sasisho la mtandao la Cancun-Deneb ("Dencun") mnamo Machi 2024. Tangu utekelezaji wake, mikusanyiko imeanza kutumia hifadhi ya blobu, na kusababisha kupungua kwa gharama za miamala kwa watumiaji na mamilioni ya miamala kuchakatwa katika mablobu.

PeerDAS, aina ya kwanza ya DAS (usampulishaji wa upatikanaji wa data), ilianza kutumika pamoja na sasisho la Fusaka mnamo Desemba 3, 2025. Michepuo miwili ya kigezo-cha-blobu-pekee (BPO) kisha iliongeza uwezo wa mablobu: BPO1 mnamo Desemba 9, 2025 (lengo 10, upeo 15) na BPO2 mnamo Januari 7, 2026 (lengo 14, upeo 21). Kazi ya danksharding kamili inaendelea, na PBS (utengano wa mpendekezaji na mjengaji) iliyowekwa rasmi imepangwa kwa ajili ya [sasisho la Glamsterdam](/roadmap/glamsterdam/#epbs). Kugawa madaraka ya miundombinu ya rollup ni mchakato wa taratibu - kuna rollups nyingi tofauti ambazo zinajenga mifumo tofauti kidogo na zitagawa madaraka kikamilifu kwa viwango tofauti.

[Zaidi kuhusu sasisho la mtandao la Dencun na athari zake](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
