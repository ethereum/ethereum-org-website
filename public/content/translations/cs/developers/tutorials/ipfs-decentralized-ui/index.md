---
title: "IPFS pro decentralizovaná uživatelská rozhraní"
description: "Tento tutoriál učí čtenáře, jak používat IPFS k ukládání uživatelského rozhraní pro decentralizovanou aplikaci (dapp). Ačkoli jsou data a obchodní logika aplikace decentralizované, bez uživatelského rozhraní odolného vůči cenzuře by k ní uživatelé mohli stejně ztratit přístup."
author: Ori Pomerantz
tags:
  - ipfs
  - dapps
  - frontend
skill: beginner
breadcrumb: "IPFS pro uživatelská rozhraní dapp"
lang: cs
published: 2024-06-29
---

Napsali jste úžasnou novou dapp. Dokonce jste pro ni napsali [uživatelské rozhraní](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/). Nyní se ale obáváte, že se ji někdo pokusí cenzurovat tím, že vaše uživatelské rozhraní, které běží jen na jednom serveru v cloudu, odstaví. V tomto tutoriálu se naučíte, jak se vyhnout cenzuře tím, že své uživatelské rozhraní nahrajete na **[InterPlanetary File System (IPFS)](https://docs.ipfs.tech/)**, takže kdokoli, kdo má zájem, si ho bude moci připnout na server pro budoucí přístup.

Mohli byste použít hostingovou službu třetí strany, která by udělala veškerou práci za vás. Tento tutoriál je pro lidi, kteří chtějí udělat dost na to, aby pochopili, co dělají, i když to znamená více práce.

## Začínáme lokálně {#getting-started-locally}

Existuje několik [poskytovatelů IPFS třetích stran](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), ale pro testování je nejlepší začít spuštěním IPFS lokálně.

1. Nainstalujte si [uživatelské rozhraní IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Vytvořte adresář se svým webem. Pokud používáte [Vite](https://vite.dev/), sestavte web s relativními cestami k prostředkům. Brány servírují váš web pod `/ipfs/<CID>/`, takže výchozí absolutní cesty (`/assets/...`) by se nenačetly. Spusťte tento příkaz ve svém projektu Vite:

   ```sh
   pnpm vite build --base=./
   ```

   Výstup se nachází v adresáři `dist`. Alternativně nastavte `base: './'` v `vite.config.ts`.

3. V IPFS Desktop klikněte na **Import > Folder** a vyberte adresář, který jste vytvořili v předchozím kroku.

4. Vyberte složku, kterou jste právě nahráli, a klikněte na **Rename**. Dejte jí smysluplnější název.

5. Znovu ji vyberte a klikněte na **Share link**. Zkopírujte URL do schránky. Odkaz bude podobný jako `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Veřejné brány jako `ipfs.io` mají omezenou rychlost a mohou blokovat určitý obsah, proto pro testování použijte svou lokální bránu.

6. Klikněte na **Status**. Rozbalte záložku **Advanced**, abyste viděli adresu brány. Například na mém systému je adresa `http://127.0.0.1:8080`.

7. Zkombinujte cestu z kroku s odkazem s adresou brány, abyste našli svou adresu. Například pro výše uvedený příklad je URL `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Otevřete tuto URL v prohlížeči, abyste viděli svůj web.

## Nahrávání {#uploading}

Takže nyní můžete používat IPFS k lokálnímu servírování souborů, což není příliš vzrušující. Dalším krokem je zpřístupnit je světu, i když jste offline.

Existuje řada známých [pinovacích služeb](https://docs.ipfs.tech/concepts/persistence/#pinning-services). Vyberte si jednu z nich. Ať už použijete jakoukoli službu, musíte si vytvořit účet a poskytnout jí **identifikátor obsahu (CID)** z vašeho IPFS Desktop.

Osobně mi přišlo nejjednodušší použít [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides). Zde jsou pokyny pro tuto službu:

1. Přejděte na [řídicí panel](https://dashboard.4everland.org/overview) a přihlaste se pomocí své peněženky.

2. V levém postranním panelu klikněte na **Storage > 4EVER Pin**.

3. Klikněte na **Upload > Selected CID**. Pojmenujte svůj obsah a zadejte CID z IPFS Desktop. CID je buď verze 0, která začíná na `Qm` (například `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), nebo [verze 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), která obvykle začíná na `bafy` (například `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Počáteční stav je **Queued**. Obnovujte stránku, dokud se nezmění na **Pinned**.

5. Kliknutím na své CID získáte odkaz. Moji aplikaci si můžete prohlédnout [zde](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Bezplatné účty mají omezené úložiště a dobu pinování. Zkontrolujte [ceník 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) pro aktuální podmínky.

## Používání z IPFS {#using-from-ipfs}

V tuto chvíli máte odkaz na centralizovanou bránu, která servíruje váš obsah z IPFS. Stručně řečeno, vaše uživatelské rozhraní může být o něco bezpečnější, ale stále není odolné vůči cenzuře. Pro skutečnou odolnost vůči cenzuře musí uživatelé používat IPFS [přímo z prohlížeče](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Jakmile to máte nainstalované (a desktopové IPFS funguje), můžete přejít na `/ipfs/<CID>` na jakékoli bráně (například `http://127.0.0.1:8080/ipfs/<CID>`) a získáte tento obsah, servírovaný decentralizovaným způsobem.

## Nevýhody {#drawbacks}

Soubory na IPFS nelze spolehlivě smazat, takže dokud své uživatelské rozhraní upravujete, je pravděpodobně nejlepší nechat ho buď centralizované, nebo použít [InterPlanetary Name System (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), systém, který poskytuje měnitelnost nad IPFS. Samozřejmě, cokoli, co je měnitelné, může být cenzurováno, v případě IPNS nátlakem na osobu se soukromým klíčem, kterému odpovídá.

Některé balíčky mají navíc s IPFS problém, takže pokud je váš web velmi složitý, nemusí to být dobré řešení. A samozřejmě, cokoli, co spoléhá na integraci se serverem, nelze decentralizovat jen tím, že klientská část bude na IPFS.

## Objevitelnost přes ENS {#discoverability}

Můžete nastavit [hash obsahu](https://docs.ens.domains/ensip/7) jména ENS (jako vitalik.eth) na vaše CID z IPFS. Uživatelé se pak mohou dostat na váš web přes bránu podporující ENS, jako je [eth.limo](https://eth.limo/) (například `https://vitalik.eth.limo`), nebo přímo v prohlížečích, které překládají jména ENS. Pamatujte, že aktualizace hashe obsahu je onchain transakce, takže každá nová verze vašeho uživatelského rozhraní vyžaduje jednu takovou transakci.

## Závěr {#conclusion}

Stejně jako vám Ethereum umožňuje decentralizovat databázi a obchodní logiku vaší dapp, IPFS vám umožňuje decentralizovat uživatelské rozhraní. To vám umožní uzavřít další vektor útoku proti vaší dapp.

[Zde najdete další mou práci](https://cryptodocguy.pro/).
