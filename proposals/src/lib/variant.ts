/** What the dashboard and the switcher know about a proposal. Each proposal defines one in its meta.ts. */
export interface VariantMeta {
  /** URL prefix and folder name, e.g. "d-timetable" */
  id: string;
  /** Letter of the brand-guide direction, e.g. "D" */
  letter: string;
  /** Name of the direction, e.g. "Timetable" */
  name: string;
  /** One or two sentences: the idea of the direction, from the brand guide draft 0.2 */
  idea: string;
  /** Typefaces used (all free, SIL OFL), for the dashboard */
  fonts: string[];
  /** Three to five key colours, for the dashboard swatches */
  swatches: string[];
  /** Brand guide this proposal follows, relative to the atrium repo root */
  guide: string;
}

/** Props every page component of a proposal receives. */
export interface PageProps {
  /** Route without the proposal prefix, e.g. "/trainings/find-a-training/" */
  path: string;
}
