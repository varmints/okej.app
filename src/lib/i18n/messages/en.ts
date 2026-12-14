import type { Messages } from './pl';

/** English texts of the interface. */
const en: Messages = {
  site: {
    homeTitle: 'okej.app · projects I build and keep improving',
    description:
      'Projects I build and keep improving: the Endlessly and BeFox&Sleep browser extensions, the Kosmische synthesizer and Lightroom automation.',
    skipLink: 'Skip to content',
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
  footer: {
    tagline:
      'Small tools and instruments I build and keep improving: browser extensions, a synthesizer and photo automation. Each project has a module of its own here.',
    projects: 'Projects',
    site: 'Site',
    language: 'Language',
    sitemap: 'Sitemap',
    feed: 'RSS',
    built: 'Built',
  },
  breadcrumbs: {
    label: 'Breadcrumb',
  },
  home: {
    kicker: 'Studio · tools and instruments',
    title: 'Projects I build and keep improving',
    lede: 'Browser extensions, a synthesizer and a photo automation tool. Each project is a module in the rack: it does one thing and has a page of its own, and the notes show how it works inside.',
    card: 'Browser extensions, a synthesizer and a photo automation tool. Each project is its own module: it does one thing and has a page of its own.',
    seeRack: 'See the rack',
    seeNotes: 'Notes',
    scope: 'Oscilloscope showing a sawtooth wave',
    scopeSource: 'Kosmische · OSC 1',
    scopeWave: 'Saw',
    scopeToy: {
      button: 'Oscilloscope: click to change the signal',
      words: ['HELLO', 'OKEJ', 'HEY!'],
      ecg: 'ECG',
      cosmos: 'Cosmos',
      intervals: {
        octave: 'octave',
        fifth: 'fifth',
        fourth: 'fourth',
        third: 'third',
        sixth: 'sixth',
      },
    },
    rackProjects: 'Rack 01 · Projects',
    rackStudio: 'Rack 02 · Studio',
    studioContents: 'Notes · about · contact',
    allNotes: 'All notes',
    aboutText:
      'I build small tools and instruments: browser extensions in Svelte, a synthesizer in C++ and Flutter, and photo automation in Python. Each project does one thing, and it goes through tests before it reaches anyone.',
    aboutMore: 'More about me',
  },
  modules: { one: 'module', other: 'modules' },
  noteCount: { one: 'note', other: 'notes' },
  module: {
    open: 'Open project',
    platforms: 'Platforms',
    stack: 'Stack',
  },
  projects: {
    kicker: 'Rack 01',
    title: 'Projects',
    card: 'Each project is a module in the rack: it does one thing, runs on the platforms listed and has a page of its own.',
    description:
      'Browser extensions, a synthesizer and Lightroom automation that I build and keep improving. Each project has a description, its platforms and notes.',
    lede: 'Each project is a module in the rack: it does one thing, runs on the platforms listed and has a page of its own with a description, the technology it uses and notes on the solutions in its code.',
  },
  project: {
    platforms: 'Platforms',
    stack: 'Built with',
    links: 'Links',
    notes: 'Notes about this project',
    owner: 'Property of',
    all: 'All projects',
    linkKinds: {
      app: 'Open in the browser',
      site: 'Project website',
      play: 'Google Play',
    },
  },
  notes: {
    kicker: 'Rack 02 · Studio',
    title: 'Notes',
    card: 'Short pieces about the solutions inside the projects: what the code does, why and what the tests showed.',
    description:
      'Notes on how the okej.app projects work: what the code does, why it does it that way and what the tests showed.',
    lede: 'Short pieces about the solutions inside the projects: what the code does, why it does it that way and what the tests showed. Each note covers one problem, and new ones also go to the RSS feed.',
    empty: 'No notes yet.',
    number: 'No.',
    note: 'Note',
    date: 'Date',
    published: 'Published',
    updated: 'Updated',
    project: 'Project',
    all: 'All notes',
    feedTitle: 'okej.app · Notes',
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    text: 'Questions, bug reports and ideas for new features are welcome by e-mail. For a bug, please include the project, its version and your browser or system.',
    email: 'E-mail',
    github: 'GitHub',
    feed: 'RSS',
  },
  error: {
    notFoundTitle: 'No signal',
    notFoundText:
      'Nothing is playing at this address. The page may have moved, or it never existed.',
    otherTitle: 'Clipping',
    otherText: 'Something went wrong on the server. Try again in a moment.',
    scope: 'Oscilloscope with no signal',
    status: 'Error code',
    home: 'Home page',
  },
  gateway: {
    tagline:
      'Tools and instruments I build: browser extensions, a synthesizer and photo automation.',
    choose: 'Choose a language',
  },
};

export default en;
