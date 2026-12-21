import type { Metadata } from 'next';
import {notFound, redirect} from 'next/navigation';
import {SiteShell, Home, Impact, Theory, Partnerships, Programmes, Stories, Story, Publications, Videos, Involved, Contact} from '../components/site';
import content from '../data/client-content.json';

const titles:Record<string,string>={
  '':'ChildFund Cambodia','about-us/where-we-work':'Where We Have Made Impact','about-us/theory-and-team':'Our Theory of Change and Team','about-us/our-partners-collaborators':'Our Partnership',
  'what-we-do':'What We Do','stories':'Stories of Change','media-press-release':'Making Impact','media-press-release/publications':'Publications','impact-videos':'Impact Videos','opportunity':'Get Involved','contact-us':'Contact Us'
};
function route(parts?:string[]){return (parts||[]).join('/')}
export async function generateMetadata({params}:{params:Promise<{slug?:string[]}>}):Promise<Metadata>{const key=route((await params).slug);const story=key.startsWith('stories/')?content.stories.find(s=>s.slug===key.slice(8)):null;return {title:story?.title||titles[key]||'ChildFund Cambodia',description:story?.excerpt||undefined}}
export default async function Page({params}:{params:Promise<{slug?:string[]}>}){
  const key=route((await params).slug);
  let child:React.ReactNode;
  if(key==='')child=<Home/>;
  else if(key==='about-us/where-we-work')child=<Impact/>;
  else if(key==='about-us/theory-and-team')child=<Theory/>;
  else if(key==='about-us/our-partners-collaborators')child=<Partnerships/>;
  else if(key==='what-we-do')child=<Programmes/>;
  else if(key==='stories')child=<Stories/>;
  else if(key.startsWith('stories/')){const story=content.stories.find(s=>s.slug===key.slice(8));if(!story)notFound();child=<Story story={story}/>}
  else if(key==='media-press-release')child=<><Publications/><Videos/></>;
  else if(key==='media-press-release/publications')child=<Publications/>;
  else if(key==='media-press-release/publications/annual-reports')redirect('/media-press-release/publications');
  else if(key==='impact-videos')child=<Videos/>;
  else if(key==='opportunity')child=<Involved/>;
  else if(key==='contact-us')child=<Contact/>;
  else notFound();
  return <SiteShell>{child}</SiteShell>;
}
