import { Fragment } from 'react';
import Link from 'next/link';
import { placementsForStory } from '../../data/storyImagePlacements';
import type { StoryRecord } from '../../lib/siteContent';
import ContactBand from '../site/ContactBand';
import Picture from '../site/Picture';
import Section from '../site/Section';

export default function Story({ story }: { story: StoryRecord }) {
  const imagePlacements = placementsForStory(
    story.slug,
    story.body.length,
    story.gallery.length,
  );

  return (
    <>
      <figure className="story-cover">
        <div className="story-cover-hero">
          <Picture image={story.image} className="story-cover-image" priority />
        </div>
        {story.image.caption && (
          <figcaption className="story-cover-caption">{story.image.caption}</figcaption>
        )}
      </figure>

      <Section>
        <article className="article story-article">
          <header className="story-article-header">
            <h1>{story.title}</h1>
            <p className="story-byline">By {story.author || 'ChildFund Cambodia'}</p>
            <p className="meta">
              {story.sector} · {story.province} · FY{story.fiscalYear}
            </p>
          </header>
          <p className="lead">{story.excerpt}</p>
          {story.body.map((paragraph, index) => (
            <Fragment key={index}>
              <p>{paragraph}</p>
              {imagePlacements
                .filter(({ afterParagraph }) => afterParagraph === index)
                .map(({ galleryIndex }) => {
                  const image = story.gallery[galleryIndex];
                  if (!image) return null;

                  return (
                    <figure
                      key={galleryIndex}
                      className={`story-inline-photo${image.height > image.width ? ' story-inline-photo-portrait' : ''}`}
                    >
                      <Picture image={image} className="article-image" />
                      {image.caption && (
                        <figcaption className="story-photo-caption">{image.caption}</figcaption>
                      )}
                    </figure>
                  );
                })}
            </Fragment>
          ))}
          <Link className="pill" href="/stories">
            ← All stories
          </Link>
        </article>
      </Section>

      <ContactBand />
    </>
  );
}
