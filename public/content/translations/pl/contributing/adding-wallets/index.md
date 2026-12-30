---
title: Dodawanie portfeli
description: "Zasady, którymi kierujemy się przy dodawaniu portfela do ethereum.org"
lang: pl
---

Chcemy mieć pewność, że pokazujemy różnorodne portfele obejmujące bogaty w funkcje krajobraz portfeli, aby użytkownicy mogli pewnie poruszać się po Ethereum.

Każdy może zasugerować dodanie portfela na ethereum.org. Jeśli pominęliśmy jakiś portfel, zasugeruj go!

Portfele są obecnie wymienione na stronie:

- [ethereum.org/wallets/find-wallet/](/wallets/find-wallet/)

Portfele w Ethereum szybko się zmieniają. Staraliśmy się stworzyć uczciwe ramy ich oceny na ethereum.org, ale kryteria umieszczania na liście będą się zmieniać i ewoluować z czasem.

## Ramy decyzyjne {#the-decision-framework}

### Kryteria włączenia: wymagania obowiązkowe {#the-must-haves}

- **Produkt przetestowany pod kątem bezpieczeństwa** – niezależnie od tego, czy poprzez audyt, wewnętrzny zespół ds. bezpieczeństwa, kod open source, czy inną metodę, bezpieczeństwo Twojego portfela musi być niezawodne. Zmniejsza to ryzyko dla naszych użytkowników i pokazuje nam, że traktujesz bezpieczeństwo poważnie.
- **Portfel, który działa od ponad sześciu miesięcy LUB został wydany przez grupę o ugruntowanej reputacji** – to kolejna oznaka bezpieczeństwa. Sześć miesięcy to wystarczający czas na wykrycie krytycznych błędów i luk. Wymagamy sześciu miesięcy, aby pomóc odfiltrować forki, które są szybko porzucane jako projekty.
- **Rozwijany przez aktywny zespół** – pomaga to zapewnić jakość i gwarantuje, że użytkownik otrzyma wsparcie w przypadku pytań.
- **Uczciwe i dokładne informacje o wpisie** – oczekuje się, że wszelkie sugerowane wpisy projektów będą zawierać uczciwe i dokładne informacje. Produkty, które fałszują informacje, na przykład deklarując, że produkt jest „open source”, gdy tak nie jest, zostaną usunięte.
- **Przejrzysty cennik** – płatne portfele, w tym te oparte na subskrypcji, mogą zostać dodane do listy. Wszelkie opłaty, które użytkownicy ponoszą za korzystanie z portfela, muszą być jasno określone w informacjach o produkcie.
- **Osoba kontaktowa** – punkt kontaktowy dla portfela znacznie pomoże nam w uzyskaniu dokładnych informacji w przypadku wprowadzania zmian. Ułatwi to zarządzanie aktualizacjami ethereum.org podczas gromadzenia przyszłych informacji.
- **Obsługa obecnego rynku opłat Ethereum** – Twój portfel musi obsługiwać dynamiczne opłaty transakcyjne dla konta i mechanizmów transakcji, których używa w sieci głównej Ethereum, i nie może polegać wyłącznie na przestarzałych transakcjach `gasPrice`. Może to zostać spełnione poprzez transakcje EIP-1559, EIP-7702 lub abstrakcję konta ERC-4337.
- **Dobre doświadczenie użytkownika (UX)** – chociaż UX jest subiektywne, jeśli kilku członków głównego zespołu przetestuje produkt i uzna go za trudny w użyciu, zastrzegamy sobie prawo do odrzucenia portfela i zamiast tego przekażemy przydatne sugestie dotyczące ulepszeń. Robimy to, aby chronić naszą bazę użytkowników, która składa się głównie z początkujących.
- **Skupienie na Ethereum** – portfel musi zapewniać doświadczenie skupione przede wszystkim na Ethereum. Oznacza to, że Ethereum (lub dowolna warstwa 2 (L2)) jest ustawione jako domyślna sieć, aktywa ERC są odpowiednio obsługiwane, a funkcje są dostosowane do ekosystemu Ethereum. Portfele, które w interfejsie użytkownika priorytetyzują alternatywne warstwy 1, nie będą umieszczane na liście. 

### Usuwanie produktów {#product-removals}

- **Zaktualizowane informacje** – dostawcy portfeli są odpowiedzialni za ponowne przesyłanie informacji o swoim portfelu co 6 miesięcy, aby zapewnić ważność i aktualność dostarczonych informacji (nawet jeśli nie ma zmian w ich produkcie). Jeśli zespół produktu tego nie zrobi, ethereum.org może usunąć projekt ze strony. 

### Inne kryteria: mile widziane {#the-nice-to-haves}

