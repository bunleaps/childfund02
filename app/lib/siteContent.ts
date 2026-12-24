import data from '../data/client-content.json';

export const content = data;

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type StoryRecord = (typeof data.stories)[number] & { author?: string };

export const officeAddress =
  '#A3, Street 604, Sangkat Beoung Kok II, Khan Toul Kork, Phnom Penh';
