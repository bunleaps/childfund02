import ContactBand from '../site/ContactBand';
import Hero from '../site/Hero';
import Section from '../site/Section';

const provinces = [
  'Battambang',
  'Kratie',
  'Prey Veng',
  'Pursat',
  'Kampong Thom',
  'Kampong Cham',
  'Kampong Chhnang',
  'Kandal',
  'Takeo',
  'Sihanoukville',
  'Ratanakiri',
  'Siem Reap',
  'Stung Treng',
];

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
        <p className="eyebrow">Across Cambodia</p>
        <h2>Where We Have Made Impact</h2>
        <div className="province-grid">
          {provinces.map((province) => (
            <span key={province}>{province}</span>
          ))}
        </div>
      </Section>
      <ContactBand />
    </>
  );
}
