import Hero from '../site/Hero';
import Section from '../site/Section';
import StoryCards from '../site/StoryCards';

export default function Stories() {
  return (
    <>
      <Hero
        title={
          <>
            Stories<span className="hero-title-second"> of Change</span>
          </>
        }
        wideTitle
      />
      <Section id="stories-list">
        <StoryCards />
      </Section>
    </>
  );
}
