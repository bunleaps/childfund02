type StoryImagePlacement = {
  // Index 0 is the cover photo. These placements use the remaining gallery images.
  galleryIndex: number;
  afterParagraph: number;
};

// Keep photo placement beside the story data so it can be edited without
// changing the article layout. Paragraph indexes start at 0.
export const storyImagePlacements: Record<string, StoryImagePlacement[]> = {
  'learning-to-stay-safe-online': [
    { galleryIndex: 1, afterParagraph: 3 },
    { galleryIndex: 2, afterParagraph: 6 },
  ],
  'when-a-teacher-leads': [
    { galleryIndex: 1, afterParagraph: 2 },
    { galleryIndex: 2, afterParagraph: 4 },
    { galleryIndex: 3, afterParagraph: 6 },
    { galleryIndex: 4, afterParagraph: 8 },
  ],
  'a-journey-to-a-safer-community': [
    { galleryIndex: 2, afterParagraph: 4 },
    { galleryIndex: 1, afterParagraph: 11 },
    { galleryIndex: 3, afterParagraph: 14 },
  ],
  'from-farmer-to-child-protection-champion': [
    { galleryIndex: 1, afterParagraph: 2 },
    { galleryIndex: 2, afterParagraph: 4 },
  ],
  'children-enjoy-their-childhood': [
    { galleryIndex: 2, afterParagraph: 1 },
    { galleryIndex: 1, afterParagraph: 7 },
  ],
  'a-core-father-inspires-change': [
    { galleryIndex: 1, afterParagraph: 4 },
    { galleryIndex: 2, afterParagraph: 6 },
    { galleryIndex: 3, afterParagraph: 9 },
  ],
  'an-inclusive-school-for-every-child': [
    { galleryIndex: 1, afterParagraph: 8 },
  ],
  'capacity-building-child-protection': [
    { galleryIndex: 1, afterParagraph: 4 },
  ],
};

export function placementsForStory(
  slug: string,
  paragraphCount: number,
  galleryCount: number,
): StoryImagePlacement[] {
  const curated = storyImagePlacements[slug];
  if (curated) return curated;

  // New stories get a readable default until an editor chooses exact positions.
  return Array.from({ length: Math.max(0, galleryCount - 1) }, (_, index) => ({
    galleryIndex: index + 1,
    afterParagraph: Math.min(
      paragraphCount - 1,
      Math.floor(((index + 1) * paragraphCount) / galleryCount),
    ),
  }));
}
