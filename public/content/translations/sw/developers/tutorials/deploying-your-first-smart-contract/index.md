---
title: Kusambaza mkataba mahiri wako wa kwanza
description: Utangulizi wa kusambaza mkataba mahiri wako wa kwanza kwenye mnyororo wa vitalu wa Ethereum ulioigwa katika Remix
author: "jdourlens"
tags: ["mikataba mahiri", "Remix", "Solidity", "kusambaza"]
skill: beginner
breadcrumb: Sambaza mkataba wa kwanza
lang: sw
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Nadhani una furaha kama sisi [kusambaza](/developers/docs/smart-contracts/deploying/) na kuingiliana na [mkataba mahiri](/developers/docs/smart-contracts/) wako wa kwanza kwenye mnyororo wa vitalu wa Ethereum.

Usiwe na wasiwasi, kwa kuwa ni mkataba mahiri wetu wa kwanza, tutausambaza kwenye mnyororo wa vitalu ulioigwa unaofanya kazi ndani ya kivinjari chako, kwa hivyo haikugharimu chochote kuusambaza na kucheza nao kadri unavyotaka. Sio [mtandao](/developers/docs/networks/) halisi: hakuna unachofanya hapo kinachoshirikiwa na mtu mwingine yeyote.

## Kuandika mkataba wetu {#writing-our-contract}

Hatua ya kwanza ni [kutembelea Remix](https://remix.ethereum.org/) na kuunda faili mpya. Kwenye sehemu ya juu kushoto ya kiolesura cha Remix ongeza faili mpya na uweke jina la faili unalotaka.

![Kuongeza faili mpya katika kiolesura cha Remix](./remix.png)

Katika faili mpya, tutabandika msimbo ufuatao.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Kibadilika cha umma cha aina ya unsigned int kuhifadhi idadi ya hesabu
    uint256 public count = 0;

    // Kazi inayoongeza kihesabio chetu
    function increment() public {
        count += 1;
    }

    // getter isiyo ya lazima kupata thamani ya hesabu
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Ikiwa umezoea upangaji programu unaweza kukisia kwa urahisi kile programu hii inafanya. Hapa kuna maelezo mstari kwa mstari:

- Mstari wa 4: Tunafafanua mkataba wenye jina `Counter`.
- Mstari wa 7: Mkataba wetu unahifadhi nambari kamili moja isiyo na saini inayoitwa `count` kuanzia 0.
- Mstari wa 10: Kazi ya kwanza itabadilisha hali ya mkataba na `increment()` kigezo chetu cha `count`.
- Mstari wa 15: Kazi ya pili ni kipataji tu ili kuweza kusoma thamani ya kigezo cha `count` nje ya mkataba mahiri. Kumbuka kwamba, kwa kuwa tulifafanua kigezo chetu cha `count` kama cha umma hii sio lazima lakini inaonyeshwa kama mfano.

Hii ndiyo yote kwa mkataba mahiri wetu wa kwanza rahisi. Kama unavyoweza kujua, inaonekana kama darasa kutoka kwa lugha za OOP (Object-Oriented Programming) kama Java au C++. Sasa ni wakati wa kucheza na mkataba wetu.

## Kusambaza mkataba wetu {#deploying-our-contract}

Kwa kuwa tumeandika mkataba mahiri wetu wa kwanza kabisa, sasa tutausambaza kwenye mnyororo wa vitalu ili kuweza kucheza nao.

[Kusambaza mkataba mahiri kwenye mnyororo wa vitalu](/developers/docs/smart-contracts/deploying/) kwa kweli ni kutuma tu muamala ulio na msimbo wa mkataba mahiri uliokusanywa bila kubainisha wapokeaji wowote.

Kwanza [tutakusanya mkataba](/developers/docs/smart-contracts/compiling/) kwa kubofya ikoni ya kukusanya upande wa kushoto:

![Ikoni ya kukusanya katika upau wa zana wa Remix](./remix-compile-button.png)

Kisha bofya kitufe cha kukusanya:

![Kitufe cha kukusanya katika kikusanyaji cha Solidity cha Remix](./remix-compile.png)

Unaweza kuchagua chaguo la "Kusanya kiotomatiki" (Auto compile) ili mkataba uwe unakusanywa kila wakati unapohifadhi maudhui kwenye kihariri cha maandishi.

Kisha nenda kwenye skrini ya "sambaza na uendeshe miamala" (deploy and run transactions):

![Ikoni ya kusambaza katika upau wa zana wa Remix](./remix-deploy.png)

Mara tu unapokuwa kwenye skrini ya "sambaza na uendeshe miamala", hakikisha mara mbili kwamba jina la mkataba wako linaonekana na ubofye Sambaza (Deploy). Kama unavyoweza kuona juu ya paneli, mazingira ya sasa ni "Remix VM" (ikifuatiwa na jina la uboreshaji wa mtandao, kwa mfano "Remix VM (Fusaka)"). Hiyo inamaanisha tutasambaza na kuingiliana na mkataba mahiri wetu kwenye mnyororo wa vitalu ulioigwa katika kivinjari chako, ili kuweza kujaribu haraka na bila ada yoyote. Ili kusambaza kwenye mtandao halisi, kama vile mtandao wa majaribio, ungechagua mazingira tofauti, kwa mfano mkoba wa kivinjari.

![Kitufe cha kusambaza katika kikusanyaji cha Solidity cha Remix](./remix-deploy-button.png)

Mara tu unapobofya kitufe cha "Sambaza", utaona mkataba wako ukionekana chini. Bofya mshale upande wa kushoto ili kuupanua ili tuone maudhui ya mkataba wetu. Hiki ni kigezo chetu cha `count`, kazi yetu ya `increment()` na kipataji cha `getCount()`.

Ikiwa utabofya kitufe cha `count` au `getCount`, kwa kweli itarejesha maudhui ya kigezo cha `count` cha mkataba na kuyaonyesha. Kwa kuwa hatujaita kazi ya `increment` bado, inapaswa kuonyesha 0.

![Kitufe cha kazi katika kikusanyaji cha Solidity cha Remix](./remix-function-button.png)

Sasa tuite kazi ya `increment` kwa kubofya kitufe. Utaona logi za miamala inayofanywa zikionekana chini ya dirisha. Utaona kwamba logi ni tofauti unapobonyeza kitufe ili kurejesha data badala ya kitufe cha `increment`. Ni kwa sababu kusoma data kwenye mnyororo wa vitalu hakuhitaji miamala yoyote (kuandika) au ada. Kwa sababu kurekebisha tu hali ya mnyororo wa vitalu kunahitaji kufanya muamala:

![Logi ya miamala](./transaction-log.png)

Baada ya kubonyeza kitufe cha kuongeza ambacho kitazalisha muamala wa kuita kazi yetu ya `increment()` ikiwa tutabofya tena kwenye vitufe vya count au getCount tutasoma hali iliyosasishwa hivi karibuni ya mkataba mahiri wetu huku kigezo cha count kikiwa kikubwa kuliko 0.

![Hali iliyosasishwa hivi karibuni ya mkataba mahiri](./updated-state.png)

Katika mafunzo yajayo, tutashughulikia [jinsi unavyoweza kuongeza matukio kwenye mikataba mahiri yako](/developers/tutorials/logging-events-smart-contracts/). Kuweka logi za matukio ni njia rahisi ya kutatua mkataba mahiri wako na kuelewa kinachotokea wakati wa kuita kazi.
