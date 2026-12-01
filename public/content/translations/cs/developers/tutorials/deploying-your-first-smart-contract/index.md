---
title: "Nasazení vašeho prvního chytrého kontraktu"
description: "Úvod do nasazení vašeho prvního chytrého kontraktu na simulovaném blockchainu Etherea v Remixu"
author: "jdourlens"
tags: ["chytré kontrakty", "Remix", "Solidity", "nasazení"]
skill: beginner
breadcrumb: "Nasazení prvního kontraktu"
lang: cs
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Hádám, že se stejně jako my těšíte, až [nasadíte](/developers/docs/smart-contracts/deploying/) svůj první [chytrý kontrakt](/developers/docs/smart-contracts/) na blockchainu Etherea a budete s ním interagovat.

Nebojte se, protože je to náš první chytrý kontrakt, nasadíme ho na simulovaném blockchainu, který běží ve vašem prohlížeči, takže vás nasazení nebude nic stát a můžete si s ním hrát, jak dlouho budete chtít. Není to skutečná [síť](/developers/docs/networks/): nic z toho, co tam uděláte, se s nikým nesdílí.

## Psaní našeho kontraktu {#writing-our-contract}

Prvním krokem je [navštívit Remix](https://remix.ethereum.org/) a vytvořit nový soubor. V levé horní části rozhraní Remixu přidejte nový soubor a zadejte požadovaný název souboru.

![Přidání nového souboru v rozhraní Remixu](./remix.png)

Do nového souboru vložíme následující kód.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Veřejná proměnná typu unsigned int pro uchování počtu
    uint256 public count = 0;

    // Funkce, která inkrementuje náš čítač
    function increment() public {
        count += 1;
    }

    // Nepotřebný getter pro získání hodnoty počtu
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Pokud jste zvyklí programovat, snadno uhodnete, co tento program dělá. Zde je vysvětlení řádek po řádku:

- Řádek 4: Definujeme kontrakt s názvem `Counter`.
- Řádek 7: Náš kontrakt ukládá jedno celé číslo bez znaménka s názvem `count` začínající na 0.
- Řádek 10: První funkce upraví stav kontraktu a `increment()` naši proměnnou `count`.
- Řádek 15: Druhá funkce je pouze getter, abychom mohli číst hodnotu proměnné `count` mimo chytrý kontrakt. Všimněte si, že jelikož jsme naši proměnnou `count` definovali jako public, není to nutné, ale je to ukázáno jako příklad.

To je pro náš první jednoduchý chytrý kontrakt vše. Jak možná víte, vypadá to jako třída z jazyků OOP (objektově orientované programování), jako je Java nebo C++. Nyní je čas si s naším kontraktem pohrát.

## Nasazení našeho kontraktu {#deploying-our-contract}

Jelikož jsme napsali náš úplně první chytrý kontrakt, nyní ho nasadíme na blockchain, abychom si s ním mohli hrát.

[Nasazení chytrého kontraktu na blockchain](/developers/docs/smart-contracts/deploying/) je ve skutečnosti jen odeslání transakce obsahující kód zkompilovaného chytrého kontraktu bez zadání jakýchkoli příjemců.

Nejprve [zkompilujeme kontrakt](/developers/docs/smart-contracts/compiling/) kliknutím na ikonu kompilace na levé straně:

![Ikona kompilace na panelu nástrojů Remixu](./remix-compile-button.png)

Poté klikněte na tlačítko kompilace:

![Tlačítko kompilace v kompilátoru Solidity v Remixu](./remix-compile.png)

Můžete si vybrat možnost „Auto compile“, takže se kontrakt vždy zkompiluje, když uložíte obsah v textovém editoru.

Poté přejděte na obrazovku „deploy and run transactions“:

![Ikona nasazení na panelu nástrojů Remixu](./remix-deploy.png)

Jakmile budete na obrazovce „deploy and run transactions“, zkontrolujte, zda se zobrazuje název vašeho kontraktu, a klikněte na Deploy. Jak můžete vidět v horní části panelu, aktuální prostředí je „Remix VM“ (následované názvem upgradu sítě, například „Remix VM (Fusaka)“). To znamená, že náš chytrý kontrakt nasadíme a budeme s ním interagovat na blockchainu simulovaném ve vašem prohlížeči, abychom mohli testovat rychleji a bez jakýchkoli poplatků. Pro nasazení do skutečné sítě, jako je testnet, byste si vybrali jiné prostředí, například peněženku v prohlížeči.

![Tlačítko nasazení v kompilátoru Solidity v Remixu](./remix-deploy-button.png)

Jakmile kliknete na tlačítko „Deploy“, uvidíte, že se váš kontrakt objeví dole. Kliknutím na šipku vlevo jej rozbalte, abychom viděli obsah našeho kontraktu. Toto je naše proměnná `count`, naše funkce `increment()` a getter `getCount()`.

Pokud kliknete na tlačítko `count` nebo `getCount`, ve skutečnosti se načte obsah proměnné `count` kontraktu a zobrazí se. Jelikož jsme funkci `increment` ještě nezavolali, mělo by se zobrazit 0.

![Tlačítko funkce v kompilátoru Solidity v Remixu](./remix-function-button.png)

Nyní zavolejme funkci `increment` kliknutím na tlačítko. Ve spodní části okna uvidíte logy provedených transakcí. Uvidíte, že logy se liší, když stisknete tlačítko pro načtení dat místo tlačítka `increment`. Je to proto, že čtení dat na blockchainu nevyžaduje žádné transakce (zápis) ani poplatky. Protože pouze úprava stavu blockchainu vyžaduje provedení transakce:

![Log transakcí](./transaction-log.png)

Po stisknutí tlačítka increment, které vygeneruje transakci pro volání naší funkce `increment()`, pokud klikneme zpět na tlačítka count nebo getCount, přečteme nově aktualizovaný stav našeho chytrého kontraktu, přičemž proměnná count bude větší než 0.

![Nově aktualizovaný stav chytrého kontraktu](./updated-state.png)

V dalším tutoriálu se podíváme na to, [jak můžete do svých chytrých kontraktů přidat události](/developers/tutorials/logging-events-smart-contracts/). Logování událostí je pohodlný způsob, jak ladit váš chytrý kontrakt a pochopit, co se děje při volání funkce.
