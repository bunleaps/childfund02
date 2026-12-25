import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import {
  SiteShell,
  Home,
  Impact,
  Theory,
  Partnerships,
  Programmes,
  Stories,
  Story,
  Publications,
  Videos,
  Involved,
  Contact,
} from '../components/site';
import { content } from '../lib/siteContent';

type PageProps = { params: Promise<{ slug?: string[] }> };

const titles: Record<string, string> = {
  '': 'ChildFund Cambodia',
  'about-us/where-we-work': 'Where We Have Made Impact',
  'about-us/theory-and-team': 'Our Theory of Change',
  'about-us/our-partners-collaborators': 'Our Partnership',
  'what-we-do': 'What We Do',
  stories: 'Stories of Change',
  'media-press-release': 'Making Impact',
  'media-press-release/publications': 'Publications',
  'media-press-release/publications/annual-reports': 'Publications',
  'impact-videos': 'Impact Videos',
  opportunity: 'Get Involved',
  'contact-us': 'Contact Us',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...Object.keys(titles).map((path) => ({ slug: path ? path.split('/') : [] })),
    ...content.stories.map((story) => ({ slug: ['stories', story.slug] })),
  ];
}

function routePath(parts?: string[]) {
  return (parts || []).join('/');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const key = routePath((await params).slug);
  const story = key.startsWith('stories/')
    ? content.stories.find((item) => item.slug === key.slice(8))
    : null;

  return {
    title: story?.title || titles[key] || 'ChildFund Cambodia',
    description: story?.excerpt || undefined,
  };
}

export default async function Page({ params }: PageProps) {
  const key = routePath((await params).slug);
  let child: ReactNode;

  if (key === '') child = <Home />;
  else if (key === 'about-us/where-we-work') child = <Impact />;
  else if (key === 'about-us/theory-and-team') child = <Theory />;
  else if (key === 'about-us/our-partners-collaborators') child = <Partnerships />;
  else if (key === 'what-we-do') child = <Programmes />;
  else if (key === 'stories') child = <Stories />;
  else if (key.startsWith('stories/')) {
    const story = content.stories.find((item) => item.slug === key.slice(8));
    if (!story) notFound();
    child = <Story story={story} />;
  } else if (key === 'media-press-release') {
    child = (
      <>
        <Publications />
        <Videos />
      </>
    );
  } else if (key === 'media-press-release/publications' ||
             key === 'media-press-release/publications/annual-reports') {
    child = <Publications />;
  } else if (key === 'impact-videos') child = <Videos />;
  else if (key === 'opportunity') child = <Involved />;
  else if (key === 'contact-us') child = <Contact />;
  else notFound();

  return <SiteShell>{child}</SiteShell>;
}
