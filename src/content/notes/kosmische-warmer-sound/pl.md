---
title: 'Cieplejsze Kosmische: taśmowe echo, dryf i pogłos, który śpiewa'
slug: kosmische-cieplejsze-brzmienie
description: Grudniowe zmiany w silniku Kosmische. Echo z taśmy, oscylatory, które lekko pływają, filtr z nasyceniem, długie nuty, pogłos rezonujący w granych dźwiękach i nowe cele LFO.
date: 2026-12-30
project: kosmische
draft: true
---

W grudniu zmiany w Kosmische dotyczyły przede wszystkim brzmienia. Żadna z nich nie dodaje nowego suwaka. Te same presety brzmią po prostu cieplej i żywiej.

## Echo z taśmy

Pierwsze echo jest dokładną kopią dźwięku, a kolejne krążą po pętli taśmy. Powolne falowanie i drobne drżenie przesuwają każde powtórzenie o kilka centów, tym mocniej, im dłuższy jest **TIME**. Głośne powtórzenia przy wysokim **FDBK** nasycają się łagodnie, jak na taśmie, zamiast narastać do twardego przesterowania.

## Oscylatory, które pływają

Jak w analogowym syntezatorze, każdy z dwóch oscylatorów odpływa od stroju najwyżej o 3 centy w górę lub w dół. Co 2–6 sekund płynnie zmierza do nowego, losowego celu. Unisono, oktawy i kwinty powoli dudnią, a trzymane nuty oddychają. W orbicie LIVE każdy głos pływa po swojemu, więc kilka osób grających tę samą nutę dudni względem siebie.

## Cieplejszy filtr

Wejście filtra drabinkowego nasyca się teraz jak w filtrze tranzystorowym. Cichy oscylator przechodzi bez zmian, a głośny zaokrągla się w gęstszy, cieplejszy dźwięk. Suwak **LEVEL** działa więc też jak przester. Pod koniec zakresu **Reso** filtr zaczyna śpiewać czystym tonem.

Częstotliwość odcięcia podąża za połową interwału granej nuty: oktawa w górę otwiera filtr o pół oktawy, oktawa w dół tyle samo go przymyka. Wysokie nuty zachowują jasność, a niskie ciemnieją.

## Długie nuty

Krok, po którym następuje krok z tą samą nutą, nie zamyka bramki w połowie, a następny nie atakuje od nowa. Ciąg takich kroków brzmi jak jedna długa nuta, a szesnaście jednakowych kroków daje burdon, który trwa aż do **STOP**. Mniej więcej co trzecia sekwencja z **RND PAT** ma teraz co najmniej jedną długą nutę.

## Pogłos, który śpiewa

Obok pogłosu działa dwanaście strun, po jednej na każdą nazwę dźwięku, które rezonują jak struny sympatyczne w sitarze. Pobudzają się tylko struny nut zagranych w ostatnich 10 sekundach, więc ogon pogłosu rozkwita w harmonii sekwencji.

**SIZE** ustawiony na 100% zamraża pogłos: ogon, który właśnie brzmi, trwa bez końca i nie wpuszcza nowego dźwięku. Można grać na jego tle z niższym **MIX** albo nacisnąć **STOP** i zostawić samą plamę dźwięku. Poniżej 100% pogłos znowu powoli wygasa.

## Więcej z LFO

LFO mają nowe cele: wysokość obu oscylatorów naraz, jak przy zmianie prędkości taśmy, barwę oscylatorów, głośność, głębokość pierwszego LFO sterowaną drugim, a także FM, w którym drugi oscylator moduluje częstotliwość pierwszego. Są też dwa nowe kształty: płynny, losowy **Drift** i opadająca piła **Saw**. **FREQ** schodzi do 0,01 Hz, więc jeden cykl może trwać 100 sekund. Modulacja zwalnia przed końcem zakresu i zawraca, zamiast zatrzymywać się na granicy.

[Zagraj w przeglądarce](https://kosmische.okej.app/) albo pobierz aplikację z [Google Play](https://play.google.com/store/apps/details?id=app.okej.kosmische).
