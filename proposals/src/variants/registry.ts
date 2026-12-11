// The proposals, in brand-guide order. Only metadata: importing this never pulls in a proposal's CSS.
import { meta as a } from './a-warm/meta';
import { meta as b } from './b-clear/meta';
import { meta as c } from './c-bridge/meta';
import { meta as d } from './d-timetable/meta';
import { meta as e } from './e-layers/meta';
import { meta as f } from './f-planes/meta';
import { meta as g } from './g-norm/meta';
import type { VariantMeta } from '../lib/variant';

export const variants: VariantMeta[] = [a, b, c, d, e, f, g];
