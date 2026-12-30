---
title: Jinsi ya kuangalia na kuondoa ukaimishaji wa EIP-7702
description: "Mwongozo wa hatua kwa hatua wa ukaimishaji wa EIP-7702: angalia ikiwa akaunti yako ya Ethereum inaendesha msimbo wa mkataba mahiri, amua ikiwa ni salama, na uiondoe."
lang: sw
---

Tangu [sasisho la Pectra](/roadmap/pectra/) mnamo Mei 2025, akaunti ya kawaida ya Ethereum inaweza kukabidhi tabia yake kwa [mkataba mahiri](/glossary/#smart-contract). Hiyo inaitwa **ukaimishaji wa EIP-7702**. Mikoba inaitumia kwa vipengele muhimu, kama vile ukusanyaji wa mafungu wa vitendo kadhaa katika muamala mmoja au kuruhusu mtu mwingine kulipia [gesi](/glossary/#gas) yako. Lakini sahihi moja inaweza pia kuupa mkataba udhibiti wa kila kitu kwenye akaunti yako.

Mwongozo huu unakuonyesha jinsi ya kuangalia ikiwa akaunti yako ina ukaimishaji, jinsi ya kuamua ikiwa ni ule unaoutarajia, na jinsi ya kuuondoa.

## Ukaimishaji ni nini hasa {#what-a-delegation-is}

Ufikirie kama mamlaka ya kisheria. Akaunti yako inahifadhi anwani yake, salio lake na ufunguo wa siri wake, lakini kila inapoitwa, au kupokea ETH, inaendesha msimbo wa mkataba ulioukaimisha.

Mambo matatu ni muhimu kuyajua mapema:

- **Unabaki palepale.** Ukaimishaji hauishi muda wake. Unabaki hadi uubadilishe au kuuondoa.
- **Unaweza kutumika kwenye mtandao zaidi ya mmoja.** Baadhi ya ukaimishaji husainiwa ili kufanya kazi kwenye kila mtandao unaotumia EIP-7702, sio tu ule uliokuwa ukiutumia.
- **Ufunguo wa siri wako bado unafanya kazi.** Kukaimisha hakukufungii nje. Ufunguo wako bado unaweza kubadilisha au kuondoa ukaimishaji, mradi tu hakuna mtu mwingine aliye nao.

## Hatua ya 1: Angalia akaunti yako {#step-1-check-your-account}

1. Tafuta anwani yako kwenye kichunguzi cha bloku, kama vile [Blockscout](https://eth.blockscout.com/) au [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) pia huorodhesha ukaimishaji kwenye mitandao mingi katika kichupo chake cha "Delegations", lakini haiwezi kuuondoa.
2. Kwenye ukurasa wa anwani, tafuta mstari unaoonyesha anwani iliyokaimishwa au "EIP-7702". Ikiwa upo, akaunti yako imekaimishwa, na jina au anwani inayoonyeshwa ni mkataba ambao akaunti yako sasa inaendesha.
3. **Rudia hili kwenye kila mtandao unaotumia**, ikiwa ni pamoja na ile ambayo salio lako ni tupu kwa sasa. Ukaimishaji huko unaweza kuchukua chochote utakachotuma baadaye. Ukaimishaji kwenye mtandao mmoja hautaonekana kwenye kichunguzi cha mtandao mwingine.

Ikiwa hakuna ukaimishaji, hakuna cha kuondoa kwenye mtandao huo.

Ikiwa hupendi kutegemea lebo za kichunguzi: msimbo wa akaunti iliyokaimishwa una urefu wa baiti 23, `0xef0100` ikifuatiwa na anwani ya baiti 20 ya mkataba inaoukaimisha. Akaunti ya kawaida isiyo na ukaimishaji haina msimbo wowote. Wasanidi wanaweza kusoma msimbo huu moja kwa moja kwa kutumia mbinu ya JSON-RPC ya [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Hatua ya 2: Amua ikiwa unautarajia {#step-2-decide-whether-you-expect-it}

Jiulize:

- **Je, uliwasha kipengele cha "akaunti janja" kwenye mkoba wako kwa kujua?** Ikiwa ndivyo, mkoba wako unapaswa kutambua mkataba uliouweka.
- **Je, kichunguzi kinaupa jina la mkoba wako?** Vichunguzi huweka lebo kwenye mikataba ya kawaida ya mikoba kwa majina. Jina linalolingana na mkoba wako ni dalili nzuri. Mkataba usio na jina au ambao haujathibitishwa sio dalili nzuri. ethereum.org pia huweka orodha fupi ya [utekelezaji unaojulikana](/roadmap/pectra/7702/#known-implementations) ambao umekaguliwa.
- **Je, tovuti ilikuomba uusaini?** Chini ya kiwango cha EIP-7702, programu hazipaswi kukuomba usaini ukaimishaji, na mikoba haipaswi kuziruhusu. Tovuti inayoomba ukaimishaji ni dalili ya hatari.

Kila ukaimishaji unahitaji sahihi ya ufunguo wa siri wako. Ikiwa hutambui mkataba na hukuuweka kupitia mkoba wako, ama ulisaini kitu bila kutambua kilikuwa nini, au mtu mwingine ana ufunguo wako. **Ikiwa huwezi kuondoa uwezekano wa pili, nenda moja kwa moja kwenye Hatua ya 4.** Kuondoa ukaimishaji hakutasaidia wakati mshambuliaji bado ana ufunguo wako.

## Hatua ya 3: Ondoa ukaimishaji {#step-3-remove-the-delegation}

Unaondoa ukaimishaji kwa kusaini mpya unaoelekeza kwenye **anwani sifuri** (`0x0000000000000000000000000000000000000000`). Hiyo inafuta msimbo wa akaunti yako na kuifanya kuwa akaunti ya kawaida tena.

1. **Tumia chaguo kwenye mkoba wako.** Baadhi ya mikoba huiita "remove delegation", "revoke" au "switch to a standard account". Ikiwa wako hautoi chaguo hilo, muulize mtoa huduma wa mkoba wako. Ondoa ukaimishaji kutoka ndani ya mkoba wako pekee: tovuti inayojitolea kufanya hivyo kwa kuomba sahihi ni utapeli.
2. **Usiongeze pesa kwenye akaunti iliyodukuliwa ili kulipa ada.** Mkataba mbaya wa mwakilishi huendeshwa kila wakati akaunti yako inapopokea ETH, kwa hivyo inaweza kuandikwa ili kuchukua ETH hiyo mara moja. Ikiwa akaunti haina ETH kwa ajili ya ada na huwezi kuongeza kwa usalama, ichukulie kama imepotea na uende kwenye Hatua ya 4.
3. **Thibitisha kuwa imefanya kazi.** Tafuta anwani yako tena. Anwani iliyokaimishwa inapaswa kuwa imeondoka.
4. **Rudia kwenye kila mtandao ulioathiriwa.**

## Hatua ya 4: Wakati kuuondoa haitoshi {#step-4-when-removing-it-isnt-enough}

Kuondoa ukaimishaji kunarekebisha tu ukaimishaji. Hamisha fedha zako kwenye **mkoba mpya wenye kirai kipya cha kurejesha** ikiwa:

- hukumbuki kusaini chochote ambacho kingeweka ukaimishaji huu,
- uliandika kirai chako cha kurejesha au ufunguo wa siri kwenye tovuti au programu yoyote,
- fedha zinaendelea kutoka kwenye akaunti yako baada ya ukaimishaji kuondolewa, au
- huwezi kuondoa ukaimishaji.

Kisha angalia akaunti yako ya zamani kwa idhini za tokeni pia, ukitumia mwongozo wetu kuhusu [jinsi ya kubatilisha ufikiaji wa mkataba mahiri](/guides/how-to-revoke-token-access/).

## Jinsi ya kuepuka hili katika siku zijazo {#how-to-avoid-this}

- **Kamwe usisaini ukaimishaji unaoombwa na tovuti.** Badala yake, tumia vipengele vya akaunti janja vya mkoba wako.
- **Soma kila ombi la sahihi.** Ikiwa mkoba wako unaonyesha mkataba usioutambua, au unasema unabadilisha msimbo wa akaunti yako, simama.
- **Tumia mkoba wa maunzi kwa kiasi chochote kikubwa.** [Miongozo ya mkoba wa maunzi](/roadmap/pectra/7702/#hardware-wallet-guidelines) ya ethereum.org inasema mikoba ya maunzi haipaswi kufichua ukaimishaji holela na inapaswa kutumia orodha ya mikataba inayoaminika ya wakaimishaji.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Unataka kujifunza zaidi?</div>
<ButtonLink href="/guides/">
Tazama miongozo yetu mingine
</ButtonLink>
</AlertContent>
</Alert>

## Maswali yanayoulizwa mara kwa mara {#frequently-asked-questions}

### Je, kuondoa ukaimishaji kunagharimu pesa? {#does-removing-a-delegation-cost-money}

Ndiyo, ada ndogo ya mtandao, kama muamala wowote. Yeyote anayetuma muamala ndiye anayeilipa.

### Je, kuondoa ukaimishaji kutaathiri tokeni zangu au NFT? {#will-removing-a-delegation-affect-my-assets}

Hapana. Rasilimali zako zinabaki kwenye akaunti yako. Unapoteza tu vipengele ambavyo mkataba uliokaimishwa ulikuwa ukitoa.

### Nimeondoa ukaimishaji. Je, bado ninahitaji kubatilisha idhini za tokeni? {#do-i-still-need-to-revoke-approvals}

Inawezekana. Ukaimishaji na idhini ya tokeni ni vitu tofauti, kwa hivyo angalia vyote viwili.

### Je, mtu anaweza kukaimisha akaunti yangu bila sahihi yangu? {#can-someone-delegate-without-my-signature}

Hapana. Kila ukaimishaji lazima usainiwe kwa ufunguo wa siri wa akaunti yako. Ikiwa utapata ambao hukuutarajia, ama ulisaini kitu bila kutambua kilikuwa nini, au ufunguo wako umefichuliwa.
