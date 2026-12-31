import type { Messages } from './pl';

/** English texts of the interface. */
const en: Messages = {
  site: {
    homeTitle: 'okej.app — Digital tools & instruments',
    description:
      'Projects I build and keep improving: the Endlessly and BeFox&Sleep browser extensions, the Kosmische synthesizer, Lightroom automation and the game The Last Cut.',
    skipLink: 'Skip to content',
    newTab: 'opens in a new tab',
  },
  palette: {
    names: ['Cobalt', 'Night', 'Solar', 'Sulphur'],
    hint: 'Click to change color. Hold or use Shift + Enter for automatic mode.',
  },
  nav: {
    label: 'Main navigation',
    projects: 'Projects',
    notes: 'Notes',
    about: 'About',
    contact: 'Contact',
  },
  language: {
    label: 'Language',
  },
  footer: { top: 'Back to top', sitemap: 'Sitemap' },
  breadcrumbs: {
    label: 'Breadcrumb',
  },
  home: {
    title: 'Digital tools & instruments',
    lede: 'I build browser extensions, a synthesizer, photo editing tools and a two-player game.',
    aboutText:
      'I build small tools that each do one thing. I pick the technology to fit the goal: Svelte for the browser extensions, C++ and Flutter for sound, Python for photography. I’m happy to take on new projects and collaborations. In my notes I explain how these tools work.',
    close: 'Close',
    loading: 'Loading…',
    loaded: 'Loaded.',
    previewError: 'Couldn’t load the preview. Use the link below to open the full page.',
    fullProject: 'Full project',
    fullNote: 'Note page',
  },
  projects: {
    title: 'Projects',
    view: 'Project view',
    covers: 'Covers',
    index: 'Index',
    previous: 'Previous project',
    next: 'Next project',
    pause: 'Pause project carousel',
    play: 'Start automatic rotation of projects',
    description:
      'Browser extensions, a synthesizer, a two-player game and Lightroom automation that I build and keep improving. Each project has a description, its platforms and notes.',
  },
  project: {
    platforms: 'Platforms',
    stack: 'Built with',
    notes: 'Notes about this project',
    all: 'All projects',
    linkKinds: {
      app: 'Open in the browser',
      site: 'Project website',
      play: 'Google Play',
    },
  },
  notes: {
    title: 'Notes',
    card: 'Short pieces about the solutions inside the projects: what the code does, why and what the tests showed.',
    description:
      'Notes on how the okej.app projects work: what the code does, why it does it that way and what the tests showed.',
    empty: 'No notes yet.',
    published: 'Published',
    updated: 'Updated',
    project: 'Project',
    all: 'All notes',
    siblings: 'More notes',
    older: 'Older',
    newer: 'Newer',
    feedTitle: 'okej.app · Notes',
  },
  contact: {
    id: 'contact',
    text: 'Questions, bug reports and ideas for new features are welcome by e-mail. For a bug, please include the project, its version and your browser or system.',
  },
  error: {
    notFoundTitle: 'No signal',
    notFoundText:
      'Nothing is playing at this address. The page may have moved, or it never existed.',
    otherTitle: 'Clipping',
    otherText: 'Something went wrong on the server. Try again in a moment.',
    status: 'Error code',
    home: 'Home page',
  },
  gateway: {
    tagline:
      'Tools and instruments I build: browser extensions, a synthesizer, a game and photo automation.',
    choose: 'Choose a language',
  },
};

export default en;
