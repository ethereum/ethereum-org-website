---
title: Miti ya Verkle
description: Maelezo ya kiwango cha juu ya miti ya Verkle na kwa nini mipango ya mti wa hali wa Ethereum ilihamia kwenye mti wa jozi
lang: sw
template: roadmap
summaryPoints:
  - Gundua miti ya Verkle ni nini
  - Soma kwa nini miti ya Verkle iliwekwa kando kwa ajili ya mti wa jozi
---

Miti ya Verkle (muunganiko wa maneno "Vector commitment" na "Merkle Trees") ni muundo wa data unaoweza kutumika kuboresha nodi za [Ethereum](/) ili ziweze kuacha kuhifadhi kiasi kikubwa cha data ya hali bila kupoteza uwezo wa kuthibitisha vitalu.

Miti ya Verkle ilipendekezwa kama mti wa hali unaofuata wa Ethereum katika [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), lakini pendekezo hilo sasa limesimama na limewekwa kando kwa ajili ya mti wa jozi (binary tree). Pendekezo la sasa ni mti wa jozi uliogawanywa ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), ambalo linajengwa juu ya rasimu ya awali ya mti wa jozi ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). Mti wa jozi unafuatilia lengo lile lile la mashahidi wadogo kwa wateja wa ubilahali. Ukurasa huu unaeleza jinsi miti ya Verkle inavyofanya kazi na kwa nini utafiti ulihamia kwenye mti wa jozi.

## Ubilahali {#statelessness}

Miti ya Verkle iliundwa kama hatua kwenye njia ya kuelekea kwa wateja wa ubilahali wa Ethereum. Wateja wa ubilahali ni wale ambao hawahitaji kuhifadhi hifadhidata nzima ya hali ili kuthibitisha vitalu vinavyoingia. Badala ya kutumia nakala yao wenyewe ya ndani ya hali ya Ethereum ili kuthibitisha vitalu, wateja wa ubilahali hutumia "shahidi" kwa data ya hali anayewasili na kitalu. Shahidi ni mkusanyiko wa vipande binafsi vya data ya hali vinavyohitajika kutekeleza seti fulani ya miamala, na uthibitisho wa kriptografia kwamba shahidi huyo kwa kweli ni sehemu ya data kamili. Shahidi hutumika _badala_ ya hifadhidata ya hali. Ili hili lifanye kazi, mashahidi wanahitaji kuwa wadogo sana, ili waweze kutangazwa kwa usalama kwenye mtandao kwa wakati ili wathibitishaji wawachakate ndani ya sloti ya sekunde 12. Muundo wa sasa wa data ya hali haufai kwa sababu mashahidi ni wakubwa mno. Miti ya Verkle iliundwa kutatua tatizo hili kwa kuwezesha mashahidi wadogo, na kuondoa moja ya vizuizi vikuu kwa wateja wa ubilahali.

<ExpandableCard title="Kwa nini tunataka wateja wa ubilahali?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Wateja wa Ethereum kwa sasa wanatumia muundo wa data unaojulikana kama [Trie ya Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) kuhifadhi data yake ya hali. Taarifa kuhusu akaunti binafsi huhifadhiwa kwenye majani kwenye trie, na kila nodi ya tawi, ambayo inaweza kuwa na hadi watoto 16, inaheshishwa pamoja na heshi za watoto wake, kiwango kwa kiwango, hadi heshi moja tu inabaki. Heshi hii ya mwisho inajulikana kama "mzizi". Ili kuthibitisha vitalu, wateja wa Ethereum hutekeleza miamala yote katika kitalu na kusasisha trie yao ya hali ya ndani. Kitalu kinachukuliwa kuwa halali ikiwa mzizi wa mti wa ndani unafanana na ule uliotolewa na mpendekezaji wa bloku, kwa sababu tofauti yoyote katika ukokotoaji uliofanywa na mpendekezaji wa bloku na nodi inayothibitisha itasababisha heshi ya mzizi kuwa tofauti kabisa. Tatizo la hili ni kwamba kuthibitisha mnyororo wa vitalu kunahitaji kila nodi kamili kudumisha hali nzima ya Ethereum, pamoja na rekodi ya mabadiliko ya hivi karibuni ili iweze kushughulikia mipangilio upya ya mnyororo. Hii inahitaji wateja kuwa na ufikiaji wa kiasi kikubwa cha nafasi ya diski, ambayo ni kizuizi cha kuendesha nodi kamili kwenye maunzi ya bei nafuu, yenye nguvu ndogo. Suluhisho la hili ni kusasisha trie ya hali kuwa muundo bora zaidi (kama vile mti wa Verkle au mti wa jozi) ambao unaweza kufupishwa kwa kutumia "shahidi" mdogo kwa data anayeweza kushirikiwa badala ya data kamili ya hali. Kupanga upya data ya hali kuwa muundo mpya wa mti ni hatua ya kuelekea kwa wateja wa ubilahali.

