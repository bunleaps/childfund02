import type { ReactNode } from 'react';

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: 'cream' | 'green' | 'lime' | 'white';
};

export default function Section({
  children,
  id,
  tone = 'cream',
}: SectionProps) {
  return (
    <section id={id} className={`section tone-${tone}`}>
      <div className="container">{children}</div>
    </section>
  );
}
