import Image from 'next/image';
import Link from 'next/link';
import { content } from '../lib/siteContent';

const columns = [
  {
    title: 'About Us',
    links: [
      { label: 'Where We Have Made Impact', href: '/about-us/where-we-work' },
      { label: 'Our Theory of Change', href: '/about-us/theory-and-team' },
      { label: 'Our Partnership', href: '/about-us/our-partners-collaborators' },
      { label: 'What We Do', href: '/what-we-do' },
    ],
  },
  {
    title: 'Making Impact',
    links: [
      { label: 'Publications', href: '/media-press-release/publications' },
      { label: 'Impact Videos', href: '/impact-videos' },
      { label: 'Stories of Change', href: '/stories' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Opportunities', href: '/opportunity' },
      { label: 'Contact Us', href: '/contact-us' },
    ],
  },
];

export default function Footer({ address }: { address: string }) {
  const logo = content.images.logo;

  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link href="/" aria-label="ChildFund Cambodia home" className="footer-logo-link">
          <Image
            src={logo.src}
            alt="ChildFund Cambodia"
            width={logo.width}
            height={logo.height}
            className="footer-logo"
          />
        </Link>

        <div className="footer-social" aria-label="Social media">
          <a
            href="https://www.youtube.com/@ChildFundAustralia"
            target="_blank"
            rel="noreferrer"
            aria-label="ChildFund Australia on YouTube"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
              <path d="m10 8.5 6 3.5-6 3.5z" fill="#fff" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/childfundaustralia"
            target="_blank"
            rel="noreferrer"
            aria-label="ChildFund Australia on Facebook"
          >
            <span aria-hidden="true">f</span>
          </a>
          <a
            href="https://www.linkedin.com/company/childfund-cambodia/"
            target="_blank"
            rel="noreferrer"
            aria-label="ChildFund Cambodia on LinkedIn"
          >
            <span aria-hidden="true">in</span>
          </a>
        </div>

        <div className="footer-divider" />

        <div className="footer-main">
          <div className="footer-info">
            <p>
              ChildFund Cambodia works in partnership to create community and
              systems change that helps children and young people realise their
              rights.
            </p>
            <p>Address: {address}</p>
            <div className="footer-contact">
              <a href="tel:+85523997113">+855 (0) 23 997 113</a>
              <a href="mailto:info@childfund.org.kh">info@childfund.org.kh</a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {columns.map((column) => (
              <div key={column.title}>
                <h3>{column.title}</h3>
                {column.links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
