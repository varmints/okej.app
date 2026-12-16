---
title: BeFox&Sleep wycofuje stare prośby o obserwowanie
slug: befox-and-sleep-wycofuje-stare-prosby
description: Nowy krok Cancel requests w BeFox&Sleep 0.14.0 wycofuje prośby o obserwowanie, których prywatne konta nie przyjęły. Skąd bierze listę i czego nie rusza.
date: 2026-12-16
project: befox-and-sleep
---

Prośba o obserwowanie prywatnego konta czeka, dopóki ktoś jej nie przyjmie, nie odrzuci albo nie wycofa. Po kilku miesiącach takich próśb potrafią zebrać się setki. BeFox&Sleep 0.14.0 ma na to nowy krok automatyzacji: **Cancel requests**.

## Lista z eksportu danych

Krok pracuje na osobnej liście **Requests**. Profile można dopisać ręcznie albo wziąć z archiwum ZIP z danymi pobranymi z Instagrama. Po imporcie rozszerzenie proponuje prośby starsze niż 30 dni, od najstarszej, i podaje, ile pominęło i dlaczego. Na listę trafiają dopiero po potwierdzeniu.

Granica 30 dni wzięła się z danych: w eksporcie, na którym powstawała ta funkcja, tylko jedna z 74 przyjętych próśb czekała dłużej.

## Jedna prośba na cykl

W jednym cyklu rozszerzenie wycofuje najwyżej jedną prośbę. Najpierw otwiera profil i sprawdza jego stan:

- **Requested**: prośba nadal czeka, więc zostaje wycofana,
- **Following**: ktoś ją w międzyczasie przyjął, więc obserwowanie zostaje,
- **Follow**: prośby już nie ma, więc profil tylko znika z listy.

Ten krok nikogo nie odobserwowuje i omija profile z listy Keep. Jeśli po potwierdzeniu profil nadal pokazuje Requested, rozszerzenie uznaje to za ograniczenie ze strony Instagrama i robi przerwę.

Wycofany profil nie wraca od razu do kolejki obserwowania. Czeka tyle samo co po odobserwowaniu, domyślnie 150 dni.

## Jak włączyć

Krok jest domyślnie wyłączony. Włącza się go w opcjach, w sekcji **Cancel requests**, gdzie można też ustawić, w jakiej części cykli ma działać.

Wersja 0.14.0 jest dostępna w [Chrome Web Store](https://chromewebstore.google.com/detail/instagram-unfollow-non-fo/iokjdmcjdjbpmgedgbjffpoojclbclll).