</ExpandableCard>

## Shahidi ni nini na kwa nini tunawahitaji? {#what-is-a-witness}

Kuthibitisha kitalu kunamaanisha kutekeleza upya miamala iliyomo kwenye kitalu, kutumia mabadiliko kwenye trie ya hali ya Ethereum, na kukokotoa heshi mpya ya mzizi. Kitalu kilichothibitishwa ni kile ambacho heshi ya mzizi wa hali iliyokokotolewa ni sawa na ile iliyotolewa na kitalu (kwa sababu hii inamaanisha mpendekezaji wa bloku kweli alifanya ukokotoaji anaosema alifanya). Katika wateja wa Ethereum wa leo, kusasisha hali kunahitaji ufikiaji wa trie ya hali nzima, ambayo ni muundo mkubwa wa data ambao lazima uhifadhiwe ndani. Shahidi ana vipande tu vya data ya hali vinavyohitajika kutekeleza miamala katika kitalu. Mthibitishaji anaweza kisha kutumia vipande hivyo tu kuthibitisha kwamba mpendekezaji wa bloku ametekeleza miamala ya kitalu na kusasisha hali kwa usahihi. Hata hivyo, hii inamaanisha kwamba shahidi anahitaji kuhamishwa kati ya marika kwenye mtandao wa Ethereum kwa haraka vya kutosha ili kupokelewa na kuchakatwa na kila nodi kwa usalama ndani ya sloti ya sekunde 12. Ikiwa shahidi ni mkubwa mno, inaweza kuchukua baadhi ya nodi muda mrefu sana kuipakua na kuendana na mnyororo. Hili ni nguvu ya kuweka kati kwa sababu inamaanisha nodi zilizo na miunganisho ya intaneti ya haraka pekee ndizo zinazoweza kushiriki katika kuthibitisha vitalu. Pamoja na mashahidi wadogo vya kutosha, kama wale ambao miti ya Verkle iliundwa kuzalisha, mteja wa ubilahali asingehitaji kuweka hifadhidata kamili ya hali kwenye diski kuu yake. Angeweza kuthibitisha kitalu kwa kutumia kitalu, shahidi wa hali anayeambatana nacho na mzizi wa hali uliothibitishwa hapo awali. Kwa bahati mbaya, mashahidi wanaoweza kuzalishwa kutoka kwa Trie ya Merkle Patricia ya heksari ya leo ni wakubwa mno kusaidia wateja wa ubilahali.

## Kwa nini miti ya Verkle inawezesha mashahidi wadogo zaidi? {#why-do-verkle-trees-enable-smaller-witnesses}

