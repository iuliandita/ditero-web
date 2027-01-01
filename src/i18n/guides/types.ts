import type { GuidePath, LinkKey } from '../shared';

export type GuideImage = 'shopping' | 'sharing' | 'recurrence' | 'dashboard';
export interface GuideSection { id: string; h: string; p: string[]; items?: string[]; image?: GuideImage; link?: { to: LinkKey | GuidePath; label: string } }
export interface Guide { nav: string; title: string; description: string; h1: string; lead: string; sections: GuideSection[] }
export interface Question { id: string; q: string; a: string }
export interface FaqGuide extends Omit<Guide, 'sections'> { groups: { id: string; h: string; items: Question[] }[] }

export interface GuidesCopy {
  ui: { guides: string; project: string; more: string };
  homeTitle: string;
  home: {
    who: { title: string; intro: string; items: { to: GuidePath; title: string; text: string; examples: string[]; link: string }[] };
    why: { title: string; items: { title: string; text: string }[] };
    switch: { title: string; text: string; link: string };
    faq: { title: string; link: string };
    allFeatures: string;
  };
  pages: Record<Exclude<GuidePath, 'faq'>, Guide>;
  faq: FaqGuide;
}
