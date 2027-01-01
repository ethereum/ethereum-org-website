---
title: "Jak obliczenia kwantowe i sztuczna inteligencja mogą zmienić bezpieczeństwo cyfrowe"
metaTitle: "Obliczenia kwantowe i sztuczna inteligencja, wyjaśnione na przykładzie płatności"
description: "Prześledź płatność ze swojego portfela do sieci Ethereum, aby zobaczyć, jak obliczenia kwantowe i sztuczna inteligencja stanowią różne wyzwania dla bezpieczeństwa cyfrowego."
lang: pl
---

Wyobraź sobie, że wysyłasz znajomemu 0,1 ETH. Za tą prostą płatnością kryje się to, że Twój portfel udowadnia, że ją autoryzowałeś, a Ethereum sprawdza, czy jest ona zgodna z zasadami.

Obliczenia kwantowe i sztuczna inteligencja (AI) mogą osłabić niektóre założenia bezpieczeństwa stojące za obydwoma tymi krokami. Te same kwestie mają znaczenie dla banków, przeglądarek i innych usług cyfrowych.

## Kto autoryzował płatność? {#authorization}

Twój [portfel](/wallets/) używa klucza prywatnego do utworzenia podpisu cyfrowego dla transakcji. Zmień kwotę lub odbiorcę, a podpis przestanie pasować. Inne komputery mogą to sprawdzić bez poznawania Twojego klucza prywatnego.

W przypadku większości kont Ethereum opiera się to na obliczeniach, które są łatwe do wykonania w jednym kierunku i niezwykle trudne do odwrócenia. Wystarczająco potężny komputer kwantowy mógłby odzyskać klucz prywatny z klucza publicznego i użyć go do sfałszowania podpisu. Klucz publiczny konta staje się widoczny po wysłaniu transakcji.

Żaden publicznie zaprezentowany komputer kwantowy nie jest dziś w stanie zrobić tego z kontami Ethereum. Fundacja Ethereum spodziewa się również, że sztuczna inteligencja ulepszy metody wykorzystywane do atakowania kryptografii, ale obecnie nie jest znana żadna technika AI, która łamałaby podpisy Ethereum. Opracowywanie i testowanie nowych metod podpisywania wymaga czasu, dlatego prace już się rozpoczęły.

## Czy oprogramowanie przestrzegało zasad? {#software}

Załóżmy, że aplikacja dzieli rachunek za kolację. Zatwierdzasz jedną płatność, a [inteligentny kontrakt](/smart-contracts/) dzieli pieniądze między trzech znajomych. Co się stanie, jeśli błąd zaokrąglenia sprawi, że część pieniędzy utknie w kontrakcie?

Narzędzia AI mogą pomóc ludziom szukać tego typu błędów w tysiącach linii kodu. Zespół odpowiedzialny za aplikację może przetestować nietypowe przypadki przed wydaniem oprogramowania. Atakujący mógłby użyć podobnych narzędzi, aby dostrzec ten sam błąd w aplikacji, z której ludzie już korzystają.

Prawidłowy podpis informuje sieć, że zatwierdziłeś transakcję. Nie może on jednak powiedzieć, czy kod robi to, czego oczekiwałeś.

## Dlaczego wymaga to koordynacji? {#coordination}

Kiedy Twój portfel zaczyna generować nowy rodzaj podpisu, komputery, które go sprawdzają, również muszą go zrozumieć. Dodanie nowego podpisu to jednak za mało: oryginalny klucz konta musi zostać wycofany, aby nie mógł już zatwierdzić płatności.

Dlatego zmiana w Ethereum, aktualizacja portfela i zmiana na Twoim własnym koncie mogą nastąpić w różnym czasie.

## Dowiedz się więcej {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Obliczenia kwantowe" description="Czy ktoś mógłby sfałszować dowód, że zatwierdziłeś płatność?" ctaLabel="Przeczytaj o odporności kwantowej" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Sztuczna inteligencja" description="Czy ktoś mógłby znaleźć błąd w oprogramowaniu, które przetwarza Twoją płatność?" ctaLabel="Przeczytaj o odporności na AI" href="/roadmap/security/ai-resilience/" />

</Grid>

Oba są częścią [mapy drogowej bezpieczeństwa Ethereum](/roadmap/security/).

## Gdzie mogę śledzić postępy prac? {#follow}

Większość posiadaczy nie ma dziś powodu, aby przenosić ETH z powodu obliczeń kwantowych. Nigdy nie udostępniaj swojej frazy odzyskiwania nikomu, kto oferuje aktualizację, i [dowiedz się, jak rozpoznawać oszustwa](/security/scams/).

<Card size="lg" title="Śledź prace Ethereum nad bezpieczeństwem postkwantowym i AI" description="Znajdź najnowsze wytyczne dla swojej roli, plan wdrożenia, badania i odpowiedzi na najczęstsze pytania na pq.ethereum.org." ctaLabel="Znajdź wytyczne dla swojej sytuacji" href="https://pq.ethereum.org/for-you/" />

- [Plan wdrożenia](https://pq.ethereum.org/plan/)
- [Najnowsze aktualizacje](https://pq.ethereum.org/updates/)
- [Pytania i odpowiedzi](https://pq.ethereum.org/faq/)
