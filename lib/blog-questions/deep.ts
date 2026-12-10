import type { DeepContent } from './deep-types';
import { deepConditions1 } from './deep-conditions-1';
import { deepConditions2 } from './deep-conditions-2';
import { deepFamily } from './deep-family';
import { deepGeneral } from './deep-general';
import { DEEP_VIDEO } from './clips';

export type { DeepContent } from './deep-types';

export const DEEP: Record<string, DeepContent> = {
  ...deepConditions1,
  ...deepConditions2,
  ...deepGeneral,
  ...DEEP_VIDEO,
  ...deepFamily,
};
