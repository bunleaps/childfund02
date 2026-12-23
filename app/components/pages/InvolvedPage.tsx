import Link from 'next/link';
import Hero from '../site/Hero';
import Section from '../site/Section';

export default function Involved() {
  return (
    <>
      <Hero
        title={
          <>
            Get<span className="hero-title-second"> Involved</span>
          </>
        }
      />

      <Section>
        <h2>Careers</h2>
        <p>There are no current vacancies. Please check back for future opportunities.</p>
      </Section>

      <Section tone="lime">
        <h2>Volunteer and Intern</h2>
        <p>
          There are no current volunteer or internship opportunities. For enquiries,
          please <Link href="/contact-us">contact us</Link>.
        </p>
      </Section>
    </>
  );
}
