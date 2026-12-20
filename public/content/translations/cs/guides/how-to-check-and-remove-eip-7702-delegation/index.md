---
title: Jak zkontrolovat a odstranit delegaci EIP-7702
description: "Podrobný průvodce delegacemi EIP-7702: zkontrolujte, zda váš účet na Ethereu spouští kód chytrého kontraktu, rozhodněte se, zda je to bezpečné, a odstraňte jej."
lang: cs
---

Od [aktualizace Pectra](/roadmap/pectra/) v květnu 2025 může běžný účet na Ethereu předat své chování [chytrému kontraktu](/glossary/#smart-contract). Tomu se říká **delegace EIP-7702**. Peněženky to využívají pro užitečné funkce, jako je dávkování několika akcí do jedné transakce nebo umožnění někomu jinému zaplatit váš [gas](/glossary/#gas). Jeden podpis však může také dát kontraktu kontrolu nad vším na vašem účtu.

Tento průvodce vám ukáže, jak zkontrolovat, zda má váš účet delegaci, jak se rozhodnout, zda je to ta, kterou očekáváte, a jak ji odstranit.

## Co to vlastně delegace je {#what-a-delegation-is}

Představte si to jako plnou moc. Váš účet si zachovává svou adresu, svůj zůstatek a svůj soukromý klíč, ale kdykoli je zavolán nebo přijme ETH, spustí kód kontraktu, na který jste delegovali.

Předem je dobré vědět tři věci:

- **Zůstává v platnosti.** Delegace nevyprší. Zůstává, dokud ji nenahradíte nebo nevymažete.
- **Může platit na více než jedné síti.** Některé delegace jsou podepsány tak, aby fungovaly na každé síti, která podporuje EIP-7702, nejen na té, kterou jste používali.
- **Váš soukromý klíč stále funguje.** Delegování vás neodstřihne. Váš klíč může stále nahradit nebo vymazat delegaci, pokud ho nemá nikdo jiný.

## Krok 1: Zkontrolujte svůj účet {#step-1-check-your-account}

1. Vyhledejte svou adresu v prohlížeči bloků, jako je [Blockscout](https://eth.blockscout.com/) nebo [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) také uvádí delegace napříč mnoha sítěmi na své kartě „Delegations“, ale nemůže je odstranit.
2. Na stránce adresy hledejte řádek zobrazující delegovanou adresu nebo „EIP-7702“. Pokud tam je, váš účet je delegován a zobrazený název nebo adresa je kontrakt, který váš účet nyní spouští.
3. **Zopakujte to na každé síti, kterou používáte**, včetně těch, kde je váš zůstatek momentálně nulový. Delegace tam může sebrat cokoli, co pošlete příště. Delegace na jedné síti se nezobrazí v prohlížeči jiné sítě.

Pokud tam žádná delegace není, není na dané síti co odstraňovat.

Pokud se raději nechcete spoléhat na štítky prohlížeče: kód delegovaného účtu je dlouhý 23 bajtů, `0xef0100` následovaný 20bajtovou adresou kontraktu, na který deleguje. Běžný účet bez delegace nemá vůbec žádný kód. Vývojáři mohou tento kód číst přímo pomocí metody JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Krok 2: Rozhodněte se, zda to očekáváte {#step-2-decide-whether-you-expect-it}

Zeptejte se sami sebe:

- **Zapnuli jste vědomě funkci „chytrý účet“ ve své peněžence?** Pokud ano, vaše peněženka by měla rozpoznat kontrakt, který nastavila.
- **Pojmenovává ho prohlížeč podle vaší peněženky?** Prohlížeče označují běžné kontrakty peněženek jménem. Jméno, které odpovídá vaší peněžence, je dobré znamení. Nepojmenovaný nebo neověřený kontrakt nikoli. ethereum.org také udržuje krátký seznam [známých implementací](/roadmap/pectra/7702/#known-implementations), které prošly auditem.
- **Požádala vás nějaká webová stránka o jeho podepsání?** Podle standardu EIP-7702 by vás aplikace neměly žádat o podepsání delegace a peněženky by jim to neměly dovolit. Webová stránka, která o to žádá, je varovným signálem.

Každá delegace potřebuje podpis vašeho soukromého klíče. Pokud kontrakt nepoznáváte a nenastavili jste ho přes svou peněženku, buď jste podepsali něco, aniž byste si uvědomili, co to je, nebo má váš klíč někdo jiný. **Pokud nemůžete vyloučit druhou možnost, přejděte rovnou na Krok 4.** Odstranění delegace nepomůže, dokud má útočník stále váš klíč.

## Krok 3: Odstraňte delegaci {#step-3-remove-the-delegation}

Delegaci odstraníte podepsáním nové, která ukazuje na **nulovou adresu** (`0x0000000000000000000000000000000000000000`). Tím se vymaže kód vašeho účtu a stane se z něj opět obyčejný účet.

1. **Použijte možnost ve své peněžence.** Některé peněženky to nazývají „odstranit delegaci“, „zrušit“ nebo „přepnout na standardní účet“. Pokud to vaše nenabízí, zeptejte se poskytovatele vaší peněženky. Delegaci odstraňujte pouze zevnitř vaší peněženky: webová stránka, která nabízí, že to udělá tím, že vás požádá o podpis, je podvod.
2. **Nedobíjejte kompromitovaný účet, abyste zaplatili poplatek.** Škodlivý delegovaný kontrakt se spustí pokaždé, když váš účet přijme ETH, takže může být napsán tak, aby toto ETH okamžitě sebral. Pokud účet nemá žádné ETH na poplatek a nemůžete nějaké bezpečně přidat, považujte ho za ztracený a přejděte na Krok 4.
3. **Potvrďte, že to fungovalo.** Znovu si vyhledejte svou adresu. Delegovaná adresa by měla být pryč.
4. **Zopakujte to na každé zasažené síti.**

## Krok 4: Když odstranění nestačí {#step-4-when-removing-it-isnt-enough}

Odstranění delegace opraví pouze delegaci. Přesuňte své prostředky do **nové peněženky s novou obnovovací frází**, pokud:

- si nepamatujete, že byste podepsali cokoli, co by tuto delegaci nastavilo,
- jste zadali svou obnovovací frázi nebo soukromý klíč do jakékoli webové stránky nebo aplikace,
- prostředky nadále opouštějí váš účet i po odstranění delegace, nebo
- nemůžete delegaci odstranit.

Poté zkontrolujte svůj starý účet také na schválení tokenů pomocí našeho průvodce, [jak zrušit přístup chytrého kontraktu](/guides/how-to-revoke-token-access/).

## Jak se tomu v budoucnu vyhnout {#how-to-avoid-this}

- **Nikdy nepodepisujte delegaci, o kterou žádá webová stránka.** Místo toho použijte vlastní funkce chytrého účtu vaší peněženky.
- **Čtěte každou žádost o podpis.** Pokud vaše peněženka zobrazuje kontrakt, který nepoznáváte, nebo říká, že měníte kód svého účtu, zastavte se.
- **Pro cokoli většího používejte hardwarovou peněženku.** [Pokyny pro hardwarové peněženky](/roadmap/pectra/7702/#hardware-wallet-guidelines) na ethereum.org říkají, že hardwarové peněženky by neměly vystavovat libovolnou delegaci a měly by používat seznam důvěryhodných delegujících kontraktů.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Chcete se dozvědět více?</div>
<ButtonLink href="/guides/">
Podívejte se na naše další průvodce
</ButtonLink>
</AlertContent>
</Alert>

## Často kladené dotazy {#frequently-asked-questions}

### Stojí odstranění delegace peníze? {#does-removing-a-delegation-cost-money}

Ano, malý síťový poplatek, jako u každé transakce. Platí ho ten, kdo transakci odesílá.

### Ovlivní odstranění delegace mé tokeny nebo NFT? {#will-removing-a-delegation-affect-my-assets}

Ne. Vaše aktiva zůstávají na vašem účtu. Ztratíte pouze funkce, které delegovaný kontrakt poskytoval.

### Odstranil jsem delegaci. Musím ještě zrušit schválení tokenů? {#do-i-still-need-to-revoke-approvals}

Možná. Delegace a schválení tokenu jsou dvě různé věci, takže zkontrolujte obojí.

### Může někdo delegovat můj účet bez mého podpisu? {#can-someone-delegate-without-my-signature}

Ne. Každá delegace musí být podepsána soukromým klíčem vašeho účtu. Pokud najdete nějakou, kterou jste neočekávali, buď jste podepsali něco, aniž byste si uvědomili, co to je, nebo je váš klíč kompromitován.
