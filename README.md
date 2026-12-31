# okej.app

SvelteKit 3 z adapterem Node, Svelte 5 i TypeScript. Strony są prerenderowane do
statycznego HTML i działają bez JavaScriptu. Node obsługuje tylko 404, `/health` i kanały RSS.

## Wymagania

- Node.js 24 lub nowszy.
- Do wdrożenia: PowerShell 7 oraz `ssh` i `scp` z kluczem do konta na small.pl.

## Praca lokalna

```powershell
npm install
```

```powershell
npm run dev
```

- `npm run check` – Prettier, ESLint, svelte-check i testy (Vitest).
- `npm run format` – formatuje wszystkie pliki.
- `npm run build` – buduje stronę do `build/` (gotowe strony HTML są w `build/prerendered`).
- `npm start` – uruchamia zbudowany serwer pod http://localhost:3000.

## Języki i adresy

- Każda strona ma wersję polską i angielską, z przetłumaczonymi adresami, np.
  `/pl/projekty/kosmische` i `/en/projects/kosmische`.
- `okej.app/` nie ma własnej treści, tylko wybiera język: najpierw zapamiętany wybór (ciasteczko
  `lang`, zapisywane po kliknięciu PL albo EN), potem strefę czasową przeglądarki (`Europe/Warsaw`
  daje polski), a w każdym innym przypadku angielski. Bez JavaScriptu prowadzi do `/en`.
- Adresy `/pl/...` i `/en/...` nigdy nie przekierowują, więc wyszukiwarki widzą obie wersje.
  Znaczniki `hreflang` łączą wersje i wskazują angielską jako domyślną (`x-default`).
- Teksty interfejsu są w `src/lib/i18n/messages/pl.ts` i `en.ts`, a słowa w adresach w
  `src/lib/i18n/routes.ts`.

## Treści

- **Projekty:** `src/content/projects/<id>/pl.md` i `en.md`, oba wymagane. Pola to `title`,
  `category`, `summary` i `description`. Platformy, technologie, linki i kolejność w katalogu
  ustawia `src/lib/content/projects.ts`. Każdy projekt ma w `CoverArt.svelte` symbol SVG
  z identyfikatorem `cover-<id>`.
- **Notatki:** `src/content/notes/<id>/pl.md` i `en.md`; notatka może mieć jedną wersję językową.
  Pola: `title`, `slug`, `description`, `date` (RRRR-MM-DD) oraz opcjonalnie `updated`, `project`
  (id projektu) i `draft: true` – szkic widać tylko w `npm run dev`.
- **Nowa notatka co dwa tygodnie,** w środę (kolejne terminy: 30.12.2026, 13.01.2027, …). Temat
  bierze się z historii gita projektów z katalogu (`git log --since=<data poprzedniej notatki>`
  w ich repozytoriach): jedna notatka opisuje jedną większą nowość albo kilka zmian tego samego
  projektu, z datą z dnia publikacji. Notatkę napisaną wcześniej zostawia się z `draft: true`
  i datą swojego terminu, a w dniu publikacji usuwa się `draft` i wdraża stronę.
- **O mnie:** `src/content/pages/about/pl.md` i `en.md`. Znacznik `{{projects}}` wstawia listę
  w kolejności z katalogu. Opis pochodzi z opcjonalnego pola `about` w pliku projektu
  w danym języku. Gdy go brakuje, strona używa `summary`.
- **Dane strony:** `src/lib/site.ts` (autor, e-mail, GitHub, Instagram). Puste pola są ukrywane.
- Budowanie przerywa się na nieznanym polu, złej dacie, brakującej wersji projektu albo powtórzonym
  `slug`, z nazwą pliku w komunikacie.

## Wygląd

- Przy pierwszej wizycie strona losuje jedną z palet: Kobalt, Noc, Solar albo Siarka.
  Na stronie głównej przełącza je kropka w logo, a przytrzymanie lub Shift + Enter włącza Auto.
  Wylosowana lub wybrana paleta pozostaje w `localStorage`. Gdy zapis jest zablokowany, zamiast
  losowania jest Kobalt.
  Auto wybiera Noc od godziny po zachodzie do godziny przed wschodem słońca.
  `src/lib/client/palette.js` korzysta ze strefy czasowej urządzenia i przybliżonych
  współrzędnych z `places.json` (dane zone.tab i aliasy z Kosmische). Plik jest pobierany dopiero
  przy włączeniu Auto, a pozycja bieżącej strefy zostaje w `localStorage`. Dla stref bez
  współrzędnych obowiązują godziny 20–7. Bez JavaScriptu zostaje Kobalt.

