import type { ReactNode } from 'react';
import { content } from '../../lib/siteContent';
import ChildProtectionDomainsDiagram from '../programmes/ChildProtectionDomainsDiagram';
import ContactBand from '../site/ContactBand';
import Hero from '../site/Hero';
import Section from '../site/Section';

function ProgrammeCopy({
  title,
  paragraphs,
}: {
  title: ReactNode;
  paragraphs: string[];
}) {
  return (
    <div className="programme-copy">
      <h2>{title}</h2>
      <div className="programme-copy-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function ChildProtectionDomains() {
  return (
    <div id="child-protection-domains">
      <div className="domains-layout">
        <ChildProtectionDomainsDiagram />
        <p className="investment-intro">{content.protection[5]}</p>
        <div className="priority-grid">
          {content.protection.slice(6, 9).map((item, index) => {
            const [title, description] = item.split(' - ');
            return (
              <article key={index}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </div>
      <p className="delivery-principles">{content.protection[9]}</p>
    </div>
  );
}

export default function Programmes() {
  return (
    <>
      <Hero
        title={<>What We<span className="hero-title-second">Do</span></>}
        image={content.images.programmes}
        featured
      />

      <Section id="education-section">
        <ProgrammeCopy title="Education" paragraphs={content.education} />
      </Section>

      <Section id="child-protection" tone="green">
        <ProgrammeCopy
          title={<>Child<br />Protection</>}
          paragraphs={content.protection.slice(0, 5)}
        />
        <ChildProtectionDomains />
      </Section>

      <ContactBand />
    </>
  );
}
