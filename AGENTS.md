# Instrukcje dla agentów AI

Opis projektu, treści, wyglądu i wdrożenia jest w `README.md`.

## Zmiany w interfejsie

- Gdy zmiana dotyczy wyglądu lub obsługi strony (układ, kolory, typografia, komponenty, animacje,
  responsywność, dostępność), przed rozpoczęciem pracy użyj skilla **UI/UX Pro Max**
  (`ui-ux-pro-max`; w Claude Code `ui-ux-pro-max:ui-ux-pro-max`).
- Skilla nie trzeba używać przy zmianach, które nie wpływają na interfejs, np. w samych treściach,
  testach, skryptach albo wdrożeniu.
- Wskazówki skilla dopasuj do obecnego wyglądu strony, opisanego w `README.md` w części „Wygląd”.
  Nie zastępuj nimi palet, krojów ani układu, chyba że o to chodzi w zadaniu.
- Jeśli skill nie jest dostępny, napisz o tym i pracuj dalej bez niego.

## Pluginy

Te pluginy z katalogu Anthropic są włączone na koncie claude.ai autora, nie w repozytorium.
Jeśli któregoś nie ma w sesji, napisz o tym i pracuj dalej bez niego.

- **A11y Enforcer** (WCAG 2.2, polecenia `a11y-check` i `contrast`) – po zmianach w interfejsie,
  razem z UI/UX Pro Max. Sprawdzaj kontrast we wszystkich czterech paletach oraz klawiaturę i fokus
  w oknie podglądu.
- **Perf Profiler** (Lighthouse i Core Web Vitals, polecenie `perf-audit`) – gdy zmiana może
  wpłynąć na szybkość strony: fonty, obrazki, skrypty w `src/lib/client/`, style.
- **SEO-AEO-GEO Ultimate** – przy zmianach w adresach, `hreflang`, mapie strony, `Seo.svelte`,
  obrazkach podglądu i danych strukturalnych. Nie dodawaj do tekstów strony wzmianek o AI ani
  narzędziach AI, nawet jeśli plugin to doradza.
- **typescript-lsp** – podpowiedzi typów i błędów w kodzie TypeScript; nie zastępuje
  `npm run check`.
