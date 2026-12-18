---
title: 'Kosmische zapisuje presety, wysyła je w linku i nagrywa'
slug: kosmische-bank-linki-rec
description: Własny bank presetów z kopią zapasową, linki, w których mieści się cały preset, i REC, który zapisuje 42 sekundy miksu do pliku WAV.
date: 2026-11-04
project: kosmische
---

Przez ostatnie dwa tygodnie Kosmische nauczyło się zachowywać to, co się w nim zagrało. Są trzy nowości: panel **BANK**, linki do presetów i nagrywanie **REC**.

## BANK

Preset zapisuje brzmienie, kroki, tempo, skalę i kierunek odtwarzania. **SAVE AS NEW** tworzy nowy preset, **SAVE CHANGES** nadpisuje edytowany, są też **RENAME** i **DELETE**. Gdy brzmienie różni się od zapisanego, przy nazwie presetu pojawia się gwiazdka.

**UNDO** cofa wczytanie presetu, **RND PAT** albo **RND PTCH**. Bieżący stan zostaje zapamiętany chwilę po każdej zmianie, więc po ponownym uruchomieniu aplikacja gra dokładnie to, co grała.

Zapis jest ostrożny. Bank trzyma poprzednią wersję jako kopię, uszkodzone pliki odkłada na bok i nie nadpisuje banku, którego nie umie przeczytać albo który zapisała nowsza wersja aplikacji. **BACKUP** zapisuje wszystkie presety do pliku JSON z datą. **IMPORT** tylko dodaje: presety, które już są w banku, pomija, a powtórzonym nazwom nadaje nowe.

## Cały preset w linku

Pierwsza wersja udostępniania trzymała presety na serwerze. Od 2 listopada cały preset mieści się w samym linku, w części adresu po znaku `#`, której przeglądarka nie wysyła na serwer. Zapis jest binarny, ma numer wersji i sumę kontrolną CRC-32. Udostępnianie nie potrzebuje więc serwera, a link działa, dopóki działa aplikacja.

Otwarty link od razu wczytuje przesłane brzmienie razem z sekwencją. W orbicie LIVE preset czeka na podglądzie, żeby nie zmienić nagle brzmienia wszystkim. Z podglądu można go zagrać albo zapisać w banku.

## REC

**REC** nagrywa wszystko, co gra urządzenie, także głosy innych osób w orbicie, do 24-bitowego pliku WAV. Nagranie trwa najwyżej 42 sekundy, a przycisk odlicza pozostały czas.

Wątek audio tylko kopiuje gotowe bloki dźwięku do bufora. Zapisem na dysk zajmuje się osobny wątek, więc nagrywanie nie powoduje przerw w dźwięku. Na Androidzie i Windowsie gotowe nagranie zapisuje się w wybranym miejscu przez okno systemowe, a w przeglądarce trafia do pobranych plików. We wtyczce VST3 **REC** nic nie robi, bo nagrywa program do produkcji muzyki.

Kosmische jest darmowe i nie ma zakupów w aplikacji. Aplikację na Androida można pobrać z [Google Play](https://play.google.com/store/apps/details?id=app.okej.kosmische), a wersja w przeglądarce działa pod adresem [kosmische.okej.app](https://kosmische.okej.app/).
