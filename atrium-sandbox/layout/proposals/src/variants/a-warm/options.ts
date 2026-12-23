// The choices reviewers compare in round 2. Each one sits on <html data-…> and switches by CSS, so every
// page carries all forms of a choice and nothing is rebuilt. The first value of each is the default.
// ?<key>=<value> in a URL sets a choice and remembers it; with ?demo=… it shows without being remembered.
// lsw: brand guide 0.4 chapter 11. nav, hub, mods, surface: a reviewer's feedback of 9 December 2026 (F07, F11, F14 to F17).
/** rec: the value recommended on 17 December 2026, why: the reason in one sentence */
export interface Choice { key: string; label: string; rec: string; why: string; values: { id: string; label: string }[] }

export const CHOICES: Choice[] = [
  { key: 'lsw', label: 'Language switch', rec: 'list', why: 'It takes the same room for two languages or six, always in the same place.', values: [
    { id: 'list', label: 'A · One button, one list' },
    { id: 'pair', label: 'B · Two codes and a list' },
    { id: 'menu', label: 'C · In the More menu' },
    { id: 'foot', label: 'D · Footer and a suggestion' },
  ] },
  { key: 'nav', label: 'Menu entries', rec: 'drop', why: 'Only three drop-downs are left since About us and Resources moved out, and returning visitors save a click.', values: [
    { id: 'drop', label: 'With drop-downs' },
    { id: 'plain', label: 'Plain links to overview pages' },
  ] },
  { key: 'hub', label: 'Overview pages', rec: 'draft', why: 'It tells a first-time visitor where to go. iSAQB still has to check the text.', values: [
    { id: 'existing', label: 'Existing text, no repeats' },
    { id: 'draft', label: 'Guided, draft text' },
  ] },
  { key: 'mods', label: 'Modules on the home page', rec: 'list', why: 'It names every module and takes about 40% less height than the tiles.', values: [
    { id: 'all', label: 'All 22 as tiles' },
    { id: 'list', label: 'All 22 as a compact list' },
    { id: 'areas', label: 'Three areas, no module named' },
  ] },
  { key: 'surface', label: 'Surfaces', rec: 'warm', why: 'It suits the orange better than cool grey, and white cards stand out on it.', values: [
    { id: 'cool', label: 'White and cool grey' },
    { id: 'warm', label: 'Warm off-white' },
  ] },
];

/** The recommended set as a query: "lsw=list&nav=drop&…" */
export const REC_QUERY = CHOICES.map((c) => `${c.key}=${c.rec}`).join('&');

/** The pages this round is about. All other pages work too, with today's content in the new frame. */
export const TOUR = [
  { route: '/', label: 'Home' },
  { route: '/certifications/your-way/', label: 'Your way to the certificate' },
  { route: '/trainings/find-a-training/', label: 'Find a training' },
  { route: '/partners/', label: 'Partners' },
  { route: '/faq/', label: 'FAQ' },
  { route: '/blog/', label: 'Blog' },
  { route: '/news/', label: 'News' },
];

/** { lsw: ['list', …], … } for the inline script that sets the attributes before the first paint */
export const CHOICE_IDS = Object.fromEntries(CHOICES.map((c) => [c.key, c.values.map((v) => v.id)]));
