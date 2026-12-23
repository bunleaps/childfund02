import Link from 'next/link';
import { content, type Photo } from '../../lib/siteContent';
import SupportersSection from '../home/SupportersSection';
import ValuesSelector from '../home/ValuesSelector';
import ContactBand from '../site/ContactBand';
import Hero from '../site/Hero';
import LogoGrid from '../site/LogoGrid';
import Picture from '../site/Picture';
import Section from '../site/Section';
import StoryCards from '../site/StoryCards';

const visionPlaceholder: Photo = {
  src: '/content/an-inclusive-school-for-every-child-1.webp',
  alt: 'A teacher greeting children at school',
  width: 1200,
  height: 1600,
};

function VisionSection() {
  return (
    <Section id="home-vision" tone="lime">
      <div className="split vision-layout">
        <div className="vision-copy">
          <h2>Our vision</h2>
          <p className="vision-lead">
            A world without poverty where all children and young people can say:
          </p>
          <ul className="vision-outcomes">
            <li>I am safe</li>
            <li>I am educated</li>
            <li>I contribute</li>
            <li>I have a future</li>
          </ul>
        </div>
        <Picture image={visionPlaceholder} className="section-photo vision-photo" />
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero
        title={
          <>
            <span>ChildFund</span>
            <span className="home-hero-cambodia">Cambodia</span>
          </>
        }
        image={content.images.home}
        featured
        home
      />

      <Section>
        <div className="reading intro">
          {content.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <VisionSection />

      <Section id="home-mission" tone="green">
        <div className="split mission-layout">
          <Picture image={content.images.mission} className="section-photo" />
          <div className="mission-copy">
            <h2>Our mission</h2>
            <p>
              We partner to create community and systems change which enables
              vulnerable children and young people, in all their diversity, to
              assert and realise their rights.
            </p>
          </div>
        </div>
      </Section>

      <Section id="home-values">
        <ValuesSelector values={content.values} image={content.images.values} />
      </Section>

      <Section tone="green">
        <div className="section-heading">
          <h2>Stories of Change</h2>
          <Link className="pill" href="/stories">
            All stories →
          </Link>
        </div>
        <StoryCards limit={3} />
      </Section>

      <SupportersSection />

      <Section id="home-donors" tone="white">
        <h2>Our donors</h2>
        <LogoGrid items={content.donors} />
      </Section>

      <ContactBand />
    </>
  );
}
