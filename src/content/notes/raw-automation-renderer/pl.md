---
title: 'Lightroom sterowany skryptem: renderer w tle'
slug: lightroom-sterowany-skryptem
description: Jak RAW Automation zamienia Lightroom Classic w renderer sterowany skryptami w Pythonie, bez klikania przy każdej próbie ustawień.
date: 2026-12-09
project: raw-automation
---

Seryjna obróbka zdjęć w Lightroomie zwykle oznacza klikanie: przesunięcie suwaka, podgląd, kolejna zmiana. RAW Automation odwraca ten układ. Skrypty sterują, a Lightroom Classic renderuje.

## Worker w tle

Raz na sesję uruchamia się w Lightroomie polecenie wtyczki, które startuje renderer. Od tej chwili worker wtyczki odbiera zadania w tle, a Lightroom pozostaje otwarty i nie jest uruchamiany osobno dla każdego zdjęcia. Kolejkę wykonuje po kolei jeden worker.

## Próba za próbą, bez klikania

Sesja zaczyna się od jednorazowych kopii plików RAW i zapisu bazowej receptury. Każda kolejna próba wraca do stanu bazowego i nakłada recepturę oraz przekazane korekty, na przykład `Exposure2012`, `Shadows2012` albo `Temperature`. Parametry pominięte w próbie nie dziedziczą wartości z poprzedniej. Podglądy ocenia agent, który skryptem wysyła następne ustawienia, więc interfejs Lightrooma nie jest potrzebny przy każdej iteracji. Pełny render zamawia się dopiero po wyborze wariantu.

## Most przez plik Lua

Wtyczka nie ma parsera JSON ani połączenia sieciowego. Skrypt w Pythonie zamienia zadanie zapisane w JSON na lokalny plik Lua, który wtyczka wczytuje. Wynik każdego renderu wraca jako JSON, a obrazy trafiają do osobnego katalogu, więc wcześniejsze wyniki zostają nienaruszone.

## Gdy coś pójdzie nie tak

Przekroczenie czasu po stronie skryptu zostawia zadanie do sprawdzenia, ale nie anuluje pracy. Po awarii zostaje ślad w postaci pliku zadania. Częściowych zadań nic nie wznawia automatycznie: najpierw trzeba sprawdzić odpowiedź i częściowy wynik.

## Na jakim etapie

Przepływ sprawdzono na dwóch plikach SRW z Samsunga NX1000 w obróbce full spectrum, z profilem aparatu i wariantem Pink&Blue. Wynikiem są pliki JPEG 5472 × 3648 px. To sprawdzenie samego przepływu, a nie zakończona optymalizacja zdjęć.
