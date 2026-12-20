---
title: Separacja proponującego i budującego
description: "Dowiedz się, jak i dlaczego walidatory Ethereum oddzielają budowanie bloków od ich proponowania, oraz w jaki sposób wbudowane PBS (ePBS) wprowadza to do protokołu."
lang: pl
template: roadmap
---

W [Ethereum](/) w każdym slocie wybierany jest walidator, który ma zaproponować blok. Proponujący może zbudować blok lokalnie lub pozyskać go od wyspecjalizowanego budowniczego. Ten podział nazywa się **separacją proponującego i budującego (PBS)**. Obecnie w Sieci głównej walidatory mogą używać [MEV-Boost](https://github.com/flashbots/mev-boost), aby otrzymywać oferty za pośrednictwem przekaźników poza protokołem Ethereum.

Wprowadzenie PBS do protokołu (ePBS) ma znaczenie z kilku powodów. Po pierwsze, może współpracować z listami włączeń, aby opierać się cenzurze transakcji na poziomie protokołu. Po drugie, zapobiega to wypieraniu hobbystycznych walidatorów przez graczy instytucjonalnych, którzy potrafią lepiej zoptymalizować rentowność budowania swoich bloków. Po trzecie, pomaga w skalowaniu Ethereum, umożliwiając aktualizacje dankshardingu.

## PBS a odporność na cenzurę {#pbs-and-censorship-resistance}

Samo oddzielenie budowania bloków od ich proponowania nie zapobiega cenzurze. Listy włączeń to jeden ze sposobów na utrudnienie budowniczym pomijania prawidłowych transakcji.

W ramach list włączeń wymuszanych przez wybór rozwidlenia ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), komitet walidatorów publikuje listy transakcji ze swoich lokalnych pul transakcji. Poświadczające walidatory sprawdzają, czy blok zawiera kwalifikujące się transakcje z list, które otrzymali na czas. FOCIL został zaproponowany dla aktualizacji Hegotá, ale główni programiści odrzucili go dla Hegotá w grudniu 2026 r.

[Zaszyfrowane mempoole](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) mogłyby również uniemożliwić budowniczym i proponującym poznanie, które transakcje włączają do bloku, dopóki blok nie zostanie już rozgłoszony.

<ExpandableCard title="Jakie rodzaje cenzury rozwiązuje PBS?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Potężne organizacje mogą wywierać presję na walidatorów, aby cenzurowali transakcje do lub z określonych adresów. Walidatorzy ulegają tej presji, wykrywając adresy z czarnej listy w swojej puli transakcji i pomijając je w blokach, które proponują. Po wprowadzeniu PBS nie będzie to już możliwe, ponieważ proponujący bloki nie będą wiedzieć, jakie transakcje rozgłaszają w swoich blokach. Przestrzeganie zasad cenzury może być ważne dla niektórych osób lub aplikacji, na przykład gdy staje się to prawem w ich regionie. W takich przypadkach zgodność z przepisami odbywa się na poziomie aplikacji, podczas gdy protokół pozostaje niewymagający pozwoleń i wolny od cenzury.

</ExpandableCard>

## PBS a MEV {#pbs-and-mev}

**Maksymalna wartość do wyodrębnienia (MEV)** odnosi się do walidatorów maksymalizujących swoją zyskowność poprzez korzystne porządkowanie transakcji. Typowe przykłady obejmują arbitraż wymian na zdecentralizowanych giełdach (np. frontrunning dużej sprzedaży lub zakupu) lub identyfikowanie możliwości likwidacji pozycji w zdecentralizowanych finansach (DeFi). Maksymalizacja MEV wymaga zaawansowanej wiedzy technicznej i niestandardowego oprogramowania dołączonego do zwykłych walidatorów, co znacznie zwiększa prawdopodobieństwo, że operatorzy instytucjonalni osiągną lepsze wyniki w wyodrębnianiu MEV niż osoby prywatne i hobbystyczni walidatorzy. Oznacza to, że zwroty ze stakingu będą prawdopodobnie wyższe u scentralizowanych operatorów, tworząc siłę centralizującą, która zniechęca do domowego stakingu.

