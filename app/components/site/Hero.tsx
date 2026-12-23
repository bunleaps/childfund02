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
          (home ? (
            <div className="home-bridge">
              <svg aria-hidden="true" width="0" height="0" focusable="false">
                <defs>
                  <clipPath id="home-bridge-shape" clipPathUnits="objectBoundingBox">
                    <path d="M .5 0 C .743 0 .94 .134 .94 .3 L .94 .965 Q .94 1 1 1 L 0 1 Q .06 1 .06 .965 L .06 .3 C .06 .134 .257 0 .5 0 Z" />
                  </clipPath>
                </defs>
              </svg>
              <Picture image={image} className="hero-photo" priority />
            </div>
          ) : (
            <Picture image={image} className="hero-photo" priority />
          ))}
      </div>
    </section>
  );
}