- Katalog, typografia i ruch są w `src/routes/layout.css`. Nagłówki używają Archivo, tekst
  Space Grotesk. Rozmiary tekstu są w `rem`, żeby rosły z tekstem ustawionym w przeglądarce.
  Pliki z Fontsource są serwowane z okej.app. Hook w `src/hooks.server.ts` ładuje
  z wyprzedzeniem podstawowe łacińskie zestawy obu krojów.
- Na stronie głównej `src/lib/client/carousel.js` przesuwa okładki o jeden projekt co 6 sekund.
  Widać cztery okładki, do 1000 px dwie, a na najwęższych ekranach jedną. Strzałki i gest
  przesunięcia działają w pętli. Najechanie myszą tymczasowo zatrzymuje ruch. Po ręcznej zmianie,
  wejściu klawiaturą lub przy `prefers-reduced-motion` przewijanie można włączyć przyciskiem.
  Pełny katalog i strona bez JavaScriptu zachowują siatkę. Przełącznik okładek i indeksu
  w `Catalogue.svelte` działa przez przyciski radiowe i CSS.
- Na stronie głównej zwykłe kliknięcie projektu lub notatki otwiera okno z treścią
  (`Preview.svelte` i `src/lib/client/reader.js`). Podgląd pobiera tekst z pełnej strony
  przy pierwszym otwarciu (myszą już przy naciśnięciu przycisku) i pokazuje jej adres w pasku
  przeglądarki. Wstecz zamyka okno, a Dalej otwiera je ponownie. Odświeżenie, skopiowany link
  i nawigacja bez JavaScriptu prowadzą do pełnej strony wpisu. Po powrocie katalog ma ten sam
  widok i to samo miejsce.
  Nagłówki sekcji prowadzą do pełnych list i strony o autorze.

## Obrazki podglądu linków

- Każda strona z mapy strony ma obrazek 1200×630 pod `/og/<adres strony>.png`, np.
  `/og/pl/projekty/kosmische.png`. Metadane ustawia `src/lib/components/Seo.svelte`.
- Treść kart ustala `src/lib/server/og/cards.ts`. Obrazki powstają podczas budowania
  w `src/lib/server/og/render.ts` z użyciem satori, resvg oraz statycznych wersji Archivo
  i Space Grotesk. Testy sprawdzają wymiary, kolory oraz rozmieszczenie tekstów i logo.

## Wdrożenie na small.pl

### Jednorazowo na serwerze (SSH)

```sh
devil www add okej.app nodejs /usr/local/bin/node24 production
devil www options okej.app processes 1
devil dns add okej.app okej.app A <IP>
devil ssl www add <IP> le le okej.app
```

Dla okej.app zrobione 2026-12-09, `<IP>` = 128.204.223.15 (web2.small.pl). `devil www add`
nie dodał rekordu A do istniejącej strefy DNS, stąd `devil dns add`; nowy rekord bywa widoczny w części sieci dopiero po ok. 20 minutach.

- Jeśli `devil www list` już pokazuje `okej.app` z innym typem niż Node.js, najpierw zrób kopię
  `~/domains/okej.app`: usunięcie strony w panelu kasuje jej pliki.
- `<IP>` to adres serwera, na który wskazuje domena (widać go w panelu DevilWEB, w zakładce SSL).
- Domeny `.app` działają tylko przez HTTPS, więc bez certyfikatu przeglądarka nie otworzy strony.

### Konfiguracja

Skrypt czyta `scripts/deploy-config.json` (poza gitem). Wzór jest w
`scripts/deploy-config.example.json`:

- `sshTarget` – login i serwer, np. `login@s1.small.pl`,
- `domain` – nazwa strony w `devil www`,
- `remoteDirectory` – folder `public_nodejs` strony, względem katalogu domowego,
- `publicUrl` – adres strony, bez ukośnika na końcu.

### Wdrożenie

Podgląd: sprawdza, buduje i pakuje wydanie, wypisuje cele i niczego nie wysyła.

```powershell
npm run deploy:plan
```

Wdrożenie:

```powershell
npm run deploy
```

Skrypt `scripts/deploy.ps1`:

1. nie rusza, gdy z tego folderu trwa już inne wdrożenie (blokada `.deploy/lock`, którą system
   zwalnia razem z procesem), potem uruchamia `npm run check` (pomija je `-SkipChecks`) i
   `npm run build`,