- **Dostępność globalna** – Twój portfel nie ma ograniczeń geograficznych ani wymogów KYC, które wykluczałyby niektóre osoby z dostępu do Twojej usługi.
- **Dostępność w wielu językach** – Twój portfel jest przetłumaczony na wiele języków, co pozwala użytkownikom na całym świecie na korzystanie z niego.
- **Open source** – cała baza kodu Twojego projektu (nie tylko moduły) powinna być dostępna i powinieneś akceptować PR-y (Pull Requests) od szerszej społeczności.
- **Niepowierniczy** – użytkownicy kontrolują swoje środki. Jeśli Twój produkt zniknie, użytkownicy nadal będą mieli dostęp do swoich środków i będą mogli je przenosić.
- **Obsługa portfeli sprzętowych** – użytkownicy mogą podłączyć swój portfel sprzętowy, aby podpisywać transakcje.
- **WalletConnect** – użytkownicy mogą łączyć się ze zdecentralizowanymi aplikacjami (dapp) za pomocą WalletConnect.
- **Importowanie punktów końcowych RPC Ethereum** – użytkownicy mogą importować dane RPC węzła, co pozwala im połączyć się z wybranym przez siebie węzłem lub innymi sieciami kompatybilnymi z EVM.
- **NFT** – użytkownicy mogą przeglądać swoje NFT i wchodzić z nimi w interakcje w portfelu.
- **Łączenie z aplikacjami Ethereum** – użytkownicy mogą łączyć się z aplikacjami Ethereum i z nich korzystać.
- **Staking** – użytkownicy mogą stakować bezpośrednio przez portfel.
- **Wymiana** – użytkownicy mogą wymieniać tokeny za pośrednictwem portfela.
- **Sieci wielołańcuchowe (multichain)** – Twój portfel domyślnie obsługuje dostęp użytkowników do wielu sieci blockchain.
- **Sieci warstwy 2** – Twój portfel domyślnie obsługuje dostęp użytkowników do sieci warstwy 2 (L2).
- **Dostosowywanie opłat za gaz** – Twój portfel pozwala użytkownikom dostosować opłaty transakcyjne lub priorytet.
- **Obsługa ENS** – Twój portfel pozwala użytkownikom wysyłać transakcje na nazwy ENS.
- **Obsługa ERC-20** – Twój portfel pozwala użytkownikom importować kontrakty tokenów ERC-20 lub automatycznie wyszukuje i wyświetla tokeny ERC-20.
- **Kupowanie krypto** – Twój portfel obsługuje bezpośrednie kupowanie i onboarding do krypto przez użytkowników.
- **Sprzedaż za waluty fiducjarne (fiat)** – Twój portfel obsługuje sprzedaż i wypłatę w walutach fiducjarnych bezpośrednio na kartę lub konto bankowe.
- **Multisig** – Twój portfel obsługuje wiele podpisów do podpisania transakcji.
- **Odzyskiwanie społecznościowe** – Twój portfel obsługuje strażników (guardians), a użytkownik może odzyskać swój portfel w przypadku utraty frazy odzyskiwania za ich pomocą.
- **Dedykowany zespół wsparcia** – Twój portfel ma dedykowany zespół wsparcia, do którego użytkownicy mogą się zwrócić w przypadku problemów.
- **Zasoby edukacyjne/dokumentacja** – Twój produkt powinien mieć dobrze zaprojektowany proces onboardingu, aby pomagać i edukować użytkowników. Lub dowody na istnienie treści instruktażowych, takich jak artykuły czy filmy.

## Dodawanie portfela {#adding-a-wallet}

Jeśli chcesz dodać portfel do ethereum.org, utwórz zgłoszenie na GitHubie. Opis portfela podany w zgłoszeniu zostanie wyświetlony na stronie portfela, dlatego ogranicz go do jednego lub dwóch rzeczowych zdań.

<ButtonLink href="https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml">
  Utwórz zgłoszenie
</ButtonLink>

## Utrzymanie {#maintenance}

Ze względu na płynną naturę Ethereum, zespoły i produkty pojawiają się i znikają, a innowacje mają miejsce każdego dnia, dlatego będziemy przeprowadzać rutynowe kontrole naszych treści, aby:

- upewnić się, że wszystkie wymienione portfele i zdecentralizowane aplikacje (dapp) nadal spełniają nasze kryteria
- sprawdzić, czy nie zasugerowano produktów, które spełniają więcej naszych kryteriów niż te obecnie wymienione

Niektóre atrybuty portfela, takie jak obsługa ERC-5792, są pobierane z [Walletbeat](https://github.com/walletbeat/walletbeat), gdzie portfel jest oceniany. Jeśli jedna z tych wartości jest błędna, prześlij poprawkę do Walletbeat; okresowo synchronizujemy z nim dane. Portfele, których Walletbeat nie obejmuje, są aktualizowane poprzez regularne ponowne przesyłanie informacji co 6 miesięcy.

ethereum.org jest utrzymywane przez społeczność open source i polegamy na niej, aby pomogła nam w aktualizowaniu tych informacji. Jeśli zauważysz jakiekolwiek informacje o wymienionych portfelach, które wymagają aktualizacji, [otwórz zgłoszenie](https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml) lub [pull request](https://github.com/ethereum/ethereum-org-website/pulls)!


## Warunki korzystania {#terms-of-use}

Zapoznaj się również z naszymi [warunkami korzystania](/terms-of-use/). Informacje na stronie ethereum.org są udostępniane wyłącznie w ogólnych celach informacyjnych.
