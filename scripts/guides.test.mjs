import { expect, test } from 'bun:test';
import { guides } from '../src/i18n/guides/index.ts';

// Everything except translated text must match English: ids, link targets, images and array lengths.
const shape = (value, key = '') => {
  if (Array.isArray(value)) return value.map(item => shape(item));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, shape(item, name)]));
  return ['id', 'to', 'image'].includes(key) ? value : typeof value;
};
const strings = value => typeof value === 'string' ? [value] : Object.values(value).flatMap(strings);

test.each(Object.keys(guides).filter(locale => locale !== 'en'))('%s guides match the English structure', locale => {
  expect(shape(guides[locale])).toEqual(shape(guides.en));
  expect(strings(guides[locale]).filter(text => !text.trim())).toEqual([]);
});

test.each(Object.keys(guides))('%s page titles and descriptions are unique', locale => {
  const pages = [...Object.values(guides[locale].pages), guides[locale].faq];
  for (const field of ['title', 'description']) expect(new Set(pages.map(page => page[field])).size).toBe(pages.length);
});
