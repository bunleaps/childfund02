import { officeAddress } from '../../lib/siteContent';
import styles from './ContactPage.module.css';

type ContactDetail = {
  icon: 'phone' | 'email' | 'location' | 'hours';
  label: string;
  value: string;
  href?: string;
};

const mapQuery = encodeURIComponent(`${officeAddress}, Cambodia`);

const details: ContactDetail[] = [
  { icon: 'phone', label: 'Call Us', value: '+855 (0) 23 997 113', href: 'tel:+85523997113' },
  {
    icon: 'email',
    label: 'Email',
    value: 'info@childfund.org.kh',
    href: 'mailto:info@childfund.org.kh',
  },
  {
    icon: 'location',
    label: 'Location',
    value: officeAddress,
    href: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  },
  {
    icon: 'hours',
    label: 'Working Hours',
    value: 'Monday - Friday 7:30AM - 12:00AM, 1:30PM - 17:00PM',
  },
];

const faqs = [
  {
    question: 'Who is ChildFund Cambodia?',
    answer:
      "ChildFund Cambodia is the representative office of ChildFund Australia. ChildFund began working in Cambodia in 2007, and works in partnership with children, their communities and local institutions to create lasting change, respond to humanitarian emergencies and promote children's rights.",
  },
  {
    question: 'Who is ChildFund Australia?',
    answer:
      'ChildFund Australia is an independent international development organisation and a member of the ChildFund Alliance.',
  },
  {
    question: 'Who is ChildFund Alliance?',
    answer:
      'ChildFund Alliance is a global network of child-focused development organisations working to help children and young people realise their rights.',
  },
  {
    question: 'How ChildFund work?',
    answer:
      'ChildFund works with local partners, communities and government institutions to strengthen systems that help children stay safe, educated and supported.',
  },
];

function DetailIcon({ name }: { name: ContactDetail['icon'] }) {
  const paths = {
    phone: <path d="M6.6 2.5 10 6 8.2 8.7a16.5 16.5 0 0 0 7.1 7.1L18 14l3.5 3.4-1.8 3.1a2 2 0 0 1-2.1 1A19.8 19.8 0 0 1 2.5 6.4a2 2 0 0 1 1-2.1z" />,
    email: <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2 9 6 9-6z" />,
    location: <path d="M12 2a8 8 0 0 0-8 8c0 5.3 8 12 8 12s8-6.7 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />,
    hours: (
      <>
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 6v6l4 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.detailIcon} fill="currentColor">
      {paths[name]}
    </svg>
  );
}

function ContactDetails() {
  return (
    <div className={styles.detailsCard}>
      <div className={styles.detailsGrid}>
        {details.map((detail) => {
          const body = (
            <>
              <DetailIcon name={detail.icon} />
              <span>
                <strong>{detail.label}</strong>
                <span>{detail.value}</span>
              </span>
            </>
          );

          return detail.href ? (
            <a
              key={detail.label}
              href={detail.href}
              target={detail.icon === 'location' ? '_blank' : undefined}
              rel={detail.icon === 'location' ? 'noreferrer' : undefined}
            >
              {body}
            </a>
          ) : (
            <div key={detail.label}>{body}</div>
          );
        })}
      </div>

      <div className={styles.socials}>
        <strong>Follow Us:</strong>
        <a
          href="https://www.youtube.com/@ChildFundAustralia"
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
        >
          ▶
        </a>
        <a
          href="https://www.facebook.com/childfundaustralia"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
        >
          f
        </a>
        <a
          href="https://www.linkedin.com/company/childfund-cambodia/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          in
        </a>
      </div>
    </div>
  );
}

function ContactForm() {
  return (
    <form className={styles.form} aria-label="Contact form">
      <div className={styles.fieldGrid}>
        <label>
          First Name
          <input name="first-name" type="text" autoComplete="given-name" />
        </label>
        <label>
          Last Name
          <input name="last-name" type="text" autoComplete="family-name" />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Phone Number
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>

      <label>
        Subject
        <select name="subject" defaultValue="General enquiry">
          <option>General enquiry</option>
          <option>Partnership enquiry</option>
          <option>Opportunities</option>
          <option>Others</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={5} />
      </label>
      <button type="button">Submit</button>
    </form>
  );
}

function FeedbackSection() {
  return (
    <section className={styles.feedbackSection} aria-labelledby="feedback-title">
      <div className={styles.feedbackInner}>
        <h2 id="feedback-title">Feedback mechanism</h2>
        <div className={styles.feedbackGrid}>
          <article>
            <h3>Whistleblowing</h3>
            <a
              href="https://childfund.whispli.com/anonymous_reporting_mechanism?locale=en"
              target="_blank"
              rel="noreferrer"
            >
              Report through Whispli →
            </a>
          </article>
          <article>
            <h3>Feedback/Complaint</h3>
            <a href="mailto:feedback@childfund.org.kh">feedback@childfund.org.kh</a>
          </article>
          <article>
            <h3>Child Safeguarding and PSEAH</h3>
            <a href="tel:+85590660007">090 660 007</a>
            <a href="mailto:cs-pseah@childfund.org.kh">cs-pseah@childfund.org.kh</a>
          </article>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className={styles.faqSection}>
      <div className={styles.faqLayout}>
        <div className={styles.faqList}>
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <div className={styles.faqCopy}>
          <h2>
            Frequently<br />asked questions
          </h2>
          <p>
            If you need help, we have a list of frequently asked questions and
            answers. We are still happy to answer queries beyond these.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.heroShape} aria-hidden="true" />
        <div className={styles.heroInner}>
          <h1 id="contact-title">
            <span>Contact</span>
            <span>Us</span>
          </h1>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className={styles.formLayout}>
          <div className={styles.contactInfo}>
            <h2>Get in touch</h2>
            <p>Send us a message and we&apos;ll get back to you shortly.</p>
            <ContactDetails />
          </div>
          <ContactForm />
        </div>
      </section>

      <FeedbackSection />
      <FaqSection />
    </>
  );
}
