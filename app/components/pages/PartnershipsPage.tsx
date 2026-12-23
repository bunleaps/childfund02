import { content } from '../../lib/siteContent';
import ContactBand from '../site/ContactBand';
import Hero from '../site/Hero';
import LogoGrid from '../site/LogoGrid';
import Section from '../site/Section';

export default function Partnerships() {
  const currentPartners = content.partners.filter((partner) => partner.group === 'current');
  const pastPartners = content.partners.filter((partner) => partner.group === 'past');

  return (
    <>
      <Hero
        title={
          <>
            Our<span className="hero-title-second"> Partnership</span>
          </>
        }
        wideTitle
      />

      <Section id="ngo-partners">
        <h2>Our NGO Partners</h2>
        <p className="partner-description">{content.partnerIntro}</p>
        <h3 className="partner-subheading">Current partners</h3>
        <LogoGrid items={currentPartners} />
        <h3 className="partner-subheading subheading">Past partnerships</h3>
        <LogoGrid items={pastPartners} />
      </Section>

      <Section id="government-partners" tone="lime">
        <h2>Our Government Partners</h2>
        <LogoGrid items={content.government} />
      </Section>

      <Section id="partner-donors" tone="white">
        <h2>Our Donors</h2>
        <LogoGrid items={content.donors} />
      </Section>

      <ContactBand />
    </>
  );
}