2. pakuje wydanie: `app.js` i `package.json` (start Passengera) oraz `build/` (serwer Node, który
   podaje też gotowe strony HTML z `build/prerendered`). Numer builda sprawdza w kopii, którą
   pakuje,
3. wysyła paczkę razem ze skryptem `scripts/deploy-remote.sh` i uruchamia go w jednej sesji SSH.
   Skrypt idzie jako plik, bo długą komendę niektóre wersje ssh ucinają (ta z Gita po 8 KiB). Ten
   skrypt sprawdza sumę SHA-256, rozpakowuje wydanie do jego własnego folderu `releases/<wydanie>`,
   przenosi do `public/` pliki z `_app/immutable` wydania, które działało do tej pory, a usuwa
   stamtąd pliki nowego wydania, wpisuje nazwę wydania do
   `current-release` i restartuje stronę (`devil www restart`). Gdy restart się nie uda,
   `current-release` wraca do poprzedniego wydania,
4. czeka, aż `/health` poda numer nowego builda,
5. sprawdza, czy strony każdego rodzaju (`/`, `/pl`, `/en`, sekcję, projekt, „O mnie”), RSS,
   `/sitemap.xml`, `/robots.txt`, obrazek podglądu (`/og/pl.png`), `/favicon.svg` i arkusz stylów
   strony `/pl` odpowiadają 200 bez przekierowania, a nieistniejąca strona – 404; kanał RSS musi
   mieć typ `application/rss+xml`, a arkusz stylów nagłówek `Cache-Control` z `immutable` (czyli
   podaje go Node, nie nginx).

Nieudane połączenie SSH skrypt ponawia do trzech razy. Paczka zostaje na serwerze, dopóki jej
wydanie nie działa, więc ponowiona aktywacja kończy to, czego nie skończyła pierwsza, a gdy
wydanie już działa, tylko to stwierdza. Naraz trwa tylko jedna aktywacja: blokadę na
`.deploy.lock` zakłada `lockf(1)`, a system zwalnia ją, gdy kończy się ostatni proces aktywacji,
więc blokada nigdy nie zostaje porzucona.

### Pliki na serwerze

W folderze `public_nodejs`:

- `releases/<wydanie>/` – `app.js`, `package.json` i `build/` jednego wydania; po rozpakowaniu nic
  ich nie zmienia. Wdrożenie zostawia trzy najnowsze wydania oraz to, które wskazuje
  `current-release`, a starsze usuwa,
- `current-release` – nazwa wydania, które uruchamia `app.js`. Proces czyta ją raz, przy starcie,
  i do końca podaje pliki z folderu swojego wydania; na nowe wydanie stronę przenosi dopiero
  restart. Działający proces nigdy więc nie trafia na pliki innego wydania (adapter Node zapamiętuje
  przy starcie rozmiary plików, a podmienione pliki wysyłałby ucięte),
- `app.js`, `package.json` – start Passengera (`scripts/passenger-app.cjs`),
- `public/` – pliki, które nginx serwuje bez Node: zahaszowane pliki z `_app/immutable` zachowanych
  wydań, które już nie działają, dzięki czemu strona wysłana tuż przed restartem dalej znajduje
  style i fonty. Działające wydanie podaje swoje pliki samo, przez Node: skompresowane (Brotli lub
  gzip) i z `Cache-Control: public,max-age=31536000,immutable`. nginx wysłałby je bez kompresji
  i bez tego nagłówka, a small.pl nie ma opcji, która by go dodała (`cache` to pamięć podręczna
  odpowiedzi po stronie serwera). Resztę (np. `favicon.svg`) też podaje Node z folderu wydania.
  Stron HTML nie ma w `public/`: nginx przekierowuje `/pl` na `/pl/`, gdy istnieje folder
  `public/pl`, a strona przekierowuje z powrotem – powstaje pętla,
- `.deploy.lock` – blokada aktywacji, `.deploy.active` – nazwa ostatniego wydania, którego restart
  się udał.

### Powrót do poprzedniej wersji

Na serwerze wpisz do `current-release` nazwę jednego z zachowanych wydań i zrestartuj stronę:

```sh
cd ~/domains/okej.app/public_nodejs
ls releases
echo 20261210-120000-0123abcd > current-release.new && mv current-release.new current-release
devil www restart okej.app
```

`/health` poda wtedy numer builda tego wydania. Następne wdrożenie nie usunie wydania, na którym
strona działa.
