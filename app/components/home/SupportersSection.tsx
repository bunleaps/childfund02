'use client';

import Image from 'next/image';
import { useState } from 'react';

const stats = [
  { value: '11', label: 'organisations', tab: '11 organisations' },
  { value: '36M', label: 'children and their families', tab: '36 million children' },
  { value: '66', label: 'countries', tab: '66 countries' },
] as const;

export default function SupportersSection() {
  const [active, setActive] = useState(0);
  const stat = stats[active];
  const move = (direction: number) => {
    setActive((index) => (index + direction + stats.length) % stats.length);
  };

  return (
    <section className="supporters-section" aria-label="ChildFund Alliance statistics">
      <Image
        src="/content/supporters-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="supporters-photo"
      />
      <div className="supporters-overlay" />

      <div className="container supporters-inner">
        <div className="supporters-heading">
          <p>
            We are a member of ChildFund Alliance, a global network of 11
            organisations which assists 36 million children and their families in
            66 countries.
          </p>
        </div>

        <div className="supporter-stat" aria-live="polite" aria-atomic="true">
          <div className="supporter-stat-line">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        </div>

        <div className="supporter-controls">
          <div className="supporter-arrows">
            <button
              type="button"
              aria-label="Previous supporter statistic"
              onClick={() => move(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 5-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next supporter statistic"
              onClick={() => move(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="supporter-tabs" role="group" aria-label="Supporter statistics">
            {stats.map((item, index) => (
              <button
                key={item.tab}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
