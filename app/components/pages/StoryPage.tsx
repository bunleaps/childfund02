import Link from 'next/link';
import type { StoryRecord } from '../../lib/siteContent';
import ContactBand from '../site/ContactBand';
import Picture from '../site/Picture';
import Section from '../site/Section';

export default function Story({ story }: { story: StoryRecord }) {
  return (
    <>
      <section className="story-cover-hero">
        <Picture image={story.image} className="story-cover-image" priority />
      </section>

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
            <p key={index}>{paragraph}</p>
          ))}
          {story.gallery.slice(1).map((image, index) => (
            <Picture key={index} image={image} className="article-image" />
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
