---
title: Mwongozo wa zana za usalama za mkataba mahiri
description: Muhtasari wa mbinu tatu tofauti za majaribio na uchanganuzi wa programu
author: "Trailofbits"
lang: sw
tags: ["Solidity", "mikataba mahiri", "usalama"]
skill: intermediate
breadcrumb: Zana za usalama
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

Tutatumia mbinu tatu tofauti za majaribio na uchanganuzi wa programu:

- **Uchanganuzi tuli (Static analysis) ukitumia [Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/).** Njia zote za programu zinakadiriwa na kuchanganuliwa kwa wakati mmoja, kupitia mawasilisho tofauti ya programu (k.m., control-flow-graph)
- **Fuzzing ukitumia [Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)** (au [Medusa](https://github.com/crytic/medusa), fuzzer mpya zaidi kutoka kwa timu hiyo hiyo). Msimbo unatekelezwa kwa uzalishaji wa miamala wa kubahatisha (pseudo-random). Fuzzer itajaribu kupata mfuatano wa miamala ili kukiuka sifa fulani.
- **Utekelezaji wa kiishara (Symbolic execution) ukitumia [hevm](https://hevm.dev/).** Mbinu ya uthibitishaji rasmi, ambayo hutafsiri kila njia ya utekelezaji kuwa fomula ya hisabati, ambapo vizuizi vinaweza kukaguliwa. hevm inaweza kuendesha majaribio ya Foundry kiishara, na Echidna inaitumia kwa `verification` [hali yake ya majaribio](https://github.com/crytic/echidna#testing-modes).

Kila mbinu ina faida na hasara, na itakuwa muhimu katika [matukio mahususi](#determining-security-properties):

| Mbinu | Zana | Matumizi | Kasi | Hitilafu zilizokosekana | Kengele za Uongo |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| Uchanganuzi Tuli | Slither | CLI na hati | sekunde | wastani | chini |
| Fuzzing | Echidna | Sifa za Solidity | dakika | chini | hakuna |
| Utekelezaji wa Kiishara | hevm | Sifa na majaribio ya Solidity | saa | hakuna\* | hakuna |

\* ikiwa njia zote zitachunguzwa bila kuisha kwa muda (timeout)

**Slither** huchanganua mikataba ndani ya sekunde chache, hata hivyo, uchanganuzi tuli unaweza kusababisha kengele za uongo na hautafaa sana kwa ukaguzi changamano (k.m., ukaguzi wa hesabu). Endesha Slither kupitia CLI kwa ufikiaji wa haraka wa vitambuzi vilivyojengewa ndani au kupitia API kwa ukaguzi uliobainishwa na mtumiaji.

**Echidna** inahitaji kuendeshwa kwa dakika kadhaa na itatoa tu matokeo chanya ya kweli. Echidna hukagua sifa za usalama zilizotolewa na mtumiaji, zilizoandikwa katika Solidity. Inaweza kukosa hitilafu kwa kuwa inategemea uchunguzi wa kubahatisha.

**Utekelezaji wa kiishara** ukitumia hevm hufanya uchanganuzi wa "kina zaidi". Kama Echidna, hukagua sifa zilizotolewa na mtumiaji. Itahitaji muda zaidi kuendeshwa, na msimbo changamano unaweza kuifanya iishe muda au kurudisha matokeo yasiyoeleweka, lakini inapokamilika inaweza kuthibitisha uhalali wa sifa na haitaripoti kengele za uongo. [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html) iliyojengewa ndani ya kikusanyaji cha Solidity ni chaguo jingine la uthibitishaji rasmi kwa kukagua taarifa za `assert`.

## Mtiririko wa kazi uliopendekezwa {#suggested-workflow}

Anza na vitambuzi vilivyojengewa ndani vya Slither ili kuhakikisha kuwa hakuna hitilafu rahisi zilizopo sasa au zitakazoletwa baadaye. Tumia Slither kukagua sifa zinazohusiana na urithi, utegemezi wa vigezo, na masuala ya kimuundo. Kadiri msingi wa msimbo unavyokua, tumia Echidna kujaribu sifa changamano zaidi za mashine ya hali. Tembelea tena Slither ili kuunda ukaguzi maalum kwa ajili ya ulinzi usioweza kupatikana kutoka kwa Solidity, kama vile kulinda dhidi ya utendakazi unaofutwa (overridden). Hatimaye, tumia utekelezaji wa kiishara kufanya uthibitishaji unaolengwa wa sifa muhimu za usalama, k.m., shughuli za hesabu.

- Tumia CLI ya Slither kupata masuala ya kawaida
- Tumia Echidna kujaribu sifa za usalama za kiwango cha juu za mkataba wako
- Tumia Slither kuandika ukaguzi tuli maalum
- Tumia hevm mara tu unapotaka uhakikisho wa kina wa sifa muhimu za usalama

**Dokezo kuhusu majaribio ya kitengo**. Majaribio ya kitengo ni muhimu ili kuunda programu ya ubora wa juu. Hata hivyo, mbinu hizi si bora zaidi kupata dosari za usalama. Kwa kawaida hutumiwa kujaribu tabia chanya za msimbo (yaani, msimbo hufanya kazi kama inavyotarajiwa katika muktadha wa kawaida), huku dosari za usalama zikielekea kukaa katika hali zisizo za kawaida ambazo wasanidi hawakuzingatia. Katika utafiti wetu wa makumi ya hakiki za usalama za mkataba mahiri, [ufikiaji wa majaribio ya kitengo haukuwa na athari kwa idadi au ukali wa dosari za usalama](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/) tulizopata katika msimbo wa mteja wetu.

## Kubainisha Sifa za Usalama {#determining-security-properties}

Ili kujaribu na kuthibitisha msimbo wako kwa ufanisi, lazima utambue maeneo yanayohitaji uangalizi. Kwa kuwa rasilimali zako zinazotumika kwenye usalama ni chache, kuweka upeo wa sehemu dhaifu au zenye thamani ya juu za msingi wa msimbo wako ni muhimu ili kuboresha juhudi zako. Uundaji wa kielelezo cha tishio unaweza kusaidia. Fikiria kukagua:

- [Tathmini za Haraka za Hatari](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html) (mbinu yetu tunayopendelea wakati muda ni mfupi)
- [Mwongozo wa Uundaji wa Kielelezo cha Tishio la Mfumo Unaozingatia Data](https://csrc.nist.gov/pubs/sp/800/154/ipd) (inayojulikana pia kama NIST 800-154)
- [Uundaji wa kielelezo cha tishio la Shostack](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [Matumizi ya Madai](https://blog.regehr.org/archives/1091)

### Vipengele {#components}

Kujua unachotaka kukagua pia kutakusaidia kuchagua zana sahihi.

Maeneo mapana ambayo mara nyingi yanafaa kwa mikataba mahiri ni pamoja na:

- **Mashine ya hali.** Mikataba mingi inaweza kuwakilishwa kama mashine ya hali. Fikiria kukagua kwamba (1) Hakuna hali batili inayoweza kufikiwa, (2) ikiwa hali ni halali kwamba inaweza kufikiwa, na (3) hakuna hali inayonasa mkataba.

  - Echidna (au Medusa) ni zana ya kupendelea ili kujaribu vipimo vya mashine ya hali. hevm inaweza kisha kuthibitisha mabadiliko muhimu zaidi.

- **Vidhibiti vya ufikiaji.** Ikiwa mfumo wako una watumiaji waliopewa mapendeleo (k.m., mmiliki, vidhibiti, ...) lazima uhakikishe kuwa (1) kila mtumiaji anaweza tu kufanya vitendo vilivyoidhinishwa na (2) hakuna mtumiaji anayeweza kuzuia vitendo kutoka kwa mtumiaji aliye na mapendeleo zaidi.

  - Slither, Echidna na hevm zinaweza kukagua vidhibiti sahihi vya ufikiaji. Kwa mfano, Slither inaweza kukagua kuwa utendakazi ulioidhinishwa pekee ndio unakosa kirekebishaji cha onlyOwner. Echidna na hevm ni muhimu kwa udhibiti changamano zaidi wa ufikiaji, kama vile ruhusa inayotolewa tu ikiwa mkataba utafikia hali fulani.

- **Shughuli za hesabu.** Kukagua usahihi wa shughuli za hesabu ni muhimu. Tangu Solidity 0.8.0, hesabu [hukaguliwa kwa chaguomsingi](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic) na hurudi nyuma kwenye mzidio/upungufu, lakini bado lazima ukague kila kitalu cha `unchecked` na uzingatie dosari zingine za hesabu, ikijumuisha masuala ya mzungusho, upotevu wa usahihi na dosari zinazonasa mkataba.

  - Utekelezaji wa kiishara ukitumia hevm ndio chaguo bora hapa. Echidna inaweza kutumika ikiwa hesabu iko nje ya upeo wa mtatuaji wa SMT.

- **Usahihi wa urithi.** Mikataba ya Solidity inategemea sana urithi mwingi. Makosa kama vile utendakazi wa kivuli unaokosa wito wa `super` na mpangilio wa mstari wa c3 uliotafsiriwa vibaya yanaweza kuletwa kwa urahisi.

  - Slither ni zana ya kuhakikisha ugunduzi wa masuala haya.

- **Mawasiliano ya nje.** Mikataba huwasiliana yenyewe kwa yenyewe, na baadhi ya mikataba ya nje haipaswi kuaminiwa. Kwa mfano, ikiwa mkataba wako unategemea oracles za nje, je, utabaki salama ikiwa nusu ya oracles zinazopatikana zitaathiriwa?

  - Echidna na hevm ndio chaguo bora zaidi kwa kujaribu mawasiliano ya nje na mikataba yako. Tumia mikataba ya majaribio (mock contracts) kusimama badala ya mikataba ya nje usiyoiwekea dhamana.

- **Uzingatiaji wa viwango.** Viwango vya Ethereum (k.m., ERC20) vina historia ya dosari katika muundo wao. Fahamu vikwazo vya kiwango unachojenga juu yake.
  - Slither, Echidna, na hevm zitakusaidia kugundua mikengeuko kutoka kwa kiwango fulani.

### Mwongozo wa haraka wa uteuzi wa zana {#tool-selection-cheatsheet}

| Kijenzi               | Zana                  | Mifano                                                                                                                                                                                                                         |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mashine ya hali           | Echidna, hevm          |                                                                                                                                                                                                                                  |
| Udhibiti wa ufikiaji          | Slither, Echidna, hevm | [Zoezi la 2 la Slither](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md), [Zoezi la 2 la Echidna](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| Shughuli za hesabu   | hevm, Echidna          | [Zoezi la 1 la Echidna](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md), [Mafunzo ya majaribio ya hevm Forge](https://hevm.dev/std-test-tutorial.html)                     |
| Usahihi wa urithi | Slither                | [Zoezi la 1 la Slither](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md)                                                                                                                              |
| Mawasiliano ya nje   | Echidna, hevm          |                                                                                                                                                                                                                                  |
| Uzingatiaji wa viwango    | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance)                                                                                                                                                          |

Maeneo mengine yatahitaji kukaguliwa kulingana na malengo yako, lakini maeneo haya mapana ya kuzingatia ni mwanzo mzuri kwa mfumo wowote wa mkataba mahiri.

Ukaguzi wetu wa umma una mifano ya sifa zilizothibitishwa au kujaribiwa. Fikiria kusoma sehemu za `Automated Testing and Verification` za ripoti zifuatazo ili kukagua sifa za usalama za ulimwengu halisi:

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
