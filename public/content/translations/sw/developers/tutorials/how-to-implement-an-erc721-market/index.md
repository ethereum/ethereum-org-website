---
title: Jinsi ya kutekeleza soko la ERC-721
description: Jinsi ya kuweka bidhaa zilizofanywa kuwa tokeni kwa ajili ya kuuzwa kwenye ubao wa matangazo uliogatuliwa
author: "Alberto Cuesta Cañada"
tags: ["mikataba mahiri", "erc-721", "Solidity", "tokeni"]
skill: intermediate
breadcrumb: Soko la ERC-721
lang: sw
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

Katika makala haya, nitakuonyesha jinsi ya kuandika kodi ya Craigslist kwa ajili ya mnyororo wa vitalu wa Ethereum.

Kabla ya Gumtree, Ebay na Craigslist, mbao za matangazo zilikuwa zimetengenezwa zaidi kwa gome la mti au karatasi. Kulikuwa na mbao za matangazo kwenye korido za shule, magazeti, taa za barabarani, na mbele ya maduka.

Yote hayo yalibadilika na ujio wa intaneti. Idadi ya watu ambao wangeweza kuona ubao maalum wa matangazo iliongezeka kwa viwango vikubwa sana. Pamoja na hayo, masoko yanayowakilishwa yalikuwa na ufanisi zaidi na kukua hadi kufikia ukubwa wa kimataifa. Ebay ni biashara kubwa ambayo asili yake inatokana na mbao hizi za matangazo za kimaumbile.

Pamoja na mnyororo wa vitalu masoko haya yanatarajiwa kubadilika kwa mara nyingine tena, hebu nikuonyeshe jinsi gani.

## Uchumaji wa Mapato {#monetization}

Muundo wa biashara wa ubao wa matangazo wa mnyororo wa vitalu wa umma utahitaji kuwa tofauti na ule wa Ebay na kampuni nyingine.

Kwanza, kuna [mtazamo wa ugatuzi](/developers/docs/web2-vs-web3/). Mifumo iliyopo inahitaji kudumisha seva zao wenyewe. Mfumo uliogatuliwa hudumishwa na watumiaji wake, hivyo gharama ya kuendesha mfumo mkuu inashuka hadi sifuri kwa mmiliki wa mfumo.

Kisha kuna upande wa mbele (front end), tovuti au kiolesura kinachotoa ufikiaji wa mfumo. Hapa kuna chaguzi nyingi. Wamiliki wa mfumo wanaweza kuzuia ufikiaji na kulazimisha kila mtu kutumia kiolesura chao, na kutoza ada. Wamiliki wa mfumo wanaweza pia kuamua kufungua ufikiaji (Nguvu kwa Watu!) na kuruhusu mtu yeyote kujenga violesura kwenye mfumo. Au wamiliki wanaweza kuamua mbinu yoyote katikati ya pande hizo mbili.

_Viongozi wa biashara wenye maono zaidi yangu watajua jinsi ya kuchuma mapato kutokana na hili. Ninachokiona tu ni kwamba hii ni tofauti na hali ilivyo sasa na pengine inaleta faida._

Zaidi ya hayo, kuna mtazamo wa uendeshaji wa kiotomatiki na malipo. Baadhi ya vitu vinaweza [kufanywa kuwa tokeni kwa ufanisi](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) na kuuzwa kwenye ubao wa matangazo. Rasilimali zilizofanywa kuwa tokeni huhamishwa kwa urahisi katika mnyororo wa vitalu. Njia ngumu sana za malipo zinaweza kutekelezwa kwa urahisi katika mnyororo wa vitalu.

Ninahisi tu fursa ya biashara hapa. Ubao wa matangazo usio na seva za kuendesha (kila mtumiaji analipia gesi kwa miamala yake mwenyewe) unaweza kutekelezwa kwa urahisi, huku njia ngumu za malipo zikijumuishwa katika kila muamala. Nina uhakika mtu atakuja na wazo kuhusu nini cha kutumia kwa ajili ya hili.

Nina furaha tu kuijenga. Hebu tuangalie kodi.

## Utekelezaji {#implementation}

