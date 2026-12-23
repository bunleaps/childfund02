import { content } from '../../lib/siteContent';
import ContactBand from '../site/ContactBand';
import Hero from '../site/Hero';
import Picture from '../site/Picture';
import Section from '../site/Section';

export default function Theory() {
  return (
    <>
      <Hero
        title={
          <>
            Our Theory<span className="hero-title-second"> of Change</span>
          </>
        }
      />

      <Section>
        <div className="theory-intro">
          <h2>Our Theory of Change</h2>
          <p>{content.theory}</p>
          <p>{content.strategy[0]}</p>
        </div>
        <div className="priority-grid theory-priorities">
          {content.strategy.slice(1).map((strategy, index) => (
            <article key={strategy}>
              <span>0{index + 1}</span>
              <h3>{strategy}</h3>
            </article>
          ))}
        </div>
      </Section>

      <Section id="leadership-team" tone="white">
        <h2>Our leadership team</h2>
        <div className="team-grid">
          {content.team.map((member) => (
            <article key={member.name}>
              <Picture image={member.photo} className="team-photo" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