PBS rozwiązuje ten problem poprzez rekonfigurację ekonomii MEV. Zamiast proponującego blok, który sam zajmuje się poszukiwaniem MEV, po prostu wybiera on blok spośród wielu zaoferowanych mu przez budowniczych bloków. Budowniczowie bloków mogli dokonać zaawansowanego wyodrębnienia MEV, ale nagroda za to trafia do proponującego blok. Oznacza to, że nawet jeśli niewielka pula wyspecjalizowanych budowniczych bloków zdominuje wyodrębnianie MEV, nagroda za to może trafić do dowolnego walidatora w sieci, w tym do indywidualnych domowych stakerów.

<ExpandableCard title="Dlaczego centralizacja budowania bloków jest w porządku?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Osoby prywatne mogłyby być zachęcane do stakowania w pulach, a nie na własną rękę, ze względu na zwiększone nagrody oferowane przez zaawansowane strategie MEV. Oddzielenie budowania bloku od propozycji bloku oznacza, że wyodrębnione MEV zostanie rozdzielone na większą liczbę walidatorów, zamiast centralizować się u najskuteczniejszego poszukiwacza MEV. Jednocześnie umożliwienie istnienia wyspecjalizowanych budowniczych bloków zdejmuje ciężar budowania bloków z osób prywatnych, a także zapobiega kradzieży MEV przez jednostki dla siebie, maksymalizując jednocześnie liczbę indywidualnych, niezależnych walidatorów, którzy mogą sprawdzić, czy bloki są uczciwe. Ważną koncepcją jest „asymetria provera i weryfikatora” (prover-verifier asymmetry), która odnosi się do idei, że scentralizowana produkcja bloków jest w porządku, o ile istnieje solidna i maksymalnie zdecentralizowana sieć walidatorów zdolnych udowodnić, że bloki są uczciwe. Decentralizacja jest środkiem, a nie celem samym w sobie – to, czego chcemy, to uczciwe bloki.
</ExpandableCard>

## PBS a danksharding {#pbs-and-danksharding}

Danksharding to sposób, w jaki Ethereum przeskaluje się do >100 000 transakcji na sekundę i zminimalizuje opłaty dla użytkowników rollupów. Opiera się on na PBS, ponieważ zwiększa obciążenie pracą budowniczych bloków, którzy będą musieli obsługiwać znacznie większe ilości danych blobów w każdym slocie. Prawdopodobnie będzie to wymagało wyspecjalizowanych budowniczych, którzy będą w stanie przeznaczyć na to zadanie dość znaczne zasoby sprzętowe. Jednak w obecnej sytuacji budowanie bloków i tak mogłoby stawać się coraz bardziej scentralizowane wokół bardziej zaawansowanych i potężnych operatorów ze względu na wyodrębnianie MEV. Separacja proponującego i budującego to sposób na zaakceptowanie tej rzeczywistości i zapobieżenie wywieraniu przez nią centralizującego wpływu na walidację bloków (co jest ważną częścią) lub dystrybucję nagród ze stakingu. Ogromną dodatkową korzyścią jest to, że wyspecjalizowani budowniczowie bloków są również chętni i zdolni do podjęcia dodatkowej pracy z danymi, której wymaga danksharding.

## Obecny postęp {#current-progress}

Wbudowana separacja proponującego i budującego (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) wprowadza ten podział do protokołu. Jest to główna funkcja [aktualizacji Glamsterdam](/roadmap/glamsterdam/#epbs). Zobacz [stronę Glamsterdam](/roadmap/glamsterdam/), aby zapoznać się z aktualnym harmonogramem dla sieci testowej i Sieci głównej.

## Dalsza lektura {#further-reading}

- [Stan badań: odporność na cenzurę w ramach PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Projekty rynku opłat przyjazne dla PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS a odporność na cenzurę](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Listy włączenia](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Wbudowana separacja proponującego i budującego](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Listy włączeń wymuszane przez wybór rozwidlenia (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
