import type { DeepContent } from './deep-types';
import { deepConditions1 } from './deep-conditions-1';
import { deepConditions2 } from './deep-conditions-2';

export type { DeepContent } from './deep-types';

export const DEEP: Record<string, DeepContent> = {
  ...deepConditions1,
  ...deepConditions2,
};
