import { content } from '../../lib/siteContent';
import Hero from '../site/Hero';
import Picture from '../site/Picture';
import Section from '../site/Section';

export default function Publications() {
  return (
    <>
      <Hero title="Publications" wideTitle />
      <Section>
        <h2>Our publications</h2>
        <div className="report-grid">
          {content.reports.map((report) => (
            <a
              href={report.file}
              target="_blank"
              rel="noreferrer"
              className="report-card"
              key={report.period}
            >
              <Picture image={report.cover} />
              <h3>
                {report.title} {report.period}
              </h3>
              <span>Open PDF →</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
