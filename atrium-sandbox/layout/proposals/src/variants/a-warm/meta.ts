// Proposal A exists in two versions that share this folder. They differ in their signature only:
// the wave of the 2025 sample pages, or the chevron of the iSAQB logo. Both follow brand guide draft 0.4.
import type { VariantMeta } from '../../lib/variant';

export type Signature = 'wave' | 'chevron';

export const wave: VariantMeta = {
  id: 'a-warm-wave',
  letter: 'A',
  name: 'Warm, wave',
  idea: 'The 2025 sample pages after brand guide draft 0.4: orange gradient hero, pill buttons, teal card bands, round provider tiles and a navy footer. One wave closes the hero and every title band, and one opens the footer.',
  fonts: ['Montserrat'],
  swatches: ['#F36321', '#FD9800', '#FDB619', '#0E3C4C', '#1D313E', '#F0F4F8'],
  guide: 'atrium-sandbox/layout/brand-guide-v4/dist/isaqb-brand-guide-0.4-A-warm-wave.html',
};

export const chevron: VariantMeta = {
  id: 'a-warm-chevron',
  letter: 'A2',
  name: 'Warm, chevron',
  idea: 'The same pages as A with the chevron of the logo in place of the wave: every band ends in a cut at 24° with one bar, the certification levels are a path of steps, and a small chevron marks every link that leads on.',
  fonts: ['Montserrat'],
  swatches: ['#F36321', '#FD9800', '#FDB619', '#0E3C4C', '#1D313E', '#F0F4F8'],
  guide: 'atrium-sandbox/layout/brand-guide-v4/dist/isaqb-brand-guide-0.4-A-warm-chevron.html',
};

/** The version a page belongs to: its id is a segment of the page's URL, also below a base path.
 *  The one 404 page serves all addresses and belongs to the chevron version, chosen on 21 December 2026. */
export const versionOf = (url: URL): VariantMeta =>
  url.pathname.split('/').some((s) => s === chevron.id || s === '404' || s === '404.html') ? chevron : wave;
export const signatureOf = (meta: VariantMeta): Signature => (meta === chevron ? 'chevron' : 'wave');
