---
title: 'Kosmische w przeglądarce: szybszy start i granie w aplikacjach'
slug: kosmische-w-przegladarce-audioworklet
description: Silnik Kosmische działa teraz w wątku audio przeglądarki, bez pamięci współdzielonej. Strona startuje szybciej, gra też w przeglądarce Instagrama i nie pobiera nic od Google.
date: 2026-11-18
project: kosmische
---

Wersja Kosmische w przeglądarce dostała w ostatnich dwóch tygodniach nowy sposób uruchamiania silnika. Najważniejsze zmiany dotyczą tego, gdzie strona w ogóle zadziała i jak szybko zagra.

## Silnik w wątku audio

Do tej pory silnik w WebAssembly potrzebował wątków i pamięci współdzielonej. Przeglądarka daje je tylko stronom w trybie izolacji między domenami, a przeglądarki wbudowane w aplikacje, na przykład w Instagramie i Facebooku, takiego trybu nie mają. Link otwarty z wiadomości zatrzymywał się więc na pierwszym kroku ładowania.

Teraz cały silnik działa w AudioWorklet, czyli w wątku, w którym przeglądarka sama liczy dźwięk. Nie potrzebuje pamięci współdzielonej, więc gra w każdej przeglądarce, która obsługuje AudioWorklet, także w tych wbudowanych w aplikacje. Przeglądarka bez AudioWorklet pokazuje komunikat, który otwiera albo kopiuje adres do innej przeglądarki.

## Interfejs nie czeka na silnik

Interfejs we Flutterze ładuje się równolegle z silnikiem. Instrument pojawia się od razu i przejmuje silnik, gdy ten dotrze. Jeśli silnika nie da się uruchomić, aplikacja podaje powód, a **RETRY** próbuje jeszcze raz bez utraty kroków, tempa ani orbity LIVE.

W przeglądarkach opartych na Chromium sam interfejs jest teraz skompilowany do WebAssembly i rysuje w osobnym wątku. Pozostałe przeglądarki dostają wersję w JavaScripcie.

## Nic od Google

Strona nie pobiera już żadnych plików z zewnątrz. Fonty zapasowe Fluttera, które wcześniej przychodziły z serwerów Google, są teraz częścią wydania. Polityka prywatności mówi wprost, że Kosmische nie łączy się z usługami fontów ani z innymi zewnętrznymi serwisami.

## Strony wokół jednego instrumentu

Strony „O aplikacji”, polityka prywatności i strona błędu 404 są zwykłymi dokumentami HTML, które czytają też wyszukiwarki i czytniki ekranu. Przejście między nimi nie wyłącza instrumentu: dźwięk, tempo i orbita LIVE grają dalej. Nieistniejący adres zwraca prawdziwy błąd 404, a nie stronę główną.

[Zagraj w przeglądarce](https://kosmische.okej.app/).
