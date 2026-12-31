/** Polish texts of the interface. They also define the shape every language follows. */
const pl = {
  site: {
    homeTitle: 'okej.app — Narzędzia i instrumenty',
    description:
      'Projekty, które buduję i rozwijam: rozszerzenia przeglądarki Endlessly i BeFox&Sleep, syntezator Kosmische, automatyzacja Lightrooma i gra The Last Cut.',
    skipLink: 'Przejdź do treści',
    newTab: 'otwiera się w nowej karcie',
  },
  palette: {
    names: ['Kobalt', 'Noc', 'Solar', 'Siarka'],
    hint: 'Kliknij, aby zmienić kolor. Przytrzymaj lub użyj Shift + Enter, aby włączyć automatykę.',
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
  footer: { top: 'Wróć na górę', sitemap: 'Mapa strony' },
  breadcrumbs: {
    label: 'Ścieżka nawigacji',
  },
  home: {
    title: 'Narzędzia i instrumenty',
    lede: 'Tworzę rozszerzenia przeglądarki, syntezator, narzędzia do obróbki zdjęć i grę dla dwóch osób.',
    aboutText:
      'Buduję małe narzędzia, z których każde robi jedną rzecz. Technologię dobieram do celu: rozszerzenia powstały w Svelte, dźwięk w C++ i Flutterze, a automatyzacja zdjęć w Pythonie. Chętnie podejmę się nowego projektu albo współpracy. W notatkach pokazuję, jak te narzędzia działają od środka.',
    close: 'Zamknij',
    loading: 'Wczytywanie…',
    loaded: 'Wczytano.',
    previewError: 'Nie udało się wczytać podglądu. Otwórz pełną stronę poniżej.',
    fullProject: 'Strona projektu',
    fullNote: 'Strona notatki',
  },
  projects: {
    title: 'Projekty',
    view: 'Widok projektów',
    covers: 'Okładki',
    index: 'Indeks',
    previous: 'Poprzedni projekt',
    next: 'Następny projekt',
    pause: 'Wstrzymaj przewijanie projektów',
    play: 'Włącz automatyczne przewijanie projektów',
    description:
      'Rozszerzenia przeglądarki, syntezator, gra dla dwóch osób i automatyzacja Lightrooma, które buduję i rozwijam. Każdy projekt ma opis, listę platform i notatki.',
  },
  project: {
    platforms: 'Platformy',
    stack: 'Zbudowany z',
    notes: 'Notatki o projekcie',
    all: 'Wszystkie projekty',
    linkKinds: {
      app: 'Otwórz w przeglądarce',
      site: 'Strona projektu',
      play: 'Google Play',
    },
  },
  notes: {
    title: 'Notatki',
    /** The text of the page's link preview image (og:image), which has room for two lines. */
    card: 'Krótkie teksty o rozwiązaniach z projektów: co robi kod, dlaczego tak i co wyszło w testach.',
    description:
      'Notatki o tym, jak działają projekty z okej.app: co robi kod, dlaczego tak i co wyszło w testach.',
    empty: 'Nie ma jeszcze notatek.',
    published: 'Opublikowano',
    updated: 'Zaktualizowano',
    project: 'Projekt',
    all: 'Wszystkie notatki',
    siblings: 'Inne notatki',
    older: 'Starsza',
    newer: 'Nowsza',
    feedTitle: 'okej.app · Notatki',
  },
  contact: {
    id: 'kontakt',
    text: 'Pytania, zgłoszenia błędów i pomysły na nowe funkcje przyjmuję mailem. Przy błędzie podaj nazwę projektu, jego wersję oraz przeglądarkę albo system.',
  },
  error: {
    notFoundTitle: 'Brak sygnału',
    notFoundText:
      'Pod tym adresem nic nie gra. Strona mogła zmienić adres albo nigdy nie istniała.',
    otherTitle: 'Przesterowanie',
    otherText: 'Coś poszło nie tak po stronie serwera. Spróbuj ponownie za chwilę.',
    status: 'Kod błędu',
    home: 'Strona główna',
  },
  gateway: {
    tagline:
      'Narzędzia i instrumenty, które buduję: rozszerzenia przeglądarki, syntezator, gra i automatyzacja zdjęć.',
    choose: 'Wybierz język',
  },
};

export default pl;

export type Messages = typeof pl;
