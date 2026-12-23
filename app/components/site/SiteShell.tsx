import Link from 'next/link';
import type { ReactNode } from 'react';
import { content, officeAddress } from '../../lib/siteContent';
import Footer from '../Footer';
import Picture from './Picture';

const navigation = [
  {
    label: 'About Us',
    href: '/about-us/where-we-work',
    items: [
      ['Where We Have Made Impact', '/about-us/where-we-work'],
      ['Our Theory of Change', '/about-us/theory-and-team'],
      ['Our Partnership', '/about-us/our-partners-collaborators'],
    ],
  },
  { label: 'What We Do', href: '/what-we-do', items: [] },
  {
    label: 'Making Impact',
    href: '/media-press-release',
    items: [
      ['Publications', '/media-press-release/publications'],
      ['Impact Videos', '/impact-videos'],
      ['Stories of Change', '/stories'],
    ],
  },
  { label: 'Get Involved', href: '/opportunity', items: [] },
] as const;

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link href="/" aria-label="ChildFund Cambodia home">
            <Picture image={content.images.logo} className="brand" priority />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <div className="nav-item" key={item.label}>
                <Link href={item.href}>
                  {item.label}
                  {item.items.length > 0 && (
                    <svg
                      className="nav-chevron"
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 12 8"
                    >
                      <path
                        d="m1 1 5 5 5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </Link>
                {item.items.length > 0 && (
                  <div className="submenu">
                    {item.items.map(([label, href]) => (
                      <Link key={href} href={href}>
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <Link href="/contact-us" className="contact-button">
            Contact Us
          </Link>

          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <div>
              {navigation.map((item) => (
                <div key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                  {item.items.map(([label, href]) => (
                    <Link className="mobile-sub" key={href} href={href}>
                      {label}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/contact-us">Contact Us</Link>
            </div>
          </details>
        </div>
      </header>

      <main>{children}</main>
      <Footer address={officeAddress} />
    </>
  );
}
