---
title: "Zostałem oszukany lub straciłem środki"
metaTitle: "Pomoc i zgłaszanie oszustw"
description: "Co zrobić, jeśli padłeś ofiarą oszustwa, jak zabezpieczyć pozostałe aktywa i gdzie zgłosić przestępstwo."
lang: pl
---

Oszustwa związane z kryptowalutami dotykają ludzi na wszystkich poziomach doświadczenia, w tym profesjonalistów z branży finansowej i technologicznej. Nie jesteś sam, a to, że tu jesteś, to właściwy pierwszy krok.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Nikt nie może cofnąć transakcji na blockchainie.** Jeśli ktoś kontaktuje się z Tobą, twierdząc, że może odzyskać Twoje środki za opłatą, jest to prawie na pewno kolejne oszustwo. Zobacz [oszustwa na odzyskiwanie środków](#recovery-scams) poniżej.

</AlertDescription>
</AlertContent>
</Alert>

## Co się stało? {#what-happened}

- [Wysłałem krypto do oszusta lub podpisałem coś, czego nie powinienem](#secure-assets)
- [Moje konto na giełdzie zostało zhakowane lub nie mogę wypłacić środków](#exchanges)
- [Kupiłem token, który jest bezwartościowy lub którego nie mogę sprzedać](#worthless-tokens)
- [Kupiłem ETH lub tokeny w sieci testowej](#testnet-tokens)
- [Ktoś oferuje odzyskanie moich środków](#recovery-scams)

## Zabezpiecz swoje pozostałe aktywa {#secure-assets}

Jeśli wszedłeś w interakcję z oszustem lub podejrzewasz, że Twój portfel został przejęty, natychmiast podejmij te kroki. Jeśli Twoje konto jest puste, nie wysyłaj na nie ETH, aby opłacić opłaty: przejęte konto może być skonfigurowane tak, aby natychmiast przejmować wszystko, co na nie trafi.

1. **Przenieś pozostałe środki** do nowego portfela z **nową frazą odzyskiwania**, utworzonego na zaufanym urządzeniu. Nowe konto w tym samym portfelu nie jest bezpieczne
2. **Cofnij zatwierdzenia tokenów.** Oszuści często podstępem nakłaniają do zatwierdzenia nielimitowanego wydawania tokenów. Cofnięcie tych uprawnień zapobiega dalszemu opróżnianiu portfela. Jeśli Twoja fraza odzyskiwania lub klucz prywatny zostały ujawnione, pomiń ten krok: oszust może bezpośrednio przenieść Twoje tokeny, więc potraktuj to konto jako stracone
3. **Zmień hasła** na wszelkich powiązanych kontach giełdowych
4. **Włącz uwierzytelnianie dwuskładnikowe (2FA)** na wszystkich kontach związanych z krypto
5. **Sprawdź, czy Twoje konto jest powiązane z cudzym kodem.** Oszuści mogą podstępem nakłonić Cię do podpisania „delegowania konta” (account delegation), co pozwala im kontrolować Twoje konto. [Sprawdź to i usuń powiązanie](/guides/how-to-check-and-remove-eip-7702-delegation/), jeśli sam go nie konfigurowałeś. Podobnie jak w przypadku cofania zatwierdzeń, pomaga to tylko wtedy, gdy Twoja fraza odzyskiwania jest nadal bezpieczna

Jeśli środki są właśnie w tej chwili wyprowadzane, [SEAL 911](https://securityalliance.org/our-work/seal-911) łączy Cię z wolontariuszami zajmującymi się badaniem bezpieczeństwa, którzy reagują na aktywne ataki. Kontaktuj się z nimi wyłącznie przez ich oficjalną stronę internetową, ponieważ oszuści również podszywają się pod osoby pomagające w odzyskiwaniu środków.

### Jak cofnąć zatwierdzenia tokenów {#revoke-approvals}

Kiedy wchodzisz w interakcję ze zdecentralizowaną aplikacją (dapp) lub inteligentnym kontraktem, mogłeś udzielić im pozwolenia na wydawanie Twoich tokenów. Jeśli oszust podstępem nakłonił Cię do zatwierdzenia złośliwego kontraktu, może on nadal opróżniać Twoje tokeny nawet po początkowym oszustwie.

Użyj tych narzędzi, aby sprawdzić i cofnąć zatwierdzenia:

- [Revoke.cash](https://revoke.cash/): podłącz swój portfel, aby zobaczyć wszystkie aktywne zatwierdzenia i je cofnąć
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): sprawdź i cofnij zatwierdzenia za pomocą Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): sprawdź i cofnij zatwierdzenia za pomocą Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Przewodnik krok po kroku: Jak cofnąć dostęp do tokenów
</DocLink>

## Jeśli korzystasz ze scentralizowanej giełdy {#exchanges}

Giełdy takie jak Coinbase, Kraken czy Binance przechowują krypto w Twoim imieniu. W przeciwieństwie do portfela, który kontrolujesz, czasami mogą one zamrozić lub odzyskać środki, które wciąż znajdują się na ich platformie, dlatego skontaktuj się z nimi jak najszybciej.

- **Jeśli Twoje konto na giełdzie zostało zhakowane,** natychmiast skontaktuj się z zespołem wsparcia giełdy, ale tylko przez jej oficjalną stronę internetową lub aplikację. Fałszywe konta wsparcia w mediach społecznościowych i reklamach w wyszukiwarkach celują w osoby znajdujące się dokładnie w takiej sytuacji. Następnie zmień hasło, ponownie skonfiguruj uwierzytelnianie dwuskładnikowe i sprawdź, czy nie ma adresów wypłat, kluczy API lub urządzeń, których nie rozpoznajesz
- **Jeśli wysłałeś krypto z giełdy do oszusta,** giełda nie może cofnąć wypłaty. Mimo to zgłoś to giełdzie i organom ścigania. Jeśli środki trafiły na inną giełdę, ta giełda może być w stanie je zamrozić
- **Jeśli „platforma” nie pozwala Ci na wypłatę,** dopóki najpierw nie zapłacisz opłaty, podatku lub depozytu, jest to oszustwo. Przestań wysyłać pieniądze. Prawdziwe giełdy potrącają opłaty z Twojego salda; nigdy nie proszą o wcześniejsze wysłanie dodatkowych środków
- **Jeśli giełda zostanie zamknięta lub zamrozi wypłaty,** odzyskanie pieniędzy zazwyczaj odbywa się w ramach oficjalnego procesu prawnego, takiego jak roszczenie upadłościowe. Oszuści wysyłają fałszywe e-maile z prośbą o „odebranie środków”, które zawierają nazwę giełdy, ale pochodzą z innego adresu, dlatego sprawdzaj pełny adres e-mail nadawcy, a nie tylko nazwę, i klikaj tylko w linki z oficjalnej strony giełdy lub od wyznaczonego przez sąd syndyka

## Jeśli kupiłeś bezwartościowy token {#worthless-tokens}

Każdy może stworzyć token, nadać mu dowolną nazwę i sprawić, by wyglądał na wartościowy, w tym stworzyć kopię prawdziwego tokena. Jeśli kupiłeś taki, którego wartość spadła do zera, nie można go sprzedać lub okazał się fałszywy:

- **Nie wysyłaj więcej pieniędzy** ani nie zatwierdzaj niczego, aby go „odblokować” lub sprzedać. Tokeny zbudowane tak, że tylko twórca może je sprzedać, to powszechna pułapka
- **Ignoruj tokeny, których się nie spodziewałeś.** Jeśli jakiś pojawił się w Twoim portfelu, nie wchodź w linki zawarte w jego nazwie ani nie próbuj go sprzedawać
- **Sprawdź adres kontraktu** z tym podanym na oficjalnej stronie projektu, zanim ponownie cokolwiek kupisz
- **Zgłoś adres kontraktu tokena** na Chainabuse lub Etherscan, aby ostrzec innych

Strat z powodu utraty wartości tokena zazwyczaj nie da się odzyskać, a anonimowi twórcy, którzy porzucają projekt z pieniędzmi inwestorów („rug pull”), rzadko zostają złapani.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Jak rozpoznać fałszywe tokeny
</DocLink>

## Jeśli kupiłeś ETH lub tokeny w sieci testowej {#testnet-tokens}

Sieci testowe to sieci ćwiczeniowe dla deweloperów. Ich ETH i tokeny, takie jak Sepolia ETH, mają być darmowe i **nie mają rzeczywistej wartości**. Jeśli ktoś sprzedał Ci tokeny z sieci testowej tak, jakby były prawdziwe, lub obiecał zamienić je na prawdziwe ETH, było to oszustwo.

Jeśli Twój portfel pokazuje saldo, którego się nie spodziewałeś, sprawdź, w jakiej jest sieci. Deweloperzy, którzy potrzebują ETH w sieci testowej, mogą je otrzymać za darmo z [kraników](/developers/docs/networks/#sepolia).

## Zgłaszaj adresy i strony internetowe oszustów {#report}

Zgłaszanie pomaga ostrzec innych użytkowników i może pomóc w dochodzeniach organów ścigania. Dokumentuj wszystko: hashe transakcji, adresy portfeli, zrzuty ekranu i wszelką komunikację z oszustem.

### Zgłoś adres oszusta {#report-address}

- [Chainabuse](https://www.chainabuse.com/): napędzana przez społeczność baza danych do zgłaszania oszustw i wyłudzeń. Przesyłaj zgłoszenia i wyszukuj znane adresy oszustów
- [Zgłoszenie Etherscan](https://info.etherscan.com/report-address/): oflaguj adres w najczęściej używanym eksploratorze bloków Ethereum
- [CryptoScamDB](https://cryptoscamdb.org/): baza danych open-source śledząca oszustwa związane z kryptowalutami

### Zgłoś fałszywą stronę internetową lub konto w mediach społecznościowych {#report-website}

- [PhishTank](https://phishtank.org/): przesyłaj i weryfikuj adresy URL służące do phishingu
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): zgłaszaj strony phishingowe do Google, aby zostały zablokowane w Chrome i innych przeglądarkach
- [Netcraft](https://report.netcraft.com/report): zgłaszaj złośliwe i fałszywe strony internetowe
- Zgłoś bezpośrednio na platformie mediów społecznościowych, na której doszło do oszustwa (Twitter/X, Discord, Telegram – wszystkie mają funkcje zgłaszania)

### Zgłoś organom ścigania {#report-law-enforcement}

- **Stany Zjednoczone:** [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/)
- **Wielka Brytania:** [Report Fraud](https://www.reportfraud.police.uk/) (Anglia, Walia i Irlandia Północna; w Szkocji zadzwoń na Police Scotland pod numer 101)
- **Unia Europejska:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Inne kraje:** złóż zawiadomienie na lokalnym posterunku policji. Oszustwa związane z kryptowalutami są przestępstwem w większości jurysdykcji

## Przeanalizuj, co się stało {#analyze}

Zrozumienie, gdzie trafiły Twoje środki, może pomóc w zgłoszeniach i wesprzeć próby ich odzyskania, jeśli trafią one na scentralizowaną giełdę.

- [Blockscout](https://eth.blockscout.com/): eksplorator bloków open-source do wyszukiwania dowolnego hasha transakcji lub adresu portfela, aby zobaczyć, gdzie zostały wysłane środki
- [Etherscan](https://etherscan.io/): wyszukaj dowolny hash transakcji lub adres portfela, aby zobaczyć, gdzie zostały wysłane środki
- [Wyszukiwarka Chainabuse](https://www.chainabuse.com/): sprawdź, czy adres został już zgłoszony przez inne ofiary
- [MetaSleuth](https://metasleuth.io/) od BlockSec: wizualne narzędzie do śledzenia transakcji, które mapuje przepływy środków

**Jeśli środki zostały wysłane na scentralizowaną giełdę** (taką jak Coinbase, Binance, Kraken), natychmiast skontaktuj się z ich zespołem wsparcia, podając szczegóły transakcji. Giełdy mogą czasami zamrozić konta oflagowane z powodu oszustwa.

## Bolesna prawda {#hard-truth}

Ponieważ Ethereum jest zdecentralizowane, żaden centralny organ nie może cofnąć transakcji ani odzyskać skradzionych środków. Gdy transakcja zostanie potwierdzona na blockchainie, jest ostateczna.

Zgłaszanie jest nadal cenne. Zgłoszenia pomagają organom ścigania śledzić zorganizowane grupy przestępcze, a flagowanie adresów w Chainabuse i Etherscan ostrzega przyszłe potencjalne ofiary.

## Uważaj na oszustwa na odzyskiwanie środków {#recovery-scams}

Oszustwa na odzyskiwanie środków są wymierzone w osoby, które już straciły swoje fundusze. Oszuści monitorują media społecznościowe w poszukiwaniu osób mówiących o tym, że zostały oszukane, a następnie kontaktują się z nimi, podając się za „śledczych blockchain” lub „ekspertów od odzyskiwania krypto”.

Obiecują wyśledzić i odzyskać Twoje skradzione krypto za opłatą z góry. Po zapłaceniu znikają. Niektórzy podszywają się pod policję lub agencje rządowe, albo odsyłają na fałszywe strony do zgłaszania przestępstw, dlatego samodzielnie wpisuj adres oficjalnej strony do zgłaszania w swojej przeglądarce.

**Żadna legalna usługa nie może cofnąć transakcji na blockchainie.** Każdy, kto to obiecuje, kłamie. Jest to jedno z najczęstszych oszustw wtórnych.

## Rodzaje oszustw, na które należy uważać {#scam-types}

Oszuści wielokrotnie używają tych samych kilku sztuczek, od fałszywych rozdań (giveaways) i podszywania się pod inne osoby, po pułapki z podpisami. Poznanie ich to najlepszy sposób, aby uniknąć ponownego stania się celem: zobacz, [jak rozpoznać oszustwa krypto](/security/scams/).
