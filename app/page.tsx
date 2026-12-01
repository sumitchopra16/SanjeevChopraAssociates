'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import SCMonogram from './sc-monogram';
import { buildContactPayload } from '../lib/contact-payload';
import { ArrowUpRight, ArrowRight, Landmark, Building2, GraduationCap, Plane, Radio, ShieldCheck, BriefcaseBusiness, Lightbulb, Menu, X, Phone, Mail, MapPin, Fingerprint, BookOpen, Layers3, UsersRound } from 'lucide-react';

const nav = [['About Us','aboutus'],['Practice Areas','practice-areas'],['Our Team','our-team'],['Clients','clients']];
const practiceDescriptions: Record<string,string> = {
 'Banking & Finance':'Legal guidance on lending, financial transactions and banking disputes.',
 'Intellectual Property':'Advice on protecting and managing brands, creative work and intellectual property.',
 'Real Estate':'Guidance on property transactions, documentation and real estate disputes.',
 'Education':'Legal support for educational institutions and education-related matters.',
 'Aviation':'Advice on aviation-related commercial, regulatory and dispute matters.',
 'Media':'Guidance on media agreements, content rights and related disputes.',
 'Insurance':'Advice on insurance policies, claims and coverage disputes.',
 'Corporate & Commercial':'Practical legal support for business agreements and commercial transactions.',
};
const practices = [ ['Banking & Finance',Landmark],['Intellectual Property',Fingerprint],['Real Estate',Building2],['Education',GraduationCap],['Aviation',Plane],['Media',Radio],['Insurance',ShieldCheck],['Corporate & Commercial',BriefcaseBusiness] ] as const;
const team = ['Sanjeev Chopra','J.P. Bhan','S.S. Pal','Soban Singh Rawat','Rajneesh Kapoor','Shiv Singh Rawat','Amrender Kumar Giri','Surendra Mishra','C.P. Sharma','Kamal Joshi','Virendra Yadav','Rakesh Chaturvedi','Sanjay Kumar'];
const portraits = ['sanjeevchopra.png','jpbhan.png','sarvendrasinghpal.jpg'];
const clients = [['Allahabad Bank','allahabad-bank-logo.png'],['Canara Bank','canara-bank-logo.png'],['Flipkart','flipkart-logo.png'],['NDMC','ndmc-logo.png'],['ONGC','ongc-logo.png']];
const disclaimer = ['Indian panel Court or Rules of Bar Council of India does not permit law to develop a regular website for their own advertisement.', 'This is only a information center aimed at providing information regarding corporate and legal law. If you would like to get in Contact with us Sanjeev Chopra & Associates, you could do so by emailing us at info@advocatesanjeevchopra.com.'];
export default function Home() {
 const [activeSection,setActiveSection]=useState('home');
 const [sending,setSending]=useState(false);
 const [formOutcome,setFormOutcome]=useState<'idle'|'success'|'error'>('idle');
 const submissionInFlight=useRef(false);
 const [menu,setMenu]=useState(false); const [showDisclaimer,setShowDisclaimer]=useState(true); const [accepted,setAccepted]=useState(false); const [formStatus,setFormStatus]=useState(''); const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const agree=sessionStorage.getItem('sca-disclaimer')==='accepted';setAccepted(agree);setShowDisclaimer(!agree)},[]);
 useEffect(()=>{if(showDisclaimer){dialog.current?.showModal();document.body.style.overflow='hidden'}else{dialog.current?.close();document.body.style.overflow=''}return()=>{document.body.style.overflow=''}},[showDisclaimer]);
 function agree(){sessionStorage.setItem('sca-disclaimer','accepted');setAccepted(true);setShowDisclaimer(false)}
 useEffect(()=>{
  const sections=Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'));
  let frame=0;
  const update=()=>{
   frame=0;
   const marker=(document.querySelector('header')?.getBoundingClientRect().bottom ?? 100)+Math.min(window.innerHeight*.18,140);
   let current='home';
   for(const section of sections)if(section.getBoundingClientRect().top<=marker)current=section.id;
   if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-8)current='contact-us';
   setActiveSection(current);
  };
  const schedule=()=>{if(!frame)frame=window.requestAnimationFrame(update)};
  update();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.cancelAnimationFrame(frame)};
 },[]);

 async function submitEnquiry(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(submissionInFlight.current)return;
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  submissionInFlight.current=true;setSending(true);setFormOutcome('idle');setFormStatus('');
  try{
   const data=buildContactPayload(new FormData(form));
   const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
   const result=await response.json();
   if(!response.ok)throw new Error(result.message || 'Your enquiry could not be sent. Please try again.');
   setFormOutcome('success');setFormStatus(result.message);form.reset();
  }catch(error){setFormOutcome('error');setFormStatus(error instanceof Error && error.name!=='TimeoutError' && !(error instanceof TypeError)?error.message:'We could not send your enquiry. Please check your connection and try again, or call +91 9711142200.');}
  finally{submissionInFlight.current=false;setSending(false);}
 }
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const items=Array.from(document.querySelectorAll<HTMLElement>('.section-heading,.about-identity,.about-copy,.about-values article,.practice-item,.methodology,.approach-list article,.portraits article,.team-roster article,.contact-details,.consultation-form,.footer-column,.footer-brand'));
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-visible');observer.unobserve(entry.target);}}},{threshold:.08});
  for(const item of items){if(item.getBoundingClientRect().top>=window.innerHeight-20){item.classList.add('reveal-pending');observer.observe(item);}}
  return()=>{observer.disconnect();for(const item of items)item.classList.remove('reveal-pending');};
 },[]);
 function navigateTo(id:string){setActiveSection(id);setMenu(false)}
 useEffect(()=>{
  if(!menu)return;
  const dismiss=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){
    setMenu(false);
    document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
   }
  };
  const dismissOutside=(event:PointerEvent)=>{
   if(event.target instanceof Element&&!event.target.closest('header'))setMenu(false);
  };
  document.addEventListener('keydown',dismiss);
  document.addEventListener('pointerdown',dismissOutside);
  return()=>{document.removeEventListener('keydown',dismiss);document.removeEventListener('pointerdown',dismissOutside)};
 },[menu]);
 return <>
 <div className="topline"><span>Strategic Legal Counsel · Services across India</span><a href="tel:+919711142200"><Phone size={12}/> +91 97111 42200</a></div>
 <header><a className="brand" href="#home" aria-label="Sanjeev Chopra and Associates home"><span className="brand-symbol"><SCMonogram/></span><span className="brand-wordmark">Sanjeev Chopra<small>& ASSOCIATES</small></span></a><nav id="main-navigation" aria-label="Main navigation" className={menu?'open':''}><a href="#home" className={activeSection==='home'?'active':''} aria-current={activeSection==='home'?'location':undefined} onClick={()=>navigateTo('home')}>Home</a>{nav.map(([name,id])=><a key={id} href={'#'+id} className={activeSection===id?'active':''} aria-current={activeSection===id?'location':undefined} onClick={()=>navigateTo(id)}>{name}</a>)}<a className={'nav-contact'+(activeSection==='contact-us'?' active':'')} aria-current={activeSection==='contact-us'?'location':undefined} href="#contact-us" onClick={()=>navigateTo('contact-us')}>Contact Us <ArrowUpRight size={16}/></a></nav><button className="menu-toggle" aria-controls="main-navigation" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main id="main-content" tabIndex={-1}><section id="home" className="hero"><div className="hero-copy"><p className="eyebrow"><span/> WITH SANJEEV CHOPRA & ASSOCIATES</p><h1>Every client.<br/><em>Every matter.</em><br/>Matters.</h1><p className="hero-description">Business oriented lawyers.<br/>Equally comfortable in the boardroom<br className="desktop"/> and the courtroom.</p><a className="button gold" href="#consultation-form">Request a Free Consultation <ArrowUpRight size={19}/></a><div className="hero-bottom"><span>STRATEGIC LEGAL COUNSEL</span><a href="#aboutus">Discover our approach <ArrowRight size={16}/></a></div></div><div className="hero-art"><Image className="hero-photo" src="/images/legal-chamber-hero.webp" alt="Brass balance scales and leather-bound law books in a warmly lit legal library" fill priority sizes="(max-width: 520px) 100vw, 57vw"/><span className="art-caption">CLARITY. COMMITMENT. COUNSEL.</span><div className="art-seal" aria-hidden="true"><SCMonogram/><span>THE LAW.<br/>YOUR BUSINESS.<br/>OUR FOCUS.</span></div></div></section>
 <section className="client-strip" id="clients"><svg className="client-tone-filter" aria-hidden="true" width="0" height="0"><defs><filter id="client-brand-tone" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values=".1951 .6563 .0662 0 .0824 .1767 .5946 .0601 0 .1686 .1684 .5666 .0572 0 .2078 0 0 0 1 0"/></filter></defs></svg><div className="client-label"><span className="eyebrow">OUR CLIENTS</span><p>Relationships built<br/>on confidence.</p></div><div className="client-logos">{clients.map(([name,file])=><div className="client-logo" key={file}><img src={'/images/'+file} alt={name} width={160} height={70} loading="lazy" decoding="async"/></div>)}</div></section>
 <section id="aboutus" className="section about" aria-labelledby="about-title">
  <div className="about-identity">
   <div className="section-intro"><p className="eyebrow">ABOUT US</p><h2 id="about-title">Legal perspective.<br/><em>Business understanding.</em></h2></div>
   <div className="about-monogram" aria-hidden="true"><SCMonogram/></div>
   <div className="india-note"><MapPin size={18}/><span>Our Services Extend Across India</span><span>Sanjeev Chopra & Associates (Strategic Legal Counsel)</span></div>
  </div>
  <div className="about-editorial">
   <div className="about-copy"><p className="lead">We provide meaningful, long term solution to companies needing to do more with less in today's challenging environment.</p><p>We are young generation team of dedicated professionals who are willing to go extra mile for mission critical deliveries.</p><a className="text-link" href="#our-team">Meet our dedicated professionals</a></div>
   <div className="about-values"><article><span className="about-value-icon" aria-hidden="true"><Building2 size={24} strokeWidth={1.4}/></span><div className="about-value-copy"><h3>We Advise Multinational Companies</h3><p>To deal with critical legal issues plaguing the industries</p></div></article><article><span className="about-value-icon" aria-hidden="true"><UsersRound size={24} strokeWidth={1.4}/></span><div className="about-value-copy"><h3>Dedicated Professionals</h3><p>We are young generation team of dedicated professionals who are willing to go extra mile for mission critical deliveries</p></div></article><article><span className="about-value-icon" aria-hidden="true"><BriefcaseBusiness size={24} strokeWidth={1.4}/></span><div className="about-value-copy"><h3>Business Oriented Lawyers</h3><p>We are equally comfortable in the boardroom and the courtroom</p></div></article></div>
  </div>
 </section>
 <section id="practice-areas" className="section practice"><div className="section-heading"><div><p className="eyebrow">PRACTICE AREAS</p><h2>A broad perspective.<br/><em>Focused expertise.</em></h2></div><p>We offer a full range of legal services across a broad spectrum of practice areas.</p></div><div className="practice-grid">{practices.map(([name,Icon])=><a href="#consultation-form" key={name} className="practice-item" onClick={()=>{const select=document.getElementById('practice') as HTMLSelectElement|null;if(select)select.value=name}}><div><Icon size={27} strokeWidth={1.3}/></div><h3>{name}</h3><p className="practice-description">{practiceDescriptions[name]}</p><ArrowUpRight className="practice-arrow" size={21}/></a>)}</div></section>
 <section className="section approach" aria-labelledby="approach-title">
  <div className="approach-story"><p className="eyebrow">OUR APPROACH</p><h2 id="approach-title">Thoughtful counsel.<br/><em>Meaningful outcomes.</em></h2><p className="approach-introduction">Our balanced approach to legal matters enables our clients to realize performance and savings gains at levels traditionally not possible with captive units, consultancies or outsourcing companies.</p>
   <div className="methodology methodology-panel"><div className="methodology-heading"><span className="methodology-icon"><Lightbulb size={24} strokeWidth={1.5}/></span><h3>Our Proven Methodology</h3></div><p>Our proven methodology enables us to understand your legal and business needs and design solutions that drive efficiency and effectiveness with results.</p><span className="methodology-signoff">Your legal needs. Your business goals.</span></div>
  </div>
  <div className="approach-strengths"><p className="strengths-intro">THE FOUNDATIONS OF OUR PRACTICE</p><div className="approach-list">
   {[
    {title:'Experienced And Seasoned Lawyers',copy:'Across the country',Icon:MapPin},
    {title:'Innovative Solutions',copy:'For routine legal and business issues',Icon:Lightbulb},
    {title:'In-depth and Holistic Analysis',copy:'Of complex issues',Icon:Layers3},
    {title:'Significant Investment',copy:'In research, technology and CRM',Icon:BookOpen},
    {title:'Management Team',copy:'Domain-centric and proven',Icon:UsersRound},
   ].map(({title,copy,Icon})=><article key={title} className="approach-strength"><span className="strength-icon"><Icon size={25} strokeWidth={1.4}/></span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
  </div></div>
 </section>
 <section id="our-team" className="section team"><div className="section-heading"><div><p className="eyebrow">OUR TEAM</p><h2>People behind<br/><em>the perspective.</em></h2></div><p>Our team combines extensive experience in legal advisory, transactions and litigation with a deep understanding of Indian law.</p></div><div className="portraits">{team.slice(0,3).map((name,i)=><article key={name}><div className="portrait"><Image src={'/images/'+portraits[i]} alt={name} fill sizes="(max-width: 520px) 86vw, (max-width: 800px) 29vw, 28vw"/></div><div className="person"><h3>{name}</h3><span>Lawyer</span></div></article>)}</div><div className="team-roster">{team.slice(3).map(name=><article key={name}><span className="initials">{name.split(' ').map(x=>x[0]).slice(0,2).join('')}</span><div><h3>{name}</h3><p>Lawyer</p></div></article>)}</div></section>
 <section id="contact-us" className="section contact"><div className="contact-details"><p className="eyebrow">CONTACT US</p><h2>Let's discuss<br/><em>your matter.</em></h2><p>Fill out the form below to receive a free and confidential initial consultation.</p><div className="contact-line"><Mail size={18}/><div><span>Email Us</span><a href="mailto:info@advocatesanjeevchopra.com">info@<wbr/>advocatesanjeevchopra.com</a></div></div><div className="contact-line"><Phone size={18}/><div><span>Call Us</span><a href="tel:+919711142200">+91 9711142200</a><a href="tel:+919999858445">+91 9999858445</a></div></div><h3 className="address-title">Our Address</h3><div className="offices"><div><h4>West Delhi</h4><p>G-51/203, Sector-6 Pocket-1,<br/>Dwarka, New Delhi - 110075</p><a href="https://www.google.com/maps/search/?api=1&query=G-51%2F203+Sector+6+Pocket+1+Dwarka+New+Delhi+110075" target="_blank" rel="noreferrer">View on map <ArrowUpRight size={14}/></a></div><div><h4>East Delhi</h4><p>Chamber E-509, Karkardooma<br/>Courts Complex, Delhi - 110032</p><a href="https://www.google.com/maps/search/?api=1&query=Karkardooma+Courts+Complex+Delhi+110032" target="_blank" rel="noreferrer">View on map <ArrowUpRight size={14}/></a></div></div></div><form id="consultation-form" className="consultation-form" tabIndex={-1} onSubmit={submitEnquiry} aria-busy={sending} aria-describedby="enquiry-status"><span className="eyebrow">REQUEST A CONSULTATION</span><h3>How can we help?</h3><div className="form-honeypot" aria-hidden="true"><label>Leave this field blank<input key="contact-reference-trap-v2" name="contact_reference" defaultValue="" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true"/></label></div><div className="form-row"><label>Name<input name="name" autoComplete="name" minLength={2} maxLength={100} required placeholder="Your full name"/></label><label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={30} required placeholder="Your phone number"/></label></div><label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="Your email address"/></label><label>Practice area<select id="practice" name="practice"><option>General enquiry</option>{practices.map(([name])=><option key={name}>{name}</option>)}</select></label><label>Case Description<textarea name="description" required minLength={10} maxLength={5000} rows={4} placeholder="Tell us briefly about your matter..."/></label><button className="button gold" type="submit" disabled={sending}>{sending?'Sending your enquiry…':'Send Request'} <ArrowUpRight size={19}/></button><p className="form-note">All fields are required. Please share a brief overview of your matter.</p><p id="enquiry-status" className={'form-status '+formOutcome} role={formOutcome==='error'?'alert':'status'} aria-live="polite">{formStatus}</p>{formOutcome==='error'&&<div className="form-fallback"><a href="tel:+919711142200">Call the team <ArrowUpRight size={15}/></a><a href="mailto:info@advocatesanjeevchopra.com">Email us <ArrowUpRight size={15}/></a></div>}</form></section>
 </main>
 <footer className="site-footer">
  <div className="footer-main">
   <div className="footer-brand">
    <a className="brand" href="#home" aria-label="Sanjeev Chopra and Associates home"><span className="brand-symbol"><SCMonogram/></span><span className="brand-wordmark">Sanjeev Chopra<small>& ASSOCIATES</small></span></a>
    <p className="footer-tagline">Every client matters.</p>
    <p className="footer-summary">Strategic Legal Counsel.<br/>Our services extend across India.</p>
    <a className="footer-consultation" href="#consultation-form">Discuss your matter <ArrowUpRight size={17}/></a>
   </div>
   <div className="footer-column footer-explore"><h3>Explore</h3><ul>{[['Home','home'],...nav,['Contact Us','contact-us']].map(([name,id])=><li key={id}><a href={'#'+id}>{name}</a></li>)}</ul></div>
   <div className="footer-column footer-practices"><h3>Practice Areas</h3><ul>{practices.map(([name])=><li key={name}><a href="#consultation-form" onClick={()=>{const select=document.getElementById('practice') as HTMLSelectElement|null;if(select)select.value=name}}>{name}</a></li>)}</ul></div>
   <div className="footer-column footer-contact"><h3>Get in touch</h3><a className="footer-email" href="mailto:info@advocatesanjeevchopra.com">info@<wbr/>advocatesanjeevchopra.com</a><div className="footer-phones"><a href="tel:+919711142200">+91 9711142200</a></div></div>
  </div>
  <div className="footer-bottom"><span className="footer-copyright">© Copyright Sanjeev Chopra & Associates.<br/>All Rights Reserved</span><a className="powered-by" href="https://soraksh.com" target="_blank" rel="noopener noreferrer">Powered by <strong>Soraksh Softworks</strong> <ArrowUpRight size={15}/></a><div className="footer-utility"><button onClick={()=>setShowDisclaimer(true)}>Disclaimer</button><a href="#home">Back to top ↑</a></div></div>
 </footer>
 <dialog ref={dialog} className="disclaimer" aria-labelledby="disclaimer-title" onCancel={e=>{e.preventDefault();if(accepted)setShowDisclaimer(false)}}><div className="disclaimer-symbol"><SCMonogram/></div><p className="eyebrow">SANJEEV CHOPRA & ASSOCIATES</p><h2 id="disclaimer-title">Disclaimer</h2>{disclaimer.map(p=>{const [beforeEmail,afterEmail]=p.split('info@advocatesanjeevchopra.com');return <p key={p}>{beforeEmail}{afterEmail!==undefined&&<><span className="email-address">info@advocatesanjeevchopra.com</span>{afterEmail}</>}</p>})}<button className="button gold" onClick={agree}>I Agree <ArrowRight size={18}/></button>{accepted&&<button className="dialog-close" onClick={()=>setShowDisclaimer(false)} aria-label="Close disclaimer"><X size={20}/></button>}</dialog>
 </>;
}
