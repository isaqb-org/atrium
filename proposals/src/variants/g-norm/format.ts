// Small formatting helpers shared by the pages of this proposal.
import { getAdvancedModules, type Training } from '../../lib/site';

const MODULES = new Map(getAdvancedModules().map((m) => [m.code, m]));

export const moduleName = (code: string) => MODULES.get(code)?.name ?? code;
export const moduleInfo = (code: string) => MODULES.get(code);

/** "Foundation Level" or "Domain-Driven Design" */
export const courseName = (t: Training) => (t.level === 'Foundation' ? 'Foundation Level' : moduleName(t.module ?? ''));
/** "CPSA-F" or the module code */
export const courseCode = (t: Training) => (t.level === 'Foundation' ? 'CPSA-F' : (t.module ?? 'CPSA-A'));

/** "Online" or "Stuttgart, Germany" */
export const placeOf = (t: Training) => (t.format === 'online' ? 'Online' : t.location || 'Classroom');

const DAY = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' });
const FULL = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** "09 Dec" */
export const shortDate = (iso: string) => DAY.format(new Date(`${iso}T00:00:00Z`));
/** "9 December 2026" */
export const longDate = (iso: string) => FULL.format(new Date(`${iso}T00:00:00Z`));

/** Provider accreditations ("Foundation", "ADOC" …) as display entries. */
export function accreditations(list: string[] = []) {
  return list.map((a) =>
    /^foundation/i.test(a)
      ? { code: 'CPSA-F', name: 'Foundation Level', route: '/certifications/cpsa-certifications/cpsa-foundation-level/' }
      : { code: a, name: moduleName(a), route: moduleInfo(a)?.route },
  );
}

/** First sentence(s) of a text, at most n characters, cut at a word. */
export function excerpt(text = '', n = 180) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n);
  const dot = cut.lastIndexOf('. ');
  return dot > n * 0.5 ? cut.slice(0, dot + 1) : `${cut.slice(0, cut.lastIndexOf(' '))} …`;
}
