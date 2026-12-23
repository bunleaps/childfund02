import type { ReactNode } from 'react';
import type { Photo } from '../../lib/siteContent';
import Picture from './Picture';

type HeroProps = {
  title: ReactNode;
  eyebrow?: string;
  image?: Photo;
  featured?: boolean;
  home?: boolean;
  wideTitle?: boolean;
};

export default function Hero({
  title,
  eyebrow,
  image,
  featured = false,
  home = false,
  wideTitle = false,
}: HeroProps) {
  const classes = [
    'hero',
    featured && 'featured-hero',
    home && 'home-hero',
    wideTitle && 'wide-title-hero',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={classes}>
      <div className="container hero-inner">
        <div className="hero-copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
        </div>

        {image &&
          (home || featured ? (
            <div className="hero-bridge">
              <Picture image={image} className="hero-photo" priority />
            </div>
          ) : (
            <Picture image={image} className="hero-photo" priority />
          ))}
      </div>
    </section>
  );
}
