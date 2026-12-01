import { en } from './en';
import { ru } from './ru';
import { kk } from './kk';

export type Dictionary = typeof en;

export type LanguageCode = 'kk' | 'ru' | 'en';

export const dictionaries: Record<LanguageCode, Dictionary> = {
  kk,
  ru,
  en,
};

export const languages: { code: LanguageCode; shortLabel: string; name: string }[] = [
  { code: 'kk', shortLabel: 'KZ', name: 'Қазақша' },
  { code: 'ru', shortLabel: 'RU', name: 'Русский' },
  { code: 'en', shortLabel: 'EN', name: 'English' },
];
