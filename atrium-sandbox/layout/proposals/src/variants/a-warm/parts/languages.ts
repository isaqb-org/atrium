// Languages for the language-switch options of brand guide draft 0.4, chapter 11. German and English
// at launch, Spanish and French next, Italian, Dutch and Chinese as candidates (atrium GOAL-005).
// The prototype holds English pages only: German leads to the live site, the others are planned.
export interface Lang {
  code: string;
  /** endonym: the language named in itself */
  name: string;
  /** code shown in a button */
  short: string;
  href: string;
  /** false: not built yet. The live site lists a language only once it is live. */
  live: boolean;
  /** in that language: "home page", for an entry that cannot lead to the same page */
  home: string;
  /** the suggestion band of option D, in that language */
  hint: { text: string; go: string; close: string };
}

export const CURRENT = 'en';

export const LANGS: Lang[] = [
  { code: 'de', name: 'Deutsch', short: 'DE', href: 'https://www.isaqb.org/de/?noredirect=true', live: true, home: 'Startseite',
    hint: { text: 'Diese Seite gibt es auch auf Deutsch.', go: 'Auf Deutsch lesen', close: 'Schließen' } },
  { code: 'en', name: 'English', short: 'EN', href: '', live: true, home: 'home page',
    hint: { text: 'This page is also available in English.', go: 'Read in English', close: 'Close' } },
  { code: 'es', name: 'Español', short: 'ES', href: '#lang-es', live: false, home: 'página de inicio',
    hint: { text: 'Esta página también está disponible en español.', go: 'Leer en español', close: 'Cerrar' } },
  { code: 'fr', name: 'Français', short: 'FR', href: '#lang-fr', live: false, home: 'page d’accueil',
    hint: { text: 'Cette page existe aussi en français.', go: 'Lire en français', close: 'Fermer' } },
  { code: 'it', name: 'Italiano', short: 'IT', href: '#lang-it', live: false, home: 'pagina iniziale',
    hint: { text: 'Questa pagina è disponibile anche in italiano.', go: 'Leggi in italiano', close: 'Chiudi' } },
  { code: 'nl', name: 'Nederlands', short: 'NL', href: '#lang-nl', live: false, home: 'startpagina',
    hint: { text: 'Deze pagina is ook beschikbaar in het Nederlands.', go: 'Lees in het Nederlands', close: 'Sluiten' } },
  { code: 'zh-Hans', name: '中文', short: '中文', href: '#lang-zh', live: false, home: '首页',
    hint: { text: '本页面也有中文版。', go: '阅读中文版', close: '关闭' } },
];

/** The four options of chapter 11, in the order of the guide. "list" is the recommendation. */
export const LSW_OPTIONS = [
  { id: 'list', letter: 'A', name: 'One button, one list' },
  { id: 'pair', letter: 'B', name: 'Two codes and a list' },
  { id: 'menu', letter: 'C', name: 'In the More menu' },
  { id: 'foot', letter: 'D', name: 'Footer and a suggestion' },
] as const;
