---
title: BeFox&Sleep — rozszerzenie do Chrome do pracy z kontem na Instagramie
category: Rozszerzenie do Instagrama
summary: Kolejki obserwowania, relacje, wiadomości powitalne i analiza eksportu danych.
description: Rozszerzenie do Chrome, które prowadzi kolejki obserwowania i odobserwowywania, ogląda relacje, wysyła wiadomości powitalne i analizuje eksport danych z Instagrama.
knobs: [Kolejka, Pauza 3 h, Eksport]
---

BeFox&Sleep to rozszerzenie do Chrome, które automatyzuje pracę z kontem na Instagramie: odobserwowywanie wybranych profili, obserwowanie z kolejki, oglądanie relacji, wiadomości powitalne, reakcje na posty i narzędzia do danych o relacjach między kontami. Więcej na [befoxandsleep.okej.app](https://befoxandsleep.okej.app/).

## Kolejki i przerwy

Obserwowanie korzysta z przygotowanej kolejki. Kandydatów można wpisać, zaimportować, zebrać spośród autorów postów w feedzie albo spośród osób, które polubiły wybrany post. Gdy Instagram ogranicza działania, automatyzacja robi trzygodzinną przerwę, a potem pracuje dalej. Niepotwierdzona akcja jest pomijana i sprawdzana ponownie, gdy jej profil znów się pojawi; odnotowuje to dziennik działań.

## Eksport danych

Rozszerzenie czyta archiwum ZIP z danymi pobranymi z Instagrama w osobnym workerze. Brakujący albo uszkodzony fragment odrzuca cały import, zanim zmieni się jakakolwiek kolejka.

## Jak jest zbudowane

Pracą zarządza jeden runtime w service workerze, z jednym, wersjonowanym stanem aplikacji. Strony interfejsu wysyłają typowane polecenia i pokazują sprawdzone migawki stanu, a same niczego nie zapisują. Działania na stronie Instagrama wykonuje jeden adapter wstrzykiwany na czas pojedynczych kroków, bez stałych skryptów treści. Interfejs powstał w Svelte 5, Tailwind i DaisyUI, a rozszerzenie buduje WXT.

Funkcje premium odblokowuje klucz licencyjny, który rozszerzenie sprawdza w Gumroad przez HTTPS.

Instagram musi być wyświetlany po angielsku. Automatyzacja nie gwarantuje bezpieczeństwa konta ani ochrony przed ograniczeniami Instagrama.
