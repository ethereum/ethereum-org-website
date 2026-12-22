---
title: "Nezastupitelné tokeny (NFT)"
metaTitle: "Co je to NFT? Význam, příklady a jak NFT fungují"
description: "Zjistěte, jak nezaměnitelné tokeny fungují na Ethereu, co znamená vlastnit NFT a jak zkontrolovat token, jeho metadata a práva, která s ním souvisejí."
lang: cs
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "Logo Eth zobrazené jako hologram."
summaryPoints:
  - "NFT je odlišný token, který může reprezentovat položku, jako je vstupenka nebo sběratelský předmět."
  - "Na Ethereu můžete zkontrolovat, kdo token drží."
  - "Práva, která s tokenem souvisejí, závisí na podmínkách projektu."
---

## Co je to NFT? {#what-are-nfts}

NFT (nezaměnitelný token) je digitální token, který můžete odlišit od ostatních tokenů. Představte si dvě vstupenky na stejný koncert. Jedna vám zajistí sedadlo A1 a druhá sedadlo B4. I když stojí stejně, jejich výměna změní místo, kde budete sedět.

Pro srovnání, jedno [ETH](/glossary/#ether) je zaměnitelné za jiné ETH. Tato vlastnost se nazývá **zaměnitelnost**.

<VideoWatch slug="learn-nfts-and-defi" />

## Co vlastníte, když si koupíte NFT? {#internet-of-assets}

Na Ethereu můžete zkontrolovat, která adresa drží token. U vstupenky rozhoduje organizátor, které tokeny umožňují vstup. U uměleckých děl vám vlastnictví tokenu automaticky nedává autorská práva ani povolení prodávat tisky. Před použitím díla si zkontrolujte licenci.

### Co můžete ověřit? {#nft-comparison}

| Otázka | Kde to zkontrolovat |
| --- | --- |
| Který token ERC-721 to je? | Zkontrolujte síť, adresu kontraktu a ID tokenu. Různé kontrakty mohou používat stejné ID. |
| Kdo jej vydal? | Porovnejte adresu kontraktu s tou, kterou zveřejnil tvůrce nebo organizátor. Název sbírky může zkopírovat kdokoli. |
| Kde je umělecké dílo? | Metadata tokenu mohou obsahovat obrázek nebo odkazovat na soubor uložený jinde. Soubor se může stát nedostupným, i když token zůstává na Ethereu. |
| Mohu jej převést? | Zkontrolujte pravidla kontraktu a veškerá omezení, která vydavatel klade na používání položky. |

## K čemu se NFT používají? {#nft-use-cases}

NFT se používají k mnoha věcem, včetně:

- prokázání účasti na události
- potvrzení o absolvování kurzu
- vlastnitelné předměty do her
- digitální umění
- tokenizace [aktiv reálného světa](/real-world-assets/)
- prokázání vaší online identity
- omezení přístupu k obsahu
- prodej vstupenek
- decentralizovaná internetová doménová jména
- zajištění v [decentralizovaných financích (DeFi)](/glossary/#defi)

Možná jste umělec, který chce sdílet své dílo pomocí NFT, aniž by ztratil kontrolu a obětoval své zisky zprostředkovatelům. Můžete vytvořit nový kontrakt a specifikovat počet NFT, jejich vlastnosti a odkaz na nějaké konkrétní umělecké dílo. Jako umělec **můžete do chytrého kontraktu naprogramovat licenční poplatky**, které by vám měly být vyplaceny (např. převod 5 % z prodejní ceny majiteli kontraktu při každém převodu NFT). Můžete také vždy dokázat, že jste NFT vytvořili, protože vlastníte [peněženku](/glossary/#wallet), která kontrakt nasadila. Vaši kupující mohou snadno dokázat, že vlastní **autentické NFT** z vaší sbírky, protože jejich [adresa](/glossary/#address) peněženky je spojena s tokenem ve vašem chytrém kontraktu. Mohou jej používat napříč ekosystémem Etherea s jistotou jeho pravosti.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Prozkoumejte, kupte nebo vytvořte své vlastní NFT umění/sběratelské předměty...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Prozkoumat NFT umění
  </ButtonLink>
</AlertContent>
</Alert>

Nebo zvažte vstupenku na sportovní událost. Stejně jako si **organizátor události může vybrat, kolik vstupenek prodá**, může se tvůrce NFT rozhodnout, kolik replik bude existovat. Někdy se jedná o přesné repliky, jako je 5000 vstupenek na stání. Někdy je vyraženo několik velmi podobných, ale každá je mírně odlišná, jako například vstupenka s přiděleným sedadlem. Ty lze kupovat a prodávat peer-to-peer bez placení zprostředkovatelům vstupenek a kupující má vždy jistotu pravosti vstupenky díky kontrole adresy kontraktu.

Na ethereum.org se **NFT používají k prokázání, že lidé smysluplně přispěli** do našeho repozitáře na GitHubu (naprogramovali web, napsali nebo upravili článek...), přeložili náš obsah nebo se zúčastnili našich komunitních hovorů, a dokonce máme i vlastní NFT doménové jméno. Pokud přispějete na ethereum.org, můžete si nárokovat [POAP](/glossary/#poap) NFT. Některé krypto srazy používaly POAP jako vstupenky. [Více o přispívání](/contributing/#poap). Můžete také prozkoumat naši stránku [sběratelských předmětů ethereum.org](/collectibles/) a prohlédnout si NFT za komunitní úspěchy.

![ethereum.org POAP](./poap.png)

Tento web má také alternativní doménové jméno poháněné NFT, **ethereum.eth**. Naše adresa `.org` je centrálně spravována poskytovatelem systému doménových jmen (DNS), zatímco ethereum`.eth` je registrováno na Ethereu prostřednictvím služby Ethereum Name Service (ENS). A je vlastněno a spravováno námi. [Zkontrolujte náš záznam ENS](https://app.ens.domains/name/ethereum.eth)

[Více o ENS](https://app.ens.domains)

<Divider />

## Jak NFT fungují? {#how-nfts-work}

NFT, stejně jako jakékoli digitální položky na blockchainu Etherea, jsou vytvářeny prostřednictvím speciálního počítačového programu založeného na Ethereu, který se nazývá „chytrý kontrakt“. Tyto kontrakty se řídí určitými pravidly, jako jsou standardy [ERC-721](/glossary/#erc-721) nebo [ERC-1155](/glossary/#erc-1155), které určují, co kontrakt může dělat.

Chytrý kontrakt NFT umí několik klíčových věcí:

- **Vytvářet NFT:** Může vytvářet nová NFT.
- **Přiřazovat vlastnictví:** Udržuje přehled o tom, kdo vlastní jaká NFT, tím, že je propojuje s konkrétními adresami na Ethereu.
- **Dát každému NFT ID:** Každé NFT má číslo, které ho činí jedinečným. Navíc jsou k němu obvykle připojeny nějaké informace (metadata), které popisují, co NFT představuje.

Když někdo „vytvoří“ nebo „vyrazí“ (mintuje) NFT, v podstatě říká chytrému kontraktu, aby mu dal vlastnictví konkrétního NFT. Tyto informace jsou bezpečně a veřejně uloženy na blockchainu.

Kromě toho může tvůrce kontraktu přidat další pravidla. Může omezit, kolik určitých NFT lze vytvořit, nebo rozhodnout, že by měl dostat malý licenční poplatek, kdykoli NFT změní majitele.

### Bezpečnost NFT {#nft-security}

Bezpečnost Etherea pochází z [důkazu podílem (PoS)](/glossary/#pos). Systém je navržen tak, aby ekonomicky odrazoval od škodlivých akcí, díky čemuž je Ethereum odolné proti manipulaci. To je to, co umožňuje existenci NFT. Jakmile je [blok](/glossary/#block) obsahující vaši transakci s NFT [finalizován](/glossary/#finality), stálo by útočníka miliony ETH jej změnit. Kdokoli, kdo provozuje software Etherea, by okamžitě dokázal odhalit nečestnou manipulaci s NFT a špatný aktér by byl ekonomicky penalizován a vyloučen.

Bezpečnostní problémy týkající se NFT nejčastěji souvisejí s phishingovými podvody, zranitelnostmi chytrých kontraktů nebo chybami uživatelů (jako je neúmyslné odhalení soukromých klíčů), což činí dobrou bezpečnost peněženky pro majitele NFT kritickou.

<ButtonLink href="/security/ethereum/">
  Více o bezpečnosti
</ButtonLink>

## Další čtení {#further-reading}

- [Průvodce NFT pro začátečníky](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, leden 2020_
- [Sledování NFT na Etherscanu](https://etherscan.io/nft-top-contracts)
- [Sledování NFT na Blockscoutu](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Standard tokenu ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Standard tokenu ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki standardů NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Další zdroje {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
