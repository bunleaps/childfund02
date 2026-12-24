import ContactBand from '../site/ContactBand';
import Hero from '../site/Hero';
import Section from '../site/Section';
import ImpactMap from './ImpactMap';

export default function Impact() {
  return (
    <>
      <Hero
        title={
          <>
            Where We Have<span className="hero-title-second"> Made Impact</span>
          </>
        }
        wideTitle
      />
      <Section>
        <ImpactMap />
      </Section>
      <ContactBand />
    </>
  );
}
