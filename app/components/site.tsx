import Image from 'next/image';
import Link from 'next/link';
import content from '../data/client-content.json';
import ValuesSelector from './ValuesSelector';
import SupportersSection from './SupportersSection';
import Footer from './Footer';
import ContactPage from './ContactPage';

const c=content;
const address='#A3, Street 604, Sangkat Beoung Kok II, Khan Toul Kork, Phnom Penh';
type Photo={src:string;alt:string;width:number;height:number};
const visionPlaceholder:Photo={src:'/content/an-inclusive-school-for-every-child-1.webp',alt:'A teacher greeting children at school',width:1200,height:1600};
function Picture({image,className='',priority=false}:{image:Photo;className?:string;priority?:boolean}){return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className={className} priority={priority}/>}
const nav=[
 {label:'About Us',href:'/about-us/where-we-work',items:[['Where We Have Made Impact','/about-us/where-we-work'],['Our Theory of Change','/about-us/theory-and-team'],['Our Partnership','/about-us/our-partners-collaborators']]},
 {label:'What We Do',href:'/what-we-do',items:[]},
 {label:'Making Impact',href:'/media-press-release',items:[['Publications','/media-press-release/publications'],['Impact Videos','/impact-videos'],['Stories of Change','/stories']]},
 {label:'Get Involved',href:'/opportunity',items:[]}
] as const;
export function SiteShell({children}:{children:React.ReactNode}){return <><header className="header"><div className="header-inner"><Link href="/" aria-label="ChildFund Cambodia home"><Picture image={c.images.logo} className="brand" priority/></Link><nav className="desktop-nav" aria-label="Main navigation">{nav.map(n=><div className="nav-item" key={n.label}><Link href={n.href}>{n.label}{n.items.length>0&&<svg className="nav-chevron" aria-hidden="true" focusable="false" viewBox="0 0 12 8"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}</Link>{n.items.length>0&&<div className="submenu">{n.items.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div>}</div>)}</nav><Link href="/contact-us" className="contact-button">Contact Us</Link><details className="mobile-nav"><summary aria-label="Open navigation">Menu</summary><div>{nav.map(n=><div key={n.label}><Link href={n.href}>{n.label}</Link>{n.items.map(([label,href])=><Link className="mobile-sub" key={href} href={href}>{label}</Link>)}</div>)}<Link href="/contact-us">Contact Us</Link></div></details></div></header><main>{children}</main><Footer address={address}/></>}
function Hero({eyebrow,title,image,featured=false,home=false,wideTitle=false}:{eyebrow?:string;title:React.ReactNode;image?:Photo;featured?:boolean;home?:boolean;wideTitle?:boolean}){return <section className={`hero${featured?' featured-hero':''}${home?' home-hero':''}${wideTitle?' wide-title-hero':''}`}><div className="container hero-inner"><div className="hero-copy">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1></div>{image&&(home?<div className="home-bridge"><svg aria-hidden="true" width="0" height="0" focusable="false"><defs><clipPath id="home-bridge-shape" clipPathUnits="objectBoundingBox"><path d="M .5 0 C .743 0 .94 .134 .94 .3 L .94 .965 Q .94 1 1 1 L 0 1 Q .06 1 .06 .965 L .06 .3 C .06 .134 .257 0 .5 0 Z"/></clipPath></defs></svg><Picture image={image} className="hero-photo" priority/></div>:<Picture image={image} className="hero-photo" priority/>)}</div></section>}
function Section({children,id,tone='cream'}:{children:React.ReactNode;id?:string;tone?:'cream'|'green'|'lime'|'white'}){return <section id={id} className={`section tone-${tone}`}><div className="container">{children}</div></section>}
function StoryCards({limit}:{limit?:number}){return <div className="card-grid">{c.stories.slice(0,limit||c.stories.length).map(s=><article className="story-card" key={s.slug}><Link href={'/stories/'+s.slug}><Picture image={s.image} className="card-photo"/><div className="card-body"><p className="meta">{s.sector} · FY{s.fiscalYear}</p><h3>{s.title}</h3><p>{s.excerpt}</p><span className="read-link">Read story →</span></div></Link></article>)}</div>}
function ContactBand(){
  return <section className="contact-band-section" aria-label="Feedback contact">
    <div className="band">
      <div className="band-content">
        <p>ChildFund has zero tolerance to all forms of violence, abuse, and exploitation including fraud, corruption, and any misconduct by staff and partners. If you have feedback about our programme activities or partners, please contact us on:</p>
        <div className="band-contacts">
          <a href="tel:+85590660007"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6.6 2.5 10 6l-1.8 2.7a16.5 16.5 0 0 0 7.1 7.1L18 14l3.5 3.4-1.8 3.1a2 2 0 0 1-2.1 1A19.8 19.8 0 0 1 2.5 6.4a2 2 0 0 1 1-2.1z"/></svg><span>090 660 007</span></a>
          <a href="mailto:feedback@childfund.org.kh"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2 9 6 9-6z"/></svg><span>feedback@childfund.org.kh</span></a>
        </div>
      </div>
      <Image src="/content/graphic-2.png" alt="" width={9375} height={1250} className="band-skyline" />
    </div>
  </section>
}
function VisionSection(){return <Section id="home-vision" tone="lime"><div className="split vision-layout"><div className="vision-copy"><h2>Our vision</h2><p className="vision-lead">A world without poverty where all children and young people can say:</p><ul className="vision-outcomes"><li>I am safe</li><li>I am educated</li><li>I contribute</li><li>I have a future</li></ul></div><Picture image={visionPlaceholder} className="section-photo vision-photo"/></div></Section>}
export function Home(){return <><Hero title={<><span>ChildFund</span><span className="home-hero-cambodia">Cambodia</span></>} image={c.images.home} featured home/><Section><div className="reading intro">{c.intro.map((p,i)=><p key={i}>{p}</p>)}</div></Section><VisionSection/><Section id="home-mission" tone="green"><div className="split mission-layout"><Picture image={c.images.mission} className="section-photo"/><div className="mission-copy"><h2>Our mission</h2><p>We partner to create community and systems change which enables vulnerable children and young people, in all their diversity, to assert and realise their rights.</p></div></div></Section><Section id="home-values"><ValuesSelector values={c.values} image={c.images.values}/></Section><Section tone="green"><div className="section-heading"><h2>Stories of Change</h2><Link className="pill" href="/stories">All stories →</Link></div><StoryCards limit={3}/></Section><SupportersSection/><Section id="home-donors" tone="white"><h2>Our donors</h2><LogoGrid items={c.donors}/></Section><ContactBand/></>}
const provinces=['Battambang','Kratie','Prey Veng','Pursat','Kampong Thom','Kampong Cham','Kampong Chhnang','Kandal','Takeo','Sihanoukville','Ratanakiri','Siem Reap','Stung Treng'];
export function Impact(){return <><Hero title={<>Where We<span className="hero-title-second"> Have Made Impact</span></>} wideTitle/><Section><p className="eyebrow">Across Cambodia</p><h2>Where We Have Made Impact</h2><div className="province-grid">{provinces.map(p=><span key={p}>{p}</span>)}</div></Section><ContactBand/></>}
export function Theory(){return <>
  <Hero title={<>Our Theory<span className="hero-title-second"> of Change</span></>}/>
  <Section><div className="theory-intro"><h2>Our Theory of Change</h2><p>{c.theory}</p><p>{c.strategy[0]}</p></div><div className="priority-grid theory-priorities">{c.strategy.slice(1).map((p,i)=><article key={p}><span>0{i+1}</span><h3>{p}</h3></article>)}</div></Section>
  <Section id="leadership-team" tone="white"><h2>Our leadership team</h2><div className="team-grid">{c.team.map(t=><article key={t.name}><Picture image={t.photo} className="team-photo"/><h3>{t.name}</h3><p>{t.role}</p></article>)}</div></Section>
  <ContactBand/>
</>}
function LogoGrid({items}:{items:{name:string;logo:Photo;url?:string}[]}){
  return <div className="logo-grid">{items.map(item=>{
    const cardContent=<><Picture image={item.logo} className="logo-image"/><span className="logo-label">{item.name}</span></>;
    return <div className="logo-card" key={item.name}>
      {item.url?<a className="logo-inner" href={item.url} target="_blank" rel="noreferrer">{cardContent}</a>:<div className="logo-inner">{cardContent}</div>}
    </div>;
  })}</div>
}
export function Partnerships(){return <><Hero title={<>Our<span className="hero-title-second"> Partnership</span></>} wideTitle/><Section id="ngo-partners"><h2>Our NGO Partners</h2><p className="partner-description">{c.partnerIntro}</p><h3>Current partners</h3><LogoGrid items={c.partners.filter(p=>p.group==='current')}/><h3 className="subheading">Past partnerships</h3><LogoGrid items={c.partners.filter(p=>p.group==='past')}/></Section><Section id="government-partners" tone="lime"><h2>Our Government Partners</h2><LogoGrid items={c.government}/></Section><Section id="partner-donors" tone="white"><h2>Our Donors</h2><LogoGrid items={c.donors}/></Section><ContactBand/></>}
export function Programmes(){
  return <>
    <Hero title="What We Do" image={c.images.programmes} featured/>
    <Section id="education-section"><div className="programme-copy"><h2>Education</h2><div className="programme-copy-body">{c.education.map((p,i)=><p key={i}>{p}</p>)}</div></div></Section>
    <Section id="child-protection" tone="green">
      <div className="programme-copy"><h2>Child Protection</h2><div className="programme-copy-body">{c.protection.slice(0,5).map((p,i)=><p key={i}>{p}</p>)}</div></div>
      <div id="child-protection-domains">
        <div className="domains-layout">
          <Image src="/content/child-protection-domains.svg" alt={`Eight domains of child protection systems surrounding outcomes for children: ${c.protectionDomains.join(', ')}`} width={570} height={500} className="domains-diagram" />
          <p className="investment-intro">{c.protection[5]}</p>
          <div className="priority-grid">{c.protection.slice(6,9).map((p,i)=><article key={i}><h3>{p.split(' - ')[0]}</h3><p>{p.split(' - ')[1]}</p></article>)}</div>
        </div>
        <p className="delivery-principles">{c.protection[9]}</p>
      </div>
    </Section>
    <ContactBand/>
  </>;
}
export function Stories(){return <><Hero title={<>Stories<span className="hero-title-second"> of Change</span></>} wideTitle/><Section id="stories-list"><StoryCards/></Section></>}
export function Story({story}:{story:(typeof c.stories)[number]&{author?:string}}){return <>
  <section className="story-cover-hero"><Picture image={story.image} className="story-cover-image" priority/></section>
  <Section><article className="article story-article">
    <header className="story-article-header"><h1>{story.title}</h1><p className="story-byline">By {story.author||'ChildFund Cambodia'}</p><p className="meta">{story.sector} · {story.province} · FY{story.fiscalYear}</p></header>
    <p className="lead">{story.excerpt}</p>
    {story.body.map((p,i)=><p key={i}>{p}</p>)}
    {story.gallery.slice(1).map((image,i)=><Picture key={i} image={image} className="article-image"/>)}
    <Link className="pill" href="/stories">← All stories</Link>
  </article></Section>
  <ContactBand/>
</>}
export function Publications(){return <><Hero title="Publications" wideTitle/><Section><h2>Our publications</h2><div className="report-grid">{c.reports.map(r=><a href={r.file} target="_blank" rel="noreferrer" className="report-card" key={r.period}><Picture image={r.cover}/><h3>{r.title} {r.period}</h3><span>Open PDF →</span></a>)}</div></Section></>}
export function Videos(){return <Section tone="green"><h2>Impact Videos</h2><p>New impact videos will appear here when they are available.</p></Section>}
export function Involved(){return <><Hero title={<>Get<span className="hero-title-second"> Involved</span></>}/><Section><h2>Careers</h2><p>There are no current vacancies. Please check back for future opportunities.</p></Section><Section tone="lime"><h2>Volunteer and Intern</h2><p>There are no current volunteer or internship opportunities. For enquiries, please <Link href="/contact-us">contact us</Link>.</p></Section></>}
export function Contact(){return <><ContactPage/><ContactBand/></>}
