# okej.app

SvelteKit 3 z adapterem Node, Svelte 5, Tailwind 4 i TypeScript. Strony są prerenderowane do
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

- **Projekty:** `src/content/projects/<id>/pl.md` i `en.md`, oba wymagane. Pola: `title`,
  `category`, `summary`, `description` i `knobs` (trzy podpisy gałek). Kolor, platformy, technologie,
  linki i kolejność w racku ustawia `src/lib/content/projects.ts`.
- **Notatki:** `src/content/notes/<id>/pl.md` i `en.md`; notatka może mieć jedną wersję językową.
  Pola: `title`, `slug`, `description`, `date` (RRRR-MM-DD) oraz opcjonalnie `updated`, `project`
  (id projektu) i `draft: true` – szkic widać tylko w `npm run dev`.
- **O mnie:** `src/content/pages/about/pl.md` i `en.md`.
- **Dane strony:** `src/lib/site.ts` (autor, e-mail, GitHub). Puste pola są ukrywane.
- Budowanie przerywa się na nieznanym polu, złej dacie, brakującej wersji projektu albo powtórzonym
  `slug`, z nazwą pliku w komunikacie.

## Wygląd

- Kolory, fonty i ruch są w `src/routes/layout.css`. Kolory modułów oznaczają tylko diody, paski,
  kable, podkreślenia i ozdobne litery w konturze, nigdy tekst do czytania.
- Nadtytuł biegnie pionowo obok tytułu na każdym ekranie (`KickerTitle`). Od 1024 px dochodzą
  opisy na bokach szafy (`cheeks` w `RackFrame`) i zaślepki (`BlankPanel`) z dużymi literami w
  konturze, które wypełniają resztę kolumny; od 1280 px obok notatki biegnie nazwa jej projektu.
  Boki, zaślepki i litery w konturze są tylko ozdobą (`aria-hidden`).
- Na telefonach (poniżej 640 px) strona jest ułożona jak panel syntezatora, a nie lista. Nawigacja
  to rząd klawiszy jak kroki sekwencera, z zapaloną diodą przy bieżącym dziale, a liczniki na
  stronie głównej stoją w pasku jak pola wyświetlacza. Szafy sięgają krawędzi ekranu. Moduły
  projektów stoją obok siebie w rzędzie przewijanym w bok, z kablem z pierwszego do drugiego i
  diodami pod spodem, z których świeci ta modułu na widoku. „O mnie” i „Kontakt” to dwa wąskie
  moduły obok siebie: adres e-mail jest w małym wyświetlaczu, a gniazda stoją w kolumnie.
- Logo (`Logo.svelte`) to gniazdo z wtykiem, nazwa i kabel krosowy biegnący pod nią do drugiego,
  mniejszego gniazda. W nagłówku po otwarciu strony przebiega po kablu sygnał, a na stronie
  głównej kabel najpierw opada na miejsce. Po najechaniu kabel podskakuje, a sygnał biegnie co
  chwilę. Ten sam znak jest w `static/favicon.svg` i na obrazkach podglądu linków.
- Fonty są w paczkach Fontsource i serwowane z okej.app: tekst to Fraunces (zmienny, z osiami `SOFT`
  60 i `WONK` 1), nagłówki i etykiety to Barlow Condensed, a daty, numery i specyfikacje to DM Mono.
  Łacińskie pliki fontów pierwszego ekranu, Fraunces i Barlow Condensed 700, są wczytywane z
  wyprzedzeniem: wybiera je do `<link rel="preload">` hook w `src/hooks.server.ts`.
- Animacje są w samym CSS, bo strony nie mają JavaScriptu. Wszystko, co rusza się samo (wejście
  treści, gałki, diody, oscyloskop, kabel, logo), kończy się przed upływem 5 sekund. Pojawianie
  się przy przewijaniu, pasek postępu czytania i diody pod rzędem modułów na telefonie działają
  tylko w przeglądarkach z animacjami sterowanymi przewijaniem; gdzie ich nie ma, wszystkie diody
  świecą. Przy `prefers-reduced-motion: reduce` nic się nie porusza.

## Obrazki podglądu linków

- Każda strona z mapy strony ma obrazek 1200×630 pod `/og/<adres strony>.png`, np.
  `/og/pl/projekty/kosmische.png`. Pokazuje stronę jako moduł w racku, a `og:image`, `twitter:card`
  i opis obrazka (`og:image:alt`) ustawia `src/lib/components/Seo.svelte`.
- Obrazki rysują przy budowaniu satori i resvg (`src/lib/server/og/render.ts`); treść kart ustala
  `src/lib/server/og/cards.ts`. Serwer na small.pl ich nie rysuje i nie potrzebuje tych paczek.
- satori nie czyta fontów zmiennych, więc tekst na obrazkach to statyczny Fraunces
  (`@fontsource/fraunces`). Testy sprawdzają, czy kolory obrazków zgadzają się z `layout.css` i czy
  tekst każdej karty mieści się nad stopką.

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
   dokłada pliki z `build/client/_app/immutable` do `public/`, wpisuje nazwę wydania do
   `current-release` i restartuje stronę (`devil www restart`). Gdy restart się nie uda,
   `current-release` wraca do poprzedniego wydania,
4. czeka, aż `/health` poda numer nowego builda,
5. sprawdza, czy strony każdego rodzaju (`/`, `/pl`, `/en`, sekcję, projekt, „O mnie”), RSS,
   `/sitemap.xml`, `/robots.txt`, obrazek podglądu (`/og/pl.png`), `/favicon.svg` i arkusz stylów
   strony `/pl` odpowiadają 200 bez przekierowania, a nieistniejąca strona – 404; kanał RSS musi
   mieć typ `application/rss+xml`.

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
  wydań, dzięki czemu strona wysłana tuż przed restartem dalej znajduje style i fonty. Resztę (np.
  `favicon.svg`) podaje Node z folderu wydania. Stron HTML nie ma w `public/`: nginx przekierowuje
  `/pl` na `/pl/`, gdy istnieje folder `public/pl`, a strona przekierowuje z powrotem – powstaje
  pętla,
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
