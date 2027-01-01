---
title: "Jak by kvantové počítání a umělá inteligence mohly změnit digitální bezpečnost"
metaTitle: "Kvantové počítání a umělá inteligence vysvětlené na příkladu platby"
description: "Sledujte platbu ze své peněženky do sítě Ethereum a zjistěte, jak kvantové počítání a umělá inteligence představují různé výzvy pro digitální bezpečnost."
lang: cs
---

Představte si, že posíláte příteli 0,1 ETH. Za touto jednoduchou platbou vaše peněženka dokazuje, že jste ji autorizovali, a Ethereum kontroluje, zda dodržuje pravidla.

Kvantové počítání a umělá inteligence (AI) by mohly oslabit některé bezpečnostní předpoklady, na kterých oba tyto kroky stojí. Stejné otázky jsou důležité i pro banky, prohlížeče a další digitální služby.

## Kdo platbu autorizoval? {#authorization}

Vaše [peněženka](/wallets/) používá soukromý klíč k vytvoření digitálního podpisu pro transakci. Změňte částku nebo příjemce a podpis se již nebude shodovat. Ostatní počítače jej mohou zkontrolovat, aniž by se dozvěděly váš soukromý klíč.

U většiny účtů na Ethereu to spoléhá na výpočet, který je snadné provést jedním směrem a extrémně obtížné zvrátit. Dostatečně výkonný kvantový počítač by mohl získat soukromý klíč z veřejného klíče a použít jej k padělání podpisu. Veřejný klíč účtu se stane viditelným, jakmile odešle transakci.

Žádný veřejně předvedený kvantový počítač to dnes s účty na Ethereu nedokáže. Nadace Ethereum také očekává, že AI zlepší metody používané k útokům na kryptografii, ale dnes není známa žádná technika AI, která by prolomila podpisy Etherea. Vývoj a testování nových metod podepisování vyžaduje čas, a proto tyto práce již začaly.

## Dodržel software pravidla? {#software}

Předpokládejme, že aplikace rozděluje účet za večeři. Vy schválíte jednu platbu a [chytrý kontrakt](/smart-contracts/) rozdělí peníze mezi tři přátele. Co když kvůli chybě v zaokrouhlování zůstanou nějaké peníze uvízlé v kontraktu?

Nástroje AI mohou lidem pomoci hledat podobné chyby v tisících řádcích kódu. Tým vyvíjející aplikaci může před vydáním softwaru otestovat neobvyklé případy. Útočník by mohl použít podobné nástroje k odhalení stejné chyby v aplikaci, kterou už lidé používají.

Platný podpis říká síti, že jste transakci schválili. Nemůže vám ale říct, zda kód dělá to, co jste očekávali.

## Proč to vyžaduje koordinaci? {#coordination}

Když vaše peněženka začne vytvářet nový druh podpisu, počítače, které jej kontrolují, mu musí také rozumět. Přidání nového podpisu samo o sobě nestačí: původní klíč účtu musí být vyřazen, aby již nemohl schválit platbu.

To je důvod, proč změna v Ethereu, aktualizace peněženky a změna vašeho vlastního účtu mohou proběhnout v různou dobu.

## Zjistěte více {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Kvantové výpočty" description="Mohl by někdo zfalšovat důkaz, že jste schválili platbu?" ctaLabel="Přečtěte si o kvantové odolnosti" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Umělá inteligence" description="Mohl by někdo najít chybu v softwaru, který zpracovává vaši platbu?" ctaLabel="Přečtěte si o odolnosti vůči AI" href="/roadmap/security/ai-resilience/" />

</Grid>

Obě jsou součástí [bezpečnostní roadmapy Etherea](/roadmap/security/).

## Kde mohu tuto práci sledovat? {#follow}

Většina držitelů dnes nemá žádný důvod přesouvat své ETH kvůli kvantovému počítání. Nikdy nesdílejte svou obnovovací frázi s nikým, kdo nabízí aktualizaci, a [naučte se, jak rozpoznat podvody](/security/scams/).

<Card size="lg" title="Sledujte práci Etherea v oblasti postkvantové a AI bezpečnosti" description="Najděte nejnovější pokyny pro svou roli, plán implementace, výzkum a odpovědi na časté dotazy na pq.ethereum.org." ctaLabel="Najděte pokyny pro svou situaci" href="https://pq.ethereum.org/for-you/" />

- [Plán implementace](https://pq.ethereum.org/plan/)
- [Nejnovější aktualizace](https://pq.ethereum.org/updates/)
- [Otázky a odpovědi](https://pq.ethereum.org/faq/)