Muundo wa Trie ya Merkle Patricia ya heksari ya leo hufanya ukubwa wa shahidi kuwa mkubwa sana - mkubwa mno kutangazwa kwa usalama kati ya wenza ndani ya sloti ya sekunde 12. Hii ni kwa sababu shahidi ni njia inayounganisha data, ambayo inashikiliwa kwenye majani, kwenye heshi ya mzizi. Ili kuthibitisha data ni lazima kuwa na sio tu heshi zote za kati zinazounganisha kila jani kwenye mzizi, lakini pia nodi zote "ndugu". Kila nodi katika uthibitisho ina ndugu ambayo inaheshishwa nayo ili kuunda heshi inayofuata juu ya trie. Hii ni data nyingi. Miti ya Verkle iliundwa kupunguza ukubwa wa shahidi kwa kufupisha umbali kati ya majani ya mti na mzizi wake na kwa kuondoa hitaji la kutoa nodi ndugu kwa ajili ya kuthibitisha heshi ya mzizi. Walifanya hivi kwa kubadilisha heshi katika mti wa Merkle na [vifungamanisho vya vekta](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), ambavyo hufanya nodi pana zaidi kuwa na ufanisi. Muundo uliopendekezwa katika [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) ulitumia vifungamanisho vya Pedersen, ambavyo vinategemea matao ya duaradufu, na [uthibitisho mwingi](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) mmoja ulioshikamana ungeweza kufunika thamani nyingi zilizofikiwa kwa wakati mmoja.

Uthibitisho wa ufunguzi ni sehemu moja tu ya shahidi. Shahidi pia ana thamani zilizofikiwa zenyewe na vifungamanisho kando ya njia zao kuelekea kwenye mzizi, kwa hivyo ukubwa wake bado unakua na kiasi cha hali ambacho kitalu kinafikia. EIP-6800 ilikadiria takriban baiti 200 kwa kila akaunti iliyofikiwa katika hali ya wastani, ikilinganishwa na karibu kB 3 kwa Trie ya Merkle Patricia ya heksari ya leo, ambayo ingefanya mashahidi wa mteja wa ubilahali kuwa wadogo kwa kiasi kinachokubalika.

<ExpandableCard title="Ni kwa kiasi gani hasa Miti ya Verkle inaweza kupunguza ukubwa wa shahidi?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Ukubwa wa shahidi hutofautiana kulingana na idadi ya majani anayojumuisha. Kwa kudhani shahidi anafunika majani 1000, shahidi wa Trie ya Merkle Patricia ya heksari ya leo angekuwa takriban MB 3.5 (kwa kudhani ngazi 7 kwenye trie). Shahidi wa data sawa katika mti wa Verkle (kwa kudhani viwango 4 kwenye mti) atakuwa takriban 150 kB - **takriban mara 23 ndogo zaidi**. Upunguzaji huu wa ukubwa wa shahidi ungefanya mashahidi wa mteja wa ubilahali kuwa wadogo kwa kiasi kinachokubalika.

</ExpandableCard>

## Muundo wa mti wa Verkle ni upi? {#what-is-the-structure-of-a-verkle-tree}

Miti ya Verkle ni jozi za `(key,value)` ambapo funguo ni vipengele vya baiti 32 vinavyoundwa na _shina_ la baiti 31 na _kiambishi tamati_ cha baiti moja. Funguo hizi zimepangwa katika nodi za _upanuzi_ na nodi za _ndani_. Nodi za upanuzi zinawakilisha shina moja kwa watoto 256 wenye viambishi tamati tofauti. Nodi za ndani pia zina watoto 256, lakini zinaweza kuwa nodi zingine za upanuzi. Tofauti kuu kati ya mti wa Verkle na muundo wa Trie ya Merkle Patricia ni kwamba mti wa Verkle ni tambarare zaidi, ikimaanisha kuna nodi chache za kati zinazounganisha jani kwenye mzizi, na kwa hivyo data kidogo inahitajika ili kuzalisha uthibitisho.

<VerkleTreeDiagram />

