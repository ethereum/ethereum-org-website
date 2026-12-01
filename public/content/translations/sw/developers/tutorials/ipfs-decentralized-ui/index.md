---
title: IPFS kwa violesura vya mtumiaji vilivyogatuliwa
description: Mafunzo haya yanamfundisha msomaji jinsi ya kutumia IPFS kuhifadhi kiolesura cha mtumiaji kwa ajili ya dapp. Ingawa data ya programu na mantiki ya biashara imegatuliwa, bila kiolesura cha mtumiaji kinachostahimili udhibiti watumiaji wanaweza kupoteza ufikiaji wake hata hivyo.
author: Ori Pomerantz
tags:
  - ipfs
  - dapps
  - sehemu ya mbele
skill: beginner
breadcrumb: IPFS kwa violesura vya dapp
lang: sw
published: 2024-06-29
---

Umeandika dapp mpya ya kushangaza. Umeandika hata [kiolesura cha mtumiaji](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) kwa ajili yake. Lakini sasa unaogopa kwamba mtu atajaribu kuidhibiti kwa kuangusha kiolesura chako cha mtumiaji, ambacho ni seva moja tu kwenye wingu. Katika mafunzo haya unajifunza jinsi ya kuepuka udhibiti kwa kuweka kiolesura chako cha mtumiaji kwenye **[interplanetary file system (IPFS)](https://docs.ipfs.tech/)** ili mtu yeyote anayevutiwa aweze kuibandika kwenye seva kwa ufikiaji wa baadaye.

Unaweza kutumia huduma ya upangishaji ya wahusika wengine kufanya kazi yote. Mafunzo haya ni kwa watu wanaotaka kufanya vya kutosha kuelewa wanachofanya hata kama ni kazi zaidi.

## Kuanza ndani ya kompyuta yako {#getting-started-locally}

Kuna [watoa huduma wengi wa IPFS wa wahusika wengine](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), lakini ni bora kuanza kwa kuendesha IPFS ndani ya kompyuta yako kwa majaribio.

1. Sakinisha [kiolesura cha mtumiaji cha IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Unda saraka yenye tovuti yako. Ikiwa unatumia [Vite](https://vite.dev/), jenga tovuti kwa njia za rasilimali zinazohusiana. Malango huhudumia tovuti yako chini ya `/ipfs/<CID>/`, kwa hivyo njia chaguomsingi kamili (`/assets/...`) hazitapakia. Endesha amri hii katika mradi wako wa Vite:

   ```sh
   pnpm vite build --base=./
   ```

   Toleo liko katika saraka ya `dist`. Vinginevyo, weka `base: './'` katika `vite.config.ts`.

3. Katika IPFS Desktop, bofya **Import > Folder** na uchague saraka uliyounda katika hatua ya awali.

4. Chagua folda uliyopakia hivi punde na ubofye **Rename**. Ipe jina lenye maana zaidi.

5. Ichague tena na ubofye **Share link**. Nakili URL kwenye ubao wa kunakili. Kiungo kitakuwa sawa na `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Malango ya umma kama vile `ipfs.io` yana kikomo cha kasi na yanaweza kuzuia baadhi ya maudhui, kwa hivyo tumia lango lako la ndani kwa majaribio.

6. Bofya **Status**. Panua kichupo cha **Advanced** ili kuona anwani ya lango. Kwa mfano, kwenye mfumo wangu anwani ni `http://127.0.0.1:8080`.

7. Unganisha njia kutoka kwa hatua ya kiungo na anwani ya lango ili kupata anwani yako. Kwa mfano, kwa mfano hapo juu, URL ni `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Fungua URL hiyo kwenye kivinjari ili kuona tovuti yako.

## Kupakia {#uploading}

Kwa hivyo sasa unaweza kutumia IPFS kuhudumia faili ndani ya kompyuta yako, jambo ambalo halifurahishi sana. Hatua inayofuata ni kuzifanya zipatikane kwa ulimwengu ukiwa nje ya mtandao.

Kuna idadi ya [huduma za kubandika](https://docs.ipfs.tech/concepts/persistence/#pinning-services) zinazojulikana sana. Chagua mojawapo. Huduma yoyote unayotumia, unahitaji kuunda akaunti na kuipatia **kitambulisho cha maudhui (CID)** katika IPFS desktop yako.

Binafsi, niliona [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) kuwa rahisi zaidi kutumia. Hapa kuna maelekezo yake:

1. Vinjari hadi kwenye [dashibodi](https://dashboard.4everland.org/overview) na uingie ukitumia mkoba wako.

2. Katika upau wa kando wa kushoto bofya **Storage > 4EVER Pin**.

3. Bofya **Upload > Selected CID**. Ipe maudhui yako jina na utoe CID kutoka kwa IPFS desktop. CID ni ama CID ya toleo la 0, ambayo huanza na `Qm` (kwa mfano, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), au [CID ya toleo la 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), ambayo kwa kawaida huanza na `bafy` (kwa mfano, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Hali ya awali ni **Queued**. Pakia upya hadi ibadilike kuwa **Pinned**.

5. Bofya CID yako ili kupata kiungo. Unaweza kuona programu yangu [hapa](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Akaunti za bure zina hifadhi na muda wa kubandika wenye kikomo. Angalia [bei za 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) kwa masharti ya sasa.

## Kutumia kutoka IPFS {#using-from-ipfs}

Kufikia hapa una kiungo cha lango lililowekwa kati ambalo linahudumia maudhui yako ya IPFS. Kwa ufupi, kiolesura chako cha mtumiaji kinaweza kuwa salama kidogo lakini bado hakistahimili udhibiti. Kwa ustahimilivu halisi wa udhibiti, watumiaji wanahitaji kutumia IPFS [moja kwa moja kutoka kwenye kivinjari](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Mara tu unapokuwa umesakinisha hiyo (na IPFS desktop inafanya kazi), unaweza kwenda kwenye `/ipfs/<CID>` kwenye lango lolote (kwa mfano, `http://127.0.0.1:8080/ipfs/<CID>`) na utapata maudhui hayo, yakihudumiwa kwa njia iliyogatuliwa.

## Hasara {#drawbacks}

Huwezi kufuta faili za IPFS kwa uhakika, kwa hivyo mradi tu unarekebisha kiolesura chako cha mtumiaji, labda ni bora kukiacha kikiwa kimewekwa kati, au kutumia [interplanetary name system (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), mfumo unaotoa uwezo wa kubadilika juu ya IPFS. Bila shaka, chochote kinachoweza kubadilika kinaweza kudhibitiwa, katika kesi ya IPNS kwa kumshinikiza mtu aliye na ufunguo wa siri ambao unalingana nao.

Zaidi ya hayo, baadhi ya vifurushi vina tatizo na IPFS, kwa hivyo ikiwa tovuti yako ni ngumu sana hilo linaweza lisiwe suluhisho zuri. Na bila shaka, chochote kinachotegemea ujumuishaji wa seva hakiwezi kugatuliwa kwa kuwa tu na upande wa mteja kwenye IPFS.

## Ugunduzi kupitia ENS {#discoverability}

Unaweza kuweka [heshi ya maudhui](https://docs.ens.domains/ensip/7) ya jina la ENS (kama vitalik.eth) kwenye CID yako ya IPFS. Watumiaji wanaweza kisha kufikia tovuti yako kupitia lango linalotambua ENS kama vile [eth.limo](https://eth.limo/) (kwa mfano, `https://vitalik.eth.limo`), au moja kwa moja kwenye vivinjari vinavyotatua majina ya ENS. Kumbuka kwamba kusasisha heshi ya maudhui ni muamala wa mnyororoni, kwa hivyo kila toleo jipya la kiolesura chako cha mtumiaji linahitaji moja.

## Hitimisho {#conclusion}

Kama vile Ethereum inavyokuruhusu kugatua hifadhidata na vipengele vya mantiki ya biashara vya programu tumizi iliyogatuliwa (dapp) yako, IPFS inakuruhusu kugatua kiolesura cha mtumiaji. Hii inakuruhusu kufunga vekta moja zaidi ya mashambulizi dhidi ya dapp yako.

[Tazama hapa kwa kazi zangu zaidi](https://cryptodocguy.pro/).