Kodi asili ya ubao huu wa matangazo inapatikana katika hazina ya [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). Hazina hiyo haidumishwi tena: inalenga Solidity 0.6 na haikusanyiki dhidi ya Mikataba ya OpenZeppelin ya sasa. Tumia vijisehemu vya kodi katika mafunzo haya kama rejeleo badala yake. Zimesasishwa kwa ajili ya Solidity 0.8 na [Mikataba ya OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/) v5, na zikiwekwa pamoja zinaunda mkataba kamili. Fahamu kuwa kodi haijakaguliwa na unahitaji kufanya uchunguzi wako mwenyewe kabla ya kuruhusu pesa kuingia ndani yake.

Mkataba unaanza na uingizaji wake (imports), tukio la kuweka logi ya mabadiliko ya hali ya biashara, na marejeleo ya tokeni mbili inazofanya nazo kazi. Muundo (struct), ramani (mapping), konstrukta na vipengele (functions) katika sehemu iliyosalia ya mafunzo haya vyote vinaingia ndani ya mwili wa mkataba.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Classifieds {
  using SafeERC20 for IERC20;

  event TradeStatusChange(uint256 ad, bytes32 status);

  IERC20 currencyToken;
  IERC721 itemToken;
  uint256 tradeCounter;

  // Msimbo kutoka kwenye sehemu iliyobaki ya mafunzo haya unawekwa hapa
}
```

Misingi ya ubao huu si migumu. Matangazo yote kwenye ubao yatakuwa tu muundo (struct) wenye sehemu chache:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Wazi, Imetekelezwa, Imeghairiwa
}
```

Kwa hivyo kuna mtu anayechapisha tangazo. Bidhaa inauzwa. Bei ya bidhaa. Hali ya biashara ambayo inaweza kuwa wazi, imetekelezwa au imeghairiwa.

Biashara hizi zote zitawekwa kwenye ramani (mapping). Kwa sababu kila kitu katika Solidity kinaonekana kuwa ramani. Pia kwa sababu ni rahisi.

```solidity
mapping(uint256 => Trade) public trades;
```

Kutumia ramani kunamaanisha tu kwamba tunapaswa kuja na kitambulisho (id) kwa kila tangazo kabla ya kulichapisha, na tutahitaji kujua kitambulisho cha tangazo kabla ya kuweza kulifanyia kazi. Kuna njia nyingi za kushughulikia hili iwe katika mkataba mahiri au katika upande wa mbele (front-end). Tafadhali uliza ikiwa unahitaji miongozo.

Kisha inakuja swali la ni vitu gani hivyo tunavyoshughulika navyo, na ni sarafu gani hii inayotumika kulipia muamala.

Kwa bidhaa, tutaomba tu zitekeleze kiolesura cha [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721), ambacho kwa kweli ni njia tu ya kuwakilisha vitu vya ulimwengu halisi katika mnyororo wa vitalu, ingawa [inafanya kazi vizuri zaidi na rasilimali za kidijitali](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). Tutaainisha mkataba wetu wenyewe wa ERC-721 katika konstrukta, ikimaanisha kwamba rasilimali zozote katika ubao wetu wa matangazo zinahitaji kuwa zimefanywa kuwa tokeni mapema.

Kwa malipo, tutafanya kitu sawa. Miradi mingi ya mnyororo wa vitalu hufafanua sarafu-fiche yao wenyewe ya [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20). Baadhi ya wengine wanapendelea kutumia iliyo maarufu kama DAI. Katika ubao huu wa matangazo, unahitaji tu kuamua wakati wa ujenzi sarafu yako itakuwa nini. Rahisi.

Sio kila tokeni ya ERC-20 inarudisha nyuma (reverts) wakati hamisho linaposhindwa. Baadhi hurudisha `false` badala yake, na mkataba unaopuuza thamani hiyo inayorudishwa unaweza kukabidhi bidhaa bila kulipwa. Ndiyo maana mkataba unatumia kanga (wrapper) ya OpenZeppelin ya [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20), ambayo inarudisha nyuma kwenye hamisho lolote lililoshindwa.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Tunakaribia kufika. Tuna matangazo, bidhaa za biashara na sarafu kwa ajili ya malipo. Kutengeneza tangazo kunamaanisha kuweka bidhaa kwenye akaunti ya dhamana (escrow) ili kuonyesha kwamba unayo na kwamba hujaichapisha mara mbili, labda kwenye ubao tofauti.