[Soma zaidi kuhusu muundo wa miti ya Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Maendeleo ya sasa {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), pendekezo la kuhamisha hali ya Ethereum kwenye mti wa Verkle uliounganishwa, sasa limesimama. Pendekezo la sasa la mti wa hali ni mti wa jozi uliogawanywa, uliobainishwa katika [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Linajengwa juu ya [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), rasimu ya awali ya mti wa jozi uliounganishwa. EIP zote mbili ni rasimu.

Mapendekezo ya mti wa jozi yanatoa sababu mbili kuu za kuondoka kwenye miti ya Verkle. Miti ya Verkle inategemea kriptografia ya tao la duaradufu ambayo si salama dhidi ya kompyuta za kwanta, kwa hivyo hatimaye ingehitaji kubadilishwa, wakati mti wa jozi unategemea tu kazi za heshi. Maendeleo katika mifumo ya kuthibitisha pia hupunguza hitaji la uthibitisho mdogo, wa haraka kuzalisha ambao ulikuwa faida kuu ya miti ya Verkle. Kwa sababu kila nodi katika mti wa jozi ina watoto wawili tu, uthibitisho wake pia ni mdogo sana kuliko uthibitisho kutoka kwa Trie ya Merkle Patricia ya heksari ya leo.

Katika mti wa jozi uliogawanywa, data ya akaunti, hifadhi na msimbo wa mkataba vyote vinaishi katika mti mmoja wa jozi. Nafasi ya ufunguo imegawanywa katika kanda za vichwa vya akaunti, msimbo wa mkataba na hifadhi, na msimbo wa mkataba umevunjwa katika vipande vidogo vilivyohifadhiwa kwenye mti. Tofauti na mabadiliko ya gesi ya shahidi ya enzi ya Verkle yaliyopendekezwa katika [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), EIP-8297 haibadilishi ratiba ya gesi.

Timu za wateja zimefuata mabadiliko haya. Geth imeondoa msimbo wake wa enzi ya Verkle, ikijumuisha mti wa jozi uliounganishwa wa awali na mabadiliko ya gesi ya shahidi kutoka [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), na sasa ina utekelezaji wa majaribio wa mti wa jozi uliogawanywa. Utekelezaji wa majaribio kwa Erigon unaendelezwa.

Kuhamia kwenye mti mpya kunamaanisha kubadilisha hali yote iliyopo ya Ethereum. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) inapendekeza uhamiaji wa nje ya mtandao: wateja hubadilisha hali kwenye kitalu cha nanga kilichokamilishwa kuwa mti mpya, kisha hufikia kwa kucheza upya mabadiliko yaliyorekodiwa katika orodha za ufikiaji za kiwango cha kitalu ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Uboreshaji wa mtandao wa baadaye kisha ungebadilisha mzizi wa hali kutoka kwa trie ya sasa hadi mti wa jozi.

Hakuna uboreshaji wa mtandao uliopangwa kwa mabadiliko haya. Pendekezo la mti wa hali halijaorodheshwa katika [EIP ya meta ya Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Usomaji zaidi {#further-reading}

- [EIP-8297: Mti wa Jozi Uliogawanywa](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Uhamiaji wa Hali wa Nje ya Mtandao hadi PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Hali ya Ethereum kwa kutumia mti wa jozi uliounganishwa](https://eips.ethereum.org/EIPS/eip-7864)
- [Jinsi Hegotá inavyoweza kuathiri ramani ya njia ya hali](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Mustakabali wa Hali ya Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- ["Kukamilisha Mduara: Kubadilika kutoka Miti ya Verkle hadi Miti ya Jozi katika Ethereum" na Guillaume Ballet katika EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (kihistoria):

- [Miti ya Verkle kwa Ubilahali](https://verkle.info/)
- [Dankrad Feist anaelezea miti ya Verkle kwenye PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Miti ya Verkle Kwa Ajili Yetu Sote](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Muundo wa Uthibitisho wa Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet anaelezea miti ya Verkle kwenye ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- ["Jinsi miti ya Verkle inavyoifanya Ethereum kuwa nyepesi na yenye nguvu" na Guillaume Ballet kwenye Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam kuhusu wateja wa ubilahali kutoka ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist anaelezea miti ya Verkle na ubilahali kwenye podikasti ya sifuri-maarifa](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin kuhusu miti ya Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist kuhusu miti ya Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Nyaraka za EIP za mti wa Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Hali ya Ethereum kwa kutumia mti wa Verkle uliounganishwa](https://eips.ethereum.org/EIPS/eip-6800)
