---
title: RAW Automation — seryjna obróbka RAW w Lightroom Classic sterowana skryptami
category: Automatyzacja zdjęć
summary: 'Seryjna obróbka RAW: skrypt ustawia parametry, Lightroom renderuje w tle.'
about: 'wtyczka do Lightroom Classic i skrypty w Pythonie do seryjnej obróbki plików RAW, bez klikania przy każdej próbie ustawień.'
description: Wtyczka do Lightroom Classic i skrypty w Pythonie do seryjnej obróbki RAW. Skrypt ustawia parametry wywołania, a Lightroom renderuje podglądy i pliki JPEG w tle.
---

RAW Automation to wtyczka do Lightroom Classic i zestaw skryptów w Pythonie do seryjnej obróbki plików RAW. Skrypty sterują, a Lightroom renderuje: worker wtyczki odbiera zadania w tle, więc kolejne próby ustawień nie wymagają klikania w interfejsie.

## Sesja krok po kroku

1. Skrypt zakłada sesję: robi jednorazowe kopie plików RAW i zapisuje bazową recepturę.
2. Każda próba wraca do stanu bazowego i nakłada recepturę oraz nowe korekty, na przykład ekspozycję, cienie albo temperaturę barwową. Po obejrzeniu podglądów kolejne parametry wysyła się skryptem, a wtyczka sprawdza, czy Lightroom je przyjął.
3. Po wyborze wariantu skrypt zamawia render w pełnej rozdzielczości.

Każdy render trafia do osobnego katalogu i nie nadpisuje wcześniejszych wyników. Kolejkę wykonuje po kolei jeden worker.

## Most bez sieci

Wtyczka nie ma parsera JSON ani połączenia sieciowego. Skrypt zamienia zadanie zapisane w JSON na lokalny plik Lua, który wtyczka wczytuje, a wynik każdego renderu wraca jako JSON.

## Maski lokalne

Receptura może opisać regiony zdjęcia wielokątami. Skrypt tworzy z nich natywne maski Develop, na przykład do lokalnej korekty zafarbu na ścianie i niebie.

## Na jakim etapie

Przepływ sprawdzono na dwóch plikach SRW z Samsunga NX1000 w obróbce full spectrum, z profilem aparatu i wariantem kolorystycznym Pink&Blue. Wynikiem są pliki JPEG 5472 × 3648 px. Obserwowanie folderu, kolejka wielu zadań, automatyczne wznawianie, eksport do TIFF i samodzielny dobór kolorystyki jeszcze nie powstały.
