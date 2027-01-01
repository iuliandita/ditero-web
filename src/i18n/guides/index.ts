import type { Locale } from '../shared';
import type { GuidesCopy } from './types';
import { en } from './en';
import { de } from './de';
import { es } from './es';
import { fr } from './fr';
import { ro } from './ro';
import { ar } from './ar';

export type { Guide, GuideImage, GuideSection, GuidesCopy } from './types';
export const guides: Record<Locale, GuidesCopy> = { en, de, es, fr, ro, ar };
