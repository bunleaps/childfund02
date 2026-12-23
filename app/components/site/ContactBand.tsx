import Image from 'next/image';

export default function ContactBand() {
  return (
    <section className="contact-band-section" aria-label="Feedback contact">
      <div className="band">
        <div className="band-content">
          <p>
            ChildFund has zero tolerance to all forms of violence, abuse, and
            exploitation including fraud, corruption, and any misconduct by staff
            and partners. If you have feedback about our programme activities or
            partners, please contact us on:
          </p>
          <div className="band-contacts">
            <a href="tel:+85590660007">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M6.6 2.5 10 6l-1.8 2.7a16.5 16.5 0 0 0 7.1 7.1L18 14l3.5 3.4-1.8 3.1a2 2 0 0 1-2.1 1A19.8 19.8 0 0 1 2.5 6.4a2 2 0 0 1 1-2.1z" />
              </svg>
              <span>090 660 007</span>
            </a>
            <a href="mailto:feedback@childfund.org.kh">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2 9 6 9-6z" />
              </svg>
              <span>feedback@childfund.org.kh</span>
            </a>
          </div>
        </div>
        <Image
          src="/content/graphic-2.png"
          alt=""
          width={9375}
          height={1250}
          className="band-skyline"
        />
      </div>
    </section>
  );
}
