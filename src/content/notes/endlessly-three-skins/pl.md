---
title: 'Jeden kod, trzy skórki: Material 3, Fluent 2 i Acorn'
slug: jeden-kod-trzy-skorki
description: Okienko Endlessly wygląda jak część Chrome, Edge i Firefoksa, choć powstaje z jednego kodu w Svelte 5 i Tailwind 4. Tak działają skórki, tokeny i ich kontrola.
date: 2026-12-09
project: endlessly
---

Okienko Endlessly ma wyglądać jak część przeglądarki, a nie jak aplikacja z własną marką. Dlatego każda wersja dostaje skórkę w języku projektowym swojej przeglądarki:

- **Chrome**, a także Brave, Opera, Vivaldi i Arc: Material 3, jak w menu i dymkach Chrome,
- **Edge**: Fluent 2, jak w ustawieniach Windows 11 i panelach Edge,
- **Firefox**: Acorn, jak w panelach Firefoksa.

Wszystkie trzy pokazują tę samą treść w tej samej kolejności: główny przełącznik, przełącznik dla każdej witryny i stopkę z informacją, że rozszerzenie nie zbiera danych, oraz numerem wersji. Nie ma ilustracji, kolorów marki poza ikoną na pasku narzędzi ani animacji poza ruchem przełącznika.

## Skórkę wybiera build

Skórkę wybiera kompilacja. Atrybut `data-skin` na elemencie `<html>` wybiera zestaw tokenów, a komponent okienka wybiera układ. Jasny i ciemny wygląd idą za `prefers-color-scheme`; osobnego przełącznika motywu nie ma.

## Tokeny zamiast kolorów

Każda skórka definiuje wszystkie tokeny w jednym pliku, na `:root[data-skin='…']`, z osobnym blokiem dla trybu ciemnego. Nic innego nie definiuje kolorów. Tailwind 4 dostaje tokeny `--sk-*` przez `@theme inline`, więc znaczniki używają klas takich jak `bg-surface`, `text-fg` czy `text-accent`. Kolory wpisane wprost w znaczniki są zabronione.

Wyciszony tekst ma jeden poziom, a każda wartość spełnia WCAG AA (4,5:1) na swoim tle. Hierarchię budują rozmiar i grubość pisma, a nie coraz bledszy tekst.

## Jeden przełącznik dla trzech skórek

Przełącznik to jeden komponent dla wszystkich skórek: `<button role="switch" aria-checked>` z dostępną nazwą. Geometrię i kolory bierze z tokenów `--sw-*`, a jego gałkę ustawiają właściwości logiczne CSS, więc w językach pisanych od prawej do lewej przełącznik odwraca się sam.

## Kontrola każdej zmiany

Zmiana wyglądu kończy się przejrzeniem dziewięciu zrzutów: trzech skórek w trybie jasnym i ciemnym oraz wersji niemieckiej, polskiej i arabskiej. Dopiero potem idą testy rozszerzenia w przeglądarce.
