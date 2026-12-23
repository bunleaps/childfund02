import Link from 'next/link';
import { content } from '../../lib/siteContent';
import Picture from './Picture';

export default function StoryCards({ limit }: { limit?: number }) {
  const stories = content.stories.slice(0, limit || content.stories.length);

  return (
    <div className="card-grid">
      {stories.map((story) => (
        <article className="story-card" key={story.slug}>
          <Link href={`/stories/${story.slug}`}>
            <Picture image={story.image} className="card-photo" />
            <div className="card-body">
              <p className="meta">
                {story.sector} · FY{story.fiscalYear}
              </p>
              <h3>{story.title}</h3>
              <p>{story.excerpt}</p>
              <span className="read-link">Read story →</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
