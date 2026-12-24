'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Photo } from '../../lib/siteContent';

type Value = { title: string; items: string[]; image?: Photo };

export default function ValuesSelector({
  values,
  image,
}: {
  values: Value[];
  image: Photo;
}) {
  const [active, setActive] = useState(0);
  if (values.length === 0) return null;

  const move = (direction: number) => {
    setActive((index) => (index + direction + values.length) % values.length);
  };

  return (
    <div className="values-section">
      <div className="values-heading">
        <h2>Our Values</h2>
        <p>
          Our values guide everything we do. We foster a culture of safety,
          respect, and belonging, where every employee is protected and celebrated.
        </p>
      </div>

      <div className="values-carousel" role="group" aria-label="Our values">
        {values.map((value, index) => {
          const isActive = active === index;
          const slideImage = value.image ?? image;
          const midpoint = Math.ceil(value.items.length / 2);
          const columns = [value.items.slice(0, midpoint), value.items.slice(midpoint)];

          return (
            <article
              key={value.title}
              className={`value-slide value-slide-${index % 3}${isActive ? ' is-active' : ''}`}
            >
              {isActive && (
                <>
                  <Image
                    src={slideImage.src}
                    alt={slideImage.alt}
                    width={slideImage.width}
                    height={slideImage.height}
                    className="value-feature-image"
                  />
                  <div className="value-feature-shade" />
                </>
              )}

              <button
                type="button"
                className="value-tab"
                aria-label={`Show ${value.title}`}
                aria-pressed={isActive}
                onClick={() => setActive(index)}
              >
                <span className="value-tab-number">{index + 1}</span>
                <span className="value-tab-title">{value.title}</span>
              </button>

              {isActive && (
                <>
                  <div className="value-arrows">
                    <button type="button" aria-label="Previous value" onClick={() => move(-1)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m15 5-7 7 7 7" />
                      </svg>
                    </button>
                    <button type="button" aria-label="Next value" onClick={() => move(1)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m9 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  <div className="value-feature-copy" aria-live="polite" aria-atomic="true">
                    <h3>{value.title}</h3>
                    <div className="value-feature-columns">
                      {columns.map((column, columnIndex) => (
                        <ul key={columnIndex}>
                          {column.map((item, itemIndex) => (
                            <li key={itemIndex}>{item}</li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
