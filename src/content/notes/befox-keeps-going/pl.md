---
title: 'BeFox&Sleep 0.5: automatyzacja, która nie staje przy byle czym'
slug: befox-and-sleep-0-5-nie-staje
description: Niepotwierdzona akcja albo nietypowy widok Instagrama nie kończą już pracy BeFox&Sleep. Do tego nowy wygląd panelu i przewodnik Quick start.
date: 2026-12-02
project: befox-and-sleep
---

Instagram nie zawsze wygląda tak, jak się spodziewamy. Przycisk ładuje się za późno, karta się zamyka, a kliknięcie nie daje widocznego efektu. Do tej pory każda taka sytuacja kończyła automatyzację i czekała na decyzję użytkownika. Od wersji 0.4.0 i 0.5.0 BeFox&Sleep radzi sobie z nimi sam i pracuje dalej.

## Niepotwierdzona akcja nie zatrzymuje pracy

Jeśli rozszerzenie nie może potwierdzić obserwowania, odobserwowania, polubienia albo wiadomości, przenosi profil na koniec listy i zapisuje w dzienniku działań wpis **Not confirmed**. Zanim zrobi z tym profilem cokolwiek innego, sprawdza jego stan od nowa. Gdy drugi raz nie uda się potwierdzić akcji, profil znika z listy.

Blokada działań ze strony Instagrama nie kończy już pracy. Automatyzacja robi trzygodzinną przerwę, a potem pracuje dalej.

## Pominięty cykl zamiast końca pracy

Post bez przycisku polubienia zostaje pominięty. Gdy przed pierwszą akcją w cyklu brakuje przycisku, minie limit czasu albo zamknie się karta, rozszerzenie pomija resztę cyklu. W dzienniku pojawia się **Cycle skipped**, profil przechodzi za pozostałe, a praca rusza w następnym cyklu. Błędy przy zbieraniu kandydatów z feedu trafiają do dziennika i również niczego nie przerywają.

Elementy strony Instagrama, z których korzysta rozszerzenie, są zebrane w jednym pliku z danymi, razem z datą ostatniego sprawdzenia na żywej stronie. Gdy Instagram zmieni wygląd, poprawka dotyczy jednego miejsca.

## Nowy panel i Quick start

Panel boczny ma od wersji 0.3.0 nowy wygląd, w jasnym i ciemnym motywie, oraz karty **Run**, **Log**, **License**, **Help** i **Tools**. **Stop** jest dostępny na każdej z nich. Karta **Run** odlicza czas do następnego cyklu, a **Log** filtruje wpisy według ważności i grupuje je według godzin.

Pomoc zaczyna się teraz od przewodnika **Quick start**. Jego skróty prowadzą po kolei do eksportu danych z Instagrama, importu archiwum ZIP, ustawień kroku Unfollow i uruchomienia automatyzacji. Import ZIP i lista do odobserwowania są dostępne także wtedy, gdy krok Unfollow jest wyłączony.

BeFox&Sleep jest dostępne w [Chrome Web Store](https://chromewebstore.google.com/detail/instagram-unfollow-non-fo/iokjdmcjdjbpmgedgbjffpoojclbclll).
