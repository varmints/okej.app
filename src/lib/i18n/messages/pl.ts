import type { PluralForms } from '../format';

/**
 * @param forms
 * @returns The forms, typed as PluralForms so that other languages may have other categories.
 */
const plural = (forms: PluralForms): PluralForms => forms;

/** Polish texts of the interface. They also define the shape every language follows. */
const pl = {
  site: {
    homeTitle: 'okej.app · projekty, które buduję i rozwijam',
    description:
      'Projekty, które buduję i rozwijam: rozszerzenia przeglądarki Endlessly i BeFox&Sleep, syntezator Kosmische i automatyzacja Lightrooma.',
    skipLink: 'Przejdź do treści',
  },
  nav: {
    label: 'Główna nawigacja',
    projects: 'Projekty',
    notes: 'Notatki',
    about: 'O mnie',
    contact: 'Kontakt',
  },
  language: {
    label: 'Wybór języka',
  },
  footer: {
    tagline:
      'Małe narzędzia i instrumenty, które buduję i rozwijam: rozszerzenia przeglądarki, syntezator i automatyzacja zdjęć. Każdy projekt ma tu własny moduł.',
    projects: 'Projekty',
    site: 'Strona',
    language: 'Język',
    sitemap: 'Mapa strony',
    feed: 'RSS',
    built: 'Zbudowano',
  },
  breadcrumbs: {
    label: 'Ścieżka nawigacji',
  },
  home: {
    kicker: 'Studio · narzędzia i instrumenty',
    title: 'Projekty, które buduję i rozwijam',
    lede: 'Rozszerzenia przeglądarki, syntezator i automat do zdjęć. Każdy projekt to osobny moduł w racku: robi jedną rzecz i ma własną stronę z opisem, a notatki pokazują, jak działa od środka.',
    /** The text of the page's link preview image (og:image), which has room for two lines. */
    card: 'Rozszerzenia przeglądarki, syntezator i automat do zdjęć. Każdy projekt to osobny moduł: robi jedną rzecz i ma własną stronę z opisem.',
    seeRack: 'Zobacz rack',
    seeNotes: 'Notatki',
    scope: 'Oscyloskop z przebiegiem piłokształtnym',
    scopeSource: 'Kosmische · OSC 1',
    scopeWave: 'Saw',
    /**
     * The oscilloscope as a toy (src/lib/client/scope-toy.js). Words are written by its beam, in
     * capitals, and may use only the letters it can draw (a test checks them).
     */
    scopeToy: {
      button: 'Oscyloskop: kliknij, żeby zmienić sygnał',
      words: ['CZEŚĆ', 'OKEJ', 'HEJ!'],
      ecg: 'EKG',
      cosmos: 'Kosmos',
      intervals: {
        octave: 'oktawa',
        fifth: 'kwinta',
        fourth: 'kwarta',
        third: 'tercja',
        sixth: 'seksta',
      },
    },
    rackProjects: 'Rack 01 · Projekty',
    rackStudio: 'Rack 02 · Studio',
    studioContents: 'Notatki · o mnie · kontakt',
    allNotes: 'Wszystkie notatki',
    aboutText:
      'Buduję małe narzędzia i instrumenty: rozszerzenia przeglądarki w Svelte, syntezator w C++ i Flutterze oraz automatyzację zdjęć w Pythonie. Każdy projekt robi jedną rzecz, a zanim trafi do ludzi, przechodzi testy.',
    aboutMore: 'Więcej o mnie',
  },
  modules: plural({ one: 'moduł', few: 'moduły', many: 'modułów', other: 'modułu' }),
  noteCount: plural({ one: 'notatka', few: 'notatki', many: 'notatek', other: 'notatki' }),
  module: {
    open: 'Otwórz projekt',
    platforms: 'Platformy',
    stack: 'Stack',
  },
  projects: {
    kicker: 'Rack 01',
    title: 'Projekty',
    /** The text of the page's link preview image (og:image), which has room for two lines. */
    card: 'Każdy projekt to osobny moduł w racku: robi jedną rzecz, działa na wymienionych platformach i ma własną stronę.',
    description:
      'Rozszerzenia przeglądarki, syntezator i automatyzacja Lightrooma, które buduję i rozwijam. Każdy projekt ma opis, listę platform i notatki.',
    lede: 'Każdy projekt to osobny moduł w racku: robi jedną rzecz, działa na wymienionych platformach i ma własną stronę z opisem, użytymi technologiami i notatkami o rozwiązaniach w kodzie.',
  },
  project: {
    platforms: 'Platformy',
    stack: 'Zbudowany z',
    links: 'Linki',
    notes: 'Notatki o projekcie',
    /** On the tape label of the blank panel, before the name of the site. */
    owner: 'Własność',
    all: 'Wszystkie projekty',
    linkKinds: {
      app: 'Otwórz w przeglądarce',
      site: 'Strona projektu',
      play: 'Google Play',
    },
  },
  notes: {
    kicker: 'Rack 02 · Studio',
    title: 'Notatki',
    /** The text of the page's link preview image (og:image), which has room for two lines. */
    card: 'Krótkie teksty o rozwiązaniach z projektów: co robi kod, dlaczego tak i co wyszło w testach.',
    description:
      'Notatki o tym, jak działają projekty z okej.app: co robi kod, dlaczego tak i co wyszło w testach.',
    lede: 'Krótkie teksty o rozwiązaniach z projektów: co robi kod, dlaczego właśnie tak i co wyszło w testach. Każda notatka opisuje jeden problem, a nowe trafiają też do kanału RSS.',
    empty: 'Nie ma jeszcze notatek.',
    number: 'Nr',
    note: 'Notatka',
    date: 'Data',
    published: 'Opublikowano',
    updated: 'Zaktualizowano',
    project: 'Projekt',
    all: 'Wszystkie notatki',
    feedTitle: 'okej.app · Notatki',
  },
  contact: {
    id: 'kontakt',
    title: 'Kontakt',
    text: 'Pytania, zgłoszenia błędów i pomysły na nowe funkcje przyjmuję mailem. Przy błędzie podaj nazwę projektu, jego wersję oraz przeglądarkę albo system.',
    email: 'E-mail',
    github: 'GitHub',
    feed: 'RSS',
  },
  error: {
    notFoundTitle: 'Brak sygnału',
    notFoundText:
      'Pod tym adresem nic nie gra. Strona mogła zmienić adres albo nigdy nie istniała.',
    otherTitle: 'Przesterowanie',
    otherText: 'Coś poszło nie tak po stronie serwera. Spróbuj ponownie za chwilę.',
    scope: 'Oscyloskop bez sygnału',
    status: 'Kod błędu',
    home: 'Strona główna',
  },
  gateway: {
    tagline:
      'Narzędzia i instrumenty, które buduję: rozszerzenia przeglądarki, syntezator i automatyzacja zdjęć.',
    choose: 'Wybierz język',
  },
};

export default pl;

export type Messages = typeof pl;
