// The proposals of round 2: design A in its two versions, wave and chevron, from one folder.
// Only metadata: importing this never pulls in a proposal's CSS.
import { wave as a, chevron as a2 } from './a-warm/meta';
import type { VariantMeta } from '../lib/variant';

export const variants: VariantMeta[] = [a, a2];
