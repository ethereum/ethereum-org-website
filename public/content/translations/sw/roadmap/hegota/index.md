---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá ni uboreshaji wa Ethereum uliopangwa baada ya Glamsterdam. Jifunze kuhusu miamala ya fremu, ambayo inaruhusu akaunti kutumia aina mpya za sahihi, na mabadiliko mengine yaliyopangwa hadi sasa."
lang: sw
template: upgrade
---

Hegotá ni uboreshaji wa mtandao wa [Ethereum](/) unaotarajiwa kufuata [Glamsterdam](/roadmap/glamsterdam/). Imepewa jina kutokana na mchanganyiko wa "Bogotá" (uboreshaji wa tabaka la utekelezaji, uliopewa jina la eneo la awali la Devcon) na "Heze" (uboreshaji wa tabaka la mwafaka, uliopewa jina la nyota).

Hegotá iko katika mipango ya awali. Mabadiliko manne yamepangwa kujumuishwa hadi sasa, yakiongozwa na miamala ya fremu, lakini upeo kamili na tarehe za uanzishaji hazijaamuliwa.

Katika [sasisho la Desemba 8](https://blog.ethereum.org/2026/12/08/pqai-2), Taasisi ya Ethereum ilisema inapendelea kulenga robo ya kwanza ya 2027 kwa Hegotá kwenye Mtandao Mkuu, ili kuleta ulinzi wa baada ya kwanta kwenye tabaka la utekelezaji la Ethereum. Pendekezo tofauti la ulinzi wa baada ya kwanta kwenye tabaka la mwafaka katika robo hiyo hiyo bado linatengenezwa. Haya ni malengo, sio tarehe zilizothibitishwa za uanzishaji.

## Miamala ya fremu {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Miamala ya fremu (EIP-8141) inaruhusu [akaunti](/glossary/#account) kujiamulia yenyewe kile kinachohesabika kama muamala halali, badala ya itifaki kusisitiza juu ya mfumo mmoja uliowekwa wa sahihi.

Leo hii kila muamala unaruhusiwa kwa njia sawa: sahihi moja, kutoka kwa ufunguo mmoja. [Akaunti za mikataba mahiri](/roadmap/account-abstraction/) hutatua hilo kwa kupitisha miamala kupitia miundombinu ya ziada, ambayo inagharimu gesi na kuongeza sehemu zinazosonga ambazo zinaweza kufeli.

Muamala wa fremu unahamisha ukaguzi kwenye akaunti yenyewe. Akaunti inaendesha mantiki yake ya uthibitishaji, kwa hivyo uwezo ambao kwa sasa unahitaji miundombinu hiyo ya ziada — urejeshaji wa kijamii, vikomo vya matumizi, kuhitaji idhini kadhaa, kuruhusu mtu mwingine kulipia gesi — unakuwa mambo ambayo itifaki inasaidia moja kwa moja.

Kwa sababu akaunti inachagua sheria zake yenyewe, inaweza pia kuchagua mfumo wa sahihi ambao kompyuta ya kwanta isingeweza kuvunja. Hiyo inafanya hii kuwa hatua kuelekea [upinzani wa kwanta](/roadmap/security/#quantum-resistance) pamoja na pochi bora zaidi.

## Mabadiliko mengine yaliyopangwa {#other-scheduled-changes}

- **Usajili wa ufunguo wa baada ya kwanta (EIP-8483)**: Inaruhusu [wathibitishaji](/glossary/#validator) na wajenga kizuizi kusajili ufunguo wa umma unaokinza kwanta kabla ya mabadiliko ya baadaye kwenda kwenye sahihi za baada ya kwanta. Kusajili ufunguo hakuanzishi chochote peke yake.
- **Hakuna wathibitishaji wapya wa 0x00 (EIP-8365)**: Inazuia wathibitishaji wapya kuundwa na [vitambulisho vya uondoaji](/staking/withdrawals/) asili vya `0x00`. Baada ya uboreshaji, amana ambayo ingeunda mmoja haiundi mthibitishaji, na wasanidi wakuu [walikubaliana kwamba ETH yake itachomwa](https://forkcast.org/calls/acdc/193/). Wathibitishaji waliopo wa `0x00` wanaendelea kufanya kazi na bado wanaweza kusasisha vitambulisho vyao.
- **Usafishaji wa Mnyororo wa Beacon (EIP-8015)**: Inaondoa amana za zamani na nyanja za `eth1data` kutoka kwenye Mnyororo wa Beacon ambazo hazihitajiki tena tangu amana zihamie kwenye itifaki katika [Pectra](/roadmap/pectra/).

## Nini kingine kipo kwenye Hegotá {#scope}

Upeo kamili haujaamuliwa bado. Wasanidi wakuu [wanalenga kuukamilisha mnamo Desemba 2026](https://forkcast.org/calls/acde/250/). Tazama rasilimali hapa chini kwa hali ya kila pendekezo.

Mapendekezo yanayofikiriwa kwa sasa kujumuishwa ni pamoja na EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 na EIP-8360. Kufikiriwa kunamaanisha timu za wateja zinatathmini pendekezo, sio kwamba litatolewa kwenye Hegotá.

## FOCIL {#focil}

Orodha za ujumuishaji zinazolazimishwa na chaguo la mchepuo (FOCIL, au EIP-7805) zilipendekezwa kama kivutio kikuu cha tabaka la mwafaka la Hegotá. Wasanidi wakuu [walikataa FOCIL kwa Hegotá mnamo Desemba 10, 2026](https://forkcast.org/calls/acdc/193/) baada ya watetezi wake kuondoa uungaji mkono wao, kwa hivyo sio sehemu tena ya uboreshaji huu.

FOCIL inahusu [upinzani dhidi ya udhibiti](/roadmap/security/#censorship-resistance): kuhakikisha kwamba muamala halali unaingia kwenye kitalu hata kama watu wanaojenga vitalu wangependelea kuuacha nje. Ingesambaza uamuzi huo kwa wathibitishaji wengi. Kamati ingependekeza orodha ya miamala ambayo inapaswa kujumuishwa, na sheria za itifaki zingemlazimu mjenga kizuizi kuheshimu orodha hizo.

## Kusoma zaidi {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — hali ya moja kwa moja ya kila pendekezo
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Uainishaji wa kiufundi wa EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Uainishaji wa kiufundi wa EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Uainishaji wa kiufundi wa EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Ramani ya njia ya Ethereum](/roadmap/)
