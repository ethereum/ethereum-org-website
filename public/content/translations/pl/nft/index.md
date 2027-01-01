---
title: Niewymienialne tokeny (NFT)
metaTitle: "Czym jest NFT? Znaczenie, przykłady i jak działają NFT"
description: "Dowiedz się, jak niewymienne tokeny działają na Ethereum, co oznacza posiadanie NFT oraz jak sprawdzić token, jego metadane i prawa, które się z nim wiążą."
lang: pl
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "Logo Eth wyświetlane jako hologram."
summaryPoints:
  - "NFT to odrębny token, który może reprezentować przedmiot, taki jak bilet lub przedmiot kolekcjonerski."
  - "Możesz sprawdzić, kto posiada token na Ethereum."
  - "Prawa związane z tokenem zależą od warunków projektu."
---

## Czym jest NFT? {#what-are-nfts}

NFT (niewymienny token) to cyfrowy token, który można odróżnić od innych tokenów. Pomyśl o dwóch biletach na ten sam koncert. Jeden daje Ci miejsce A1, a drugi miejsce B4. Nawet jeśli kosztują tyle samo, ich zamiana zmienia miejsce, w którym siedzisz.

Dla porównania, jedno [ETH](/glossary/#ether) jest wymienne na inne ETH. Ta właściwość nazywa się **wymienialnością**.

<VideoWatch slug="learn-nfts-and-defi" />

## Co posiadasz, gdy kupujesz NFT? {#internet-of-assets}

Na Ethereum możesz sprawdzić, który adres posiada token. W przypadku biletu organizator decyduje, które tokeny uprawniają do wstępu. W przypadku dzieła sztuki posiadanie tokena nie daje automatycznie praw autorskich ani pozwolenia na sprzedaż odbitek. Przed użyciem dzieła sprawdź licencję.

### Co możesz zweryfikować? {#nft-comparison}

| Pytanie | Gdzie sprawdzić |
| --- | --- |
| Który to token ERC-721? | Sprawdź sieć, adres kontraktu i identyfikator tokena. Różne kontrakty mogą używać tego samego identyfikatora. |
| Kto go wydał? | Porównaj adres kontraktu z tym opublikowanym przez twórcę lub organizatora. Każdy może skopiować nazwę kolekcji. |
| Gdzie jest dzieło sztuki? | Metadane tokena mogą zawierać obraz lub wskazywać na plik przechowywany w innym miejscu. Plik może stać się niedostępny, nawet jeśli token pozostaje na Ethereum. |
| Czy mogę dokonać jego transferu? | Sprawdź zasady kontraktu i wszelkie ograniczenia nałożone przez wydawcę na korzystanie z przedmiotu. |

## Do czego używane są NFT? {#nft-use-cases}

NFT są używane do wielu rzeczy, w tym do:

- udowadniania, że uczestniczyłeś w wydarzeniu
- poświadczania ukończenia kursu
- posiadania przedmiotów w grach
- sztuki cyfrowej
- tokenizacji [aktywów ze świata rzeczywistego](/real-world-assets/)
- udowadniania swojej tożsamości online
- ograniczania dostępu do treści
- biletowania
- zdecentralizowanych nazw domen internetowych
- jako zabezpieczenie w [zdecentralizowanych finansach (DeFi)](/glossary/#defi)

Może jesteś artystą, który chce udostępniać swoje prace za pomocą NFT, bez utraty kontroli i poświęcania swoich zysków na rzecz pośredników. Możesz stworzyć nowy kontrakt i określić liczbę NFT, ich właściwości oraz link do konkretnego dzieła sztuki. Jako artysta, **możesz zaprogramować w inteligentnym kontrakcie tantiemy**, które powinieneś otrzymywać (np. transfer 5% ceny sprzedaży do właściciela kontraktu za każdym razem, gdy NFT jest transferowany). Zawsze możesz również udowodnić, że stworzyłeś NFT, ponieważ posiadasz [portfel](/glossary/#wallet), który wdrożył kontrakt. Twoi kupujący mogą łatwo udowodnić, że posiadają **autentyczny NFT** z Twojej kolekcji, ponieważ ich [adres](/glossary/#address) portfela jest powiązany z tokenem w Twoim inteligentnym kontrakcie. Mogą go używać w całym ekosystemie Ethereum, będąc pewnymi jego autentyczności.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Odkrywaj, kupuj lub twórz własną sztukę/przedmioty kolekcjonerskie NFT...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Odkrywaj sztukę NFT
  </ButtonLink>
</AlertContent>
</Alert>

Albo weźmy pod uwagę bilet na wydarzenie sportowe. Podobnie jak **organizator wydarzenia może wybrać, ile biletów sprzedać**, twórca NFT może zdecydować, ile replik istnieje. Czasami są to dokładne repliki, takie jak 5000 biletów wstępu ogólnego. Czasami wybija się kilka bardzo podobnych, ale nieznacznie różniących się od siebie, takich jak bilet z przypisanym miejscem. Mogą one być kupowane i sprzedawane peer-to-peer bez płacenia pośrednikom biletowym, a kupujący zawsze ma pewność co do autentyczności biletu, sprawdzając adres kontraktu.

Na ethereum.org **NFT są używane do wykazania, że ludzie wnieśli znaczący wkład** do naszego repozytorium GitHub (zaprogramowali stronę internetową, napisali lub zmodyfikowali artykuł...), przetłumaczyli nasze treści lub uczestniczyli w naszych spotkaniach społeczności, a nawet mamy własną nazwę domeny NFT. Jeśli wnosisz wkład w ethereum.org, możesz odebrać NFT [POAP](/glossary/#poap). Niektóre spotkania krypto używały POAP-ów jako biletów. [Więcej o wnoszeniu wkładu](/contributing/#poap). Możesz również odwiedzić naszą stronę [przedmiotów kolekcjonerskich ethereum.org](/collectibles/), aby zobaczyć NFT osiągnięć społeczności.

![POAP ethereum.org](./poap.png)

Ta strona internetowa ma również alternatywną nazwę domeny zasilaną przez NFT, **ethereum.eth**. Nasz adres `.org` jest centralnie zarządzany przez dostawcę systemu nazw domen (DNS), podczas gdy ethereum`.eth` jest zarejestrowane na Ethereum za pośrednictwem Ethereum Name Service (ENS). I jest naszą własnością oraz jest przez nas zarządzane. [Sprawdź nasz rekord ENS](https://app.ens.domains/name/ethereum.eth)

[Więcej o ENS](https://app.ens.domains)

<Divider />

## Jak działają NFT? {#how-nfts-work}

NFT, jak każde cyfrowe przedmioty na blockchainie Ethereum, są tworzone za pomocą specjalnego programu komputerowego opartego na Ethereum, zwanego „inteligentnym kontraktem”. Kontrakty te przestrzegają pewnych zasad, takich jak standardy [ERC-721](/glossary/#erc-721) lub [ERC-1155](/glossary/#erc-1155), które określają, co kontrakt może zrobić.

Inteligentny kontrakt NFT może zrobić kilka kluczowych rzeczy:

- **Tworzyć NFT:** Może tworzyć nowe NFT.
- **Przypisywać własność:** Śledzi, kto posiada które NFT, łącząc je z konkretnymi adresami Ethereum.
- **Nadawać każdemu NFT identyfikator:** Każdy NFT ma numer, który czyni go unikalnym. Dodatkowo zazwyczaj dołączone są do niego pewne informacje (metadane), opisujące, co dany NFT reprezentuje.

Kiedy ktoś „tworzy” lub „wybija” (ang. mint) NFT, w zasadzie mówi inteligentnemu kontraktowi, aby przyznał mu własność konkretnego NFT. Informacje te są bezpiecznie i publicznie przechowywane na blockchainie.

Ponadto twórca kontraktu może dodać dodatkowe zasady. Może ograniczyć liczbę określonych NFT, które mogą zostać stworzone, lub zdecydować, że powinien otrzymywać niewielką opłatę licencyjną (tantiemy) za każdym razem, gdy NFT zmienia właściciela.

### Bezpieczeństwo NFT {#nft-security}

Bezpieczeństwo Ethereum wynika z [dowodu stawki (PoS)](/glossary/#pos). System został zaprojektowany tak, aby ekonomicznie zniechęcać do złośliwych działań, czyniąc Ethereum odpornym na manipulacje. To właśnie sprawia, że NFT są możliwe. Gdy [blok](/glossary/#block) zawierający Twoją transakcję NFT zostanie [sfinalizowany](/glossary/#finality), zmiana go kosztowałaby atakującego miliony ETH. Każdy, kto uruchamia oprogramowanie Ethereum, byłby w stanie natychmiast wykryć nieuczciwą manipulację przy NFT, a zły aktor zostałby ukarany ekonomicznie i wyrzucony.

Kwestie bezpieczeństwa związane z NFT najczęściej dotyczą oszustw typu phishing, luk w inteligentnych kontraktach lub błędów użytkowników (takich jak nieumyślne ujawnienie kluczy prywatnych), co sprawia, że dobre bezpieczeństwo portfela jest kluczowe dla właścicieli NFT.

<ButtonLink href="/security/ethereum/">
  Więcej o bezpieczeństwie
</ButtonLink>

## Dalsza lektura {#further-reading}

- [Przewodnik po NFT dla początkujących](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, styczeń 2020 r._
- [Narzędzie do śledzenia NFT Etherscan](https://etherscan.io/nft-top-contracts)
- [Narzędzie do śledzenia NFT Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Standard tokena ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Standard tokena ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki standardów NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Inne zasoby {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