Kodi iliyo hapa chini inafanya hivyo haswa. Inaweka bidhaa kwenye dhamana, inaunda tangazo, inafanya usimamizi fulani. Ili hamisho kwenye dhamana lifanikiwe, muuzaji lazima kwanza aruhusu mkataba wa `Classifieds` kuhamisha bidhaa, kwa kuita `approve(classifiedsAddress, itemId)` (au `setApprovalForAll`) kwenye mkataba wa ERC-721.

```solidity
function openTrade(uint256 _item, uint256 _price)
  public
{
  itemToken.transferFrom(msg.sender, address(this), _item);
  trades[tradeCounter] = Trade({
    poster: msg.sender,
    item: _item,
    price: _price,
    status: "Open"
  });
  tradeCounter += 1;
  emit TradeStatusChange(tradeCounter - 1, "Open");
}
```

Kukubali biashara kunamaanisha kuchagua tangazo (biashara), kulipa bei, kupokea bidhaa. Kodi iliyo hapa chini inarejesha biashara. Inakagua kama inapatikana. Inasasisha tangazo. Inalipia bidhaa. Inarejesha bidhaa. Tangazo linawekwa alama kuwa limetekelezwa kabla ya tokeni zozote kusonga, kwa hivyo tokeni inayoita tena kwenye mkataba haiwezi kutekeleza biashara hiyo hiyo mara mbili. Kabla ya kuita `executeTrade`, mnunuzi lazima aruhusu (`approve`) mkataba wa `Classifieds` kutumia angalau `price` ya tokeni ya sarafu.

```solidity
function executeTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Executed";
  currencyToken.safeTransferFrom(msg.sender, trade.poster, trade.price);
  itemToken.transferFrom(address(this), msg.sender, trade.item);
  emit TradeStatusChange(_trade, "Executed");
}
```

Hatimaye, tuna chaguo kwa wauzaji kujiondoa kwenye biashara kabla ya mnunuzi kuikubali. Katika baadhi ya miundo, matangazo yangekuwa hewani kwa muda fulani kabla ya kuisha muda wake. Chaguo ni lako, kulingana na muundo wa soko lako.

Kodi inafanana sana na ile inayotumika kutekeleza biashara, isipokuwa tu hakuna sarafu inayobadilishana mikono na bidhaa inarudi kwa mchapishaji wa tangazo.

```solidity
function cancelTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(
    msg.sender == trade.poster,
    "Trade can be cancelled only by poster."
  );
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Cancelled";
  itemToken.transferFrom(address(this), trade.poster, trade.item);
  emit TradeStatusChange(_trade, "Cancelled");
}
```

Ndiyo hivyo. Umefika mwisho wa utekelezaji. Inashangaza sana jinsi baadhi ya dhana za biashara zilivyo fupi zinapoelezwa katika kodi, na hii ni mojawapo ya kesi hizo. Zikiwekwa pamoja, vijisehemu vya kodi hapo juu ni mkataba kamili.

## Hitimisho {#conclusion}

Mbao za matangazo ni muundo wa kawaida wa soko uliokua kwa kiasi kikubwa na ujio wa intaneti, na kuwa muundo wa biashara maarufu sana wenye washindi wachache wanaohodhi soko.

Mbao za matangazo pia hutokea kuwa zana rahisi kunakili katika mazingira ya mnyororo wa vitalu, zikiwa na vipengele maalum sana ambavyo vitafanya iwezekane kutoa changamoto kwa makampuni makubwa yaliyopo.

Katika makala haya, nilijaribu kuunganisha uhalisia wa biashara wa ubao wa matangazo na utekelezaji wa kiteknolojia. Maarifa haya yanapaswa kukusaidia kuunda maono na ramani ya njia ya utekelezaji ikiwa una ujuzi sahihi.

Kama kawaida, ikiwa uko tayari kujenga chochote cha kufurahisha na ungependa kupata ushauri, tafadhali [niandikie ujumbe](https://github.com/alcueca)! Siku zote nina furaha kusaidia.
