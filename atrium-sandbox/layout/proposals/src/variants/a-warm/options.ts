// The choices reviewers compare in round 2. Each one sits on <html data-…> and switches by CSS, so every
// page carries all forms of a choice and nothing is rebuilt. The first value of each is the default.
// ?<key>=<value> in a URL sets a choice and remembers it; with ?demo=… it shows without being remembered.
// lsw: brand guide 0.4 chapter 11. nav, hub, mods, surface: a reviewer's feedback of 9 December 2026 (F07, F11, F14 to F17).
export interface Choice { key: string; label: string; values: { id: string; label: string }[] }

export const CHOICES: Choice[] = [
  { key: 'lsw', label: 'Language switch', values: [
    { id: 'list', label: 'A · One button, one list' },
    { id: 'pair', label: 'B · Two codes and a list' },
    { id: 'menu', label: 'C · In the More menu' },
    { id: 'foot', label: 'D · Footer and a suggestion' },
  ] },
  { key: 'nav', label: 'Menu entries', values: [
    { id: 'drop', label: 'With drop-downs' },
    { id: 'plain', label: 'Plain links to overview pages' },
  ] },
  { key: 'hub', label: 'Overview pages', values: [
    { id: 'existing', label: 'Existing text, no repeats' },
    { id: 'draft', label: 'Guided, draft text' },
  ] },
  { key: 'mods', label: 'Modules on the home page', values: [
    { id: 'all', label: 'All 22 as tiles' },
    { id: 'list', label: 'All 22 as a compact list' },
    { id: 'areas', label: 'Three areas, no module named' },
  ] },
  { key: 'surface', label: 'Surfaces', values: [
    { id: 'cool', label: 'White and cool grey' },
    { id: 'warm', label: 'Warm off-white' },
  ] },
];

/** { lsw: ['list', …], … } for the inline script that sets the attributes before the first paint */
export const CHOICE_IDS = Object.fromEntries(CHOICES.map((c) => [c.key, c.values.map((v) => v.id)]));
