---
title: "Byl jsem podveden nebo jsem přišel o prostředky"
metaTitle: "Pomoc a hlášení podvodů"
description: "Co dělat, pokud jste se stali obětí podvodu, jak zabezpečit zbývající aktiva a kde nahlásit podvod."
lang: cs
---

Podvody s kryptoměnami cílí na lidi všech úrovní zkušeností, včetně profesionálů v oblasti financí a technologií. Nejste v tom sami a to, že jste tady, je správný první krok.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Nikdo nemůže zvrátit transakce na blockchainu.** Pokud vás někdo kontaktuje s tvrzením, že dokáže za poplatek získat vaše prostředky zpět, jde téměř jistě o další podvod. Viz [podvody s obnovou prostředků](#recovery-scams) níže.

</AlertDescription>
</AlertContent>
</Alert>

## Co se stalo? {#what-happened}

- [Poslal jsem krypto podvodníkovi nebo jsem podepsal něco, co jsem neměl](#secure-assets)
- [Můj účet na burze byl hacknut nebo nemohu vybrat své prostředky](#exchanges)
- [Koupil jsem token, který je bezcenný nebo ho nemohu prodat](#worthless-tokens)
- [Koupil jsem testnetové ETH nebo tokeny](#testnet-tokens)
- [Někdo mi nabízí obnovu mých prostředků](#recovery-scams)

## Zabezpečte svá zbývající aktiva {#secure-assets}

Pokud jste interagovali s podvodníkem nebo máte podezření, že je vaše peněženka kompromitována, okamžitě podnikněte tyto kroky. Pokud je váš účet prázdný, neposílejte na něj ETH na zaplacení poplatků: kompromitovaný účet může být nastaven tak, aby okamžitě sebral cokoliv, co na něj dorazí.

1. **Přesuňte zbývající prostředky** do nové peněženky s **novou obnovovací frází**, vytvořené na zařízení, kterému důvěřujete. Nový účet ve stejné peněžence není bezpečný
2. **Zrušte schválení tokenů.** Podvodníci vás často zmanipulují ke schválení neomezeného utrácení tokenů. Zrušení těchto oprávnění zabrání dalšímu vysávání vaší peněženky. Pokud byla odhalena vaše obnovovací fráze nebo soukromý klíč, tento krok přeskočte: podvodník může vaše tokeny přesunout přímo, takže tento účet považujte za ztracený
3. **Změňte hesla** u všech účtů na burzách, které by mohly být propojeny
4. **Povolte dvoufázové ověření (2FA)** u všech účtů souvisejících s kryptem
5. **Zkontrolujte, zda váš účet není propojen s cizím kódem.** Podvodníci vás mohou zmanipulovat k podepsání „delegace účtu“, která jim umožní váš účet ovládat. [Zkontrolujte to a odstraňte ji](/guides/how-to-check-and-remove-eip-7702-delegation/), pokud jste ji nenastavili sami. Stejně jako u zrušení schválení to pomůže pouze v případě, že je vaše obnovovací fráze stále v bezpečí

Pokud jsou vaše prostředky právě teď vysávány, [SEAL 911](https://securityalliance.org/our-work/seal-911) vás spojí s dobrovolnými bezpečnostními výzkumníky, kteří reagují na aktivní hacky. Kontaktujte je pouze přes jejich oficiální webové stránky, protože podvodníci se také vydávají za pomocníky s obnovou.

### Jak zrušit schválení tokenů {#revoke-approvals}

Když interagujete s decentralizovanou aplikací (dapp) nebo chytrým kontraktem, možná jste jim udělili oprávnění utrácet vaše tokeny. Pokud vás podvodník zmanipuloval ke schválení škodlivého kontraktu, může pokračovat ve vysávání vašich tokenů i po počátečním podvodu.

K ověření a zrušení schválení použijte tyto nástroje:

- [Revoke.cash](https://revoke.cash/): připojte svou peněženku, abyste viděli všechna aktivní schválení a mohli je zrušit
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): zkontrolujte a zrušte schválení přes Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): zkontrolujte a zrušte schválení přes Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Podrobný průvodce: Jak zrušit přístup k tokenům
</DocLink>

## Pokud používáte centralizovanou burzu {#exchanges}

Burzy jako Coinbase, Kraken nebo Binance drží krypto vaším jménem. Na rozdíl od peněženky, kterou ovládáte, mohou někdy zmrazit nebo obnovit prostředky, které jsou stále na jejich platformě, takže je rychle kontaktujte.

- **Pokud byl váš účet na burze hacknut,** okamžitě kontaktujte tým podpory burzy, ale pouze přes její oficiální webové stránky nebo aplikaci. Falešné účty podpory na sociálních sítích a v reklamách ve vyhledávání cílí na lidi přesně v této situaci. Poté si změňte heslo, znovu nastavte dvoufázové ověření a zkontrolujte adresy pro výběr, API klíče nebo zařízení, která nepoznáváte
- **Pokud jste poslali krypto z burzy podvodníkovi,** burza nemůže výběr zvrátit. Přesto to nahlaste burze a orgánům činným v trestním řízení. Pokud prostředky dorazily na jinou burzu, tato burza je možná bude moci zmrazit
- **Pokud vám „platforma“ nedovolí vybrat prostředky,** dokud nejprve nezaplatíte poplatek, daň nebo zálohu, jde o podvod. Přestaňte posílat peníze. Skutečné burzy odečítají poplatky z vašeho zůstatku; nikdy vás nežádají, abyste nejprve poslali více
- **Pokud burza ukončí činnost nebo zmrazí výběry,** získání peněz zpět obvykle probíhá prostřednictvím oficiálního právního procesu, jako je nárok v rámci insolvenčního řízení. Podvodníci posílají falešné e-maily „nárokujte si své prostředky“, které zobrazují název burzy, ale pocházejí z jiné adresy, takže zkontrolujte celou e-mailovou adresu odesílatele, nejen jméno, a sledujte pouze odkazy z oficiálních webových stránek burzy nebo od soudem jmenovaného správce

## Pokud jste koupili bezcenný token {#worthless-tokens}

Kdokoli může vytvořit token, dát mu jakékoli jméno a zařídit, aby vypadal hodnotně, včetně kopie skutečného tokenu. Pokud jste koupili takový, který spadl na nulu, nelze ho prodat nebo se ukázal jako falešný:

- **Neposílejte další peníze** ani neschvalujte nic k jeho „odemknutí“ nebo prodeji. Tokeny vytvořené tak, že je může prodat pouze tvůrce, jsou běžnou pastí
- **Ignorujte tokeny, které jste nečekali.** Pokud vám nějaký dorazil do peněženky, nenavštěvujte odkazy v jeho názvu ani se ho nesnažte prodat
- **Zkontrolujte adresu kontraktu** s tou, která je uvedena na oficiálních webových stránkách projektu, než si znovu něco koupíte
- **Nahlaste adresu kontraktu tokenu** na Chainabuse nebo Etherscanu, abyste varovali ostatní

Ztráty z tokenu, který ztratil hodnotu, obvykle nelze získat zpět a anonymní tvůrci, kteří opustí projekt s penězi investorů („rug pull“), jsou dopadeni jen zřídka.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Jak identifikovat podvodné tokeny
</DocLink>

## Pokud jste koupili testnetové ETH nebo tokeny {#testnet-tokens}

Testnety jsou cvičné sítě pro vývojáře. Jejich ETH a tokeny, jako je Sepolia ETH, mají být zdarma a nemají **žádnou skutečnou hodnotu**. Pokud vám někdo prodal testnetové tokeny, jako by byly skutečné, nebo slíbil, že je převede na skutečné ETH, byl to podvod.

Pokud vaše peněženka ukazuje zůstatek, který jste nečekali, zkontrolujte, na jaké je síti. Vývojáři, kteří potřebují testnetové ETH, ho mohou získat zdarma z [faucetů](/developers/docs/networks/#sepolia).

## Nahlaste podvodné adresy a webové stránky {#report}

Nahlášení pomáhá varovat ostatní uživatele a může pomoci při vyšetřování orgánům činným v trestním řízení. Vše zdokumentujte: hashe transakcí, adresy peněženek, snímky obrazovky a jakoukoli komunikaci s podvodníkem.

### Nahlaste podvodnou adresu {#report-address}

- [Chainabuse](https://www.chainabuse.com/): komunitou spravovaná databáze pro hlášení podvodů. Odešlete hlášení a vyhledejte známé podvodné adresy
- [Nahlášení na Etherscanu](https://info.etherscan.com/report-address/): označte adresu na nejpoužívanějším prohlížeči bloků Etherea
- [CryptoScamDB](https://cryptoscamdb.org/): open-source databáze sledující podvody s kryptoměnami

### Nahlaste podvodnou webovou stránku nebo účet na sociálních sítích {#report-website}

- [PhishTank](https://phishtank.org/): odešlete a ověřte phishingové URL adresy
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): nahlaste phishingové stránky Googlu, aby byly zablokovány v prohlížeči Chrome a dalších prohlížečích
- [Netcraft](https://report.netcraft.com/report): nahlaste škodlivé a podvodné webové stránky
- Nahlaste to přímo na platformě sociálních médií, kde k podvodu došlo (Twitter/X, Discord i Telegram mají funkce pro nahlašování)

### Nahlaste to orgánům činným v trestním řízení {#report-law-enforcement}

- **Spojené státy:** [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/)
- **Spojené království:** [Report Fraud](https://www.reportfraud.police.uk/) (Anglie, Wales a Severní Irsko; ve Skotsku volejte Police Scotland na číslo 101)
- **Evropská unie:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Ostatní země:** podejte trestní oznámení na místní policii. Podvody s kryptoměnami jsou ve většině jurisdikcí trestným činem

## Analyzujte, co se stalo {#analyze}

Pochopení toho, kam vaše prostředky odešly, může pomoci při nahlašování a může podpořit snahy o jejich získání zpět, pokud prostředky skončí na centralizované burze.

- [Blockscout](https://eth.blockscout.com/): open-source prohlížeč bloků pro vyhledání jakéhokoli hashe transakce nebo adresy peněženky, abyste viděli, kam byly prostředky odeslány
- [Etherscan](https://etherscan.io/): vyhledejte jakýkoli hash transakce nebo adresu peněženky, abyste viděli, kam byly prostředky odeslány
- [Vyhledávání na Chainabuse](https://www.chainabuse.com/): zkontrolujte, zda adresa již nebyla nahlášena jinými oběťmi
- [MetaSleuth](https://metasleuth.io/) od BlockSec: nástroj pro vizuální sledování transakcí, který mapuje toky prostředků

**Pokud byly prostředky odeslány na centralizovanou burzu** (jako Coinbase, Binance, Kraken), okamžitě kontaktujte jejich tým podpory s podrobnostmi o transakci. Burzy mohou někdy zmrazit účty označené pro podvod.

## Krutá pravda {#hard-truth}

Protože je Ethereum decentralizované, žádná centrální autorita nemůže zvrátit transakce ani získat zpět ukradené prostředky. Jakmile je transakce potvrzena na blockchainu, je konečná.

Nahlašování má přesto smysl. Hlášení pomáhají orgánům činným v trestním řízení sledovat organizované podvodné skupiny a označení adres na Chainabuse a Etherscanu varuje budoucí potenciální oběti.

## Dávejte si pozor na podvody s obnovou prostředků {#recovery-scams}

Podvody s obnovou prostředků se specificky zaměřují na lidi, kteří již o prostředky přišli. Podvodníci sledují sociální sítě a hledají lidi, kteří mluví o tom, že byli podvedeni, a poté je kontaktují a vydávají se za "vyšetřovatele blockchainu" nebo "experty na obnovu krypta".

Slibují, že za poplatek předem vystopují a získají zpět vaše ukradené krypto. Jakmile zaplatíte, zmizí. Někteří se vydávají za policii nebo vládní agentury, případně vás odkážou na falešné webové stránky pro hlášení trestných činů, proto adresu oficiální stránky pro hlášení zadejte do prohlížeče sami.

**Žádná legitimní služba nemůže zvrátit transakce na blockchainu.** Každý, kdo to slibuje, lže. Jedná se o jeden z nejběžnějších následných podvodů.

## Typy podvodů, na které si dát pozor {#scam-types}

Podvodníci znovu používají stejnou hrstku triků, od falešných rozdávání (giveaways) a vydávání se za někoho jiného až po pasti s podpisy. Naučit se je rozpoznat je nejlepší způsob, jak se vyhnout tomu, abyste se znovu stali terčem: podívejte se, [jak rozpoznat krypto podvody](/security/scams/).
