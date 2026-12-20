import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Globe2, HeartHandshake, Hospital, Menu, MessageCircle, Plane, ShieldCheck, Stethoscope, X } from 'lucide-react';
import './styles.css';

const WA_NUMBER = '+919055451499';
const treatments = [
  { icon: '✚', title: 'Cardiac care', desc: 'Explore specialist consultations and treatment pathways for heart conditions.' },
  { icon: '⌁', title: 'Orthopaedics', desc: 'Get help coordinating consultations for joint, bone and spine care.' },
  { icon: '✳', title: 'Cancer care', desc: 'Connect with appropriate oncology teams for evaluation and treatment planning.' },
  { icon: '✦', title: 'Dental care', desc: 'Explore dental treatment options and request a preliminary estimate.' },
  { icon: '♡', title: 'Fertility & IVF', desc: 'Coordinate enquiries with fertility and reproductive-health providers.' },
  { icon: '✧', title: 'Other specialties', desc: 'Tell us what care you are exploring and we will help identify next steps.' },
];
const steps = [
  ['01', 'Tell us what you need', 'Share your country, the treatment you are exploring and how you would like us to contact you.'],
  ['02', 'Explore provider options', 'With your permission, we help coordinate communication with relevant hospitals or clinics for their review.'],
  ['03', 'Speak with the care team', 'Arrange a consultation so qualified medical professionals can discuss suitability, risks and options with you.'],
  ['04', 'Plan your visit', 'If you decide to proceed, we can help coordinate practical travel and local-support arrangements.'],
];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', country: '', treatment: '', message: '', consent: false });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const waLink = WA_NUMBER.startsWith('REPLACE') ? '#contact' : `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello Global Med Care, I would like information about treatment options in India.')}`;
  const submit = (e) => {
    e.preventDefault();
    if (!form.consent) return;
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCountry: ${form.country}\nTreatment interest: ${form.treatment}\nMessage: ${form.message}\n\nPlease contact me about next steps.`);
    window.location.href = `mailto:care@globalmedcare.in?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="topline"><span>International patient assistance  |  +91-9055451499</span><span className="top-right"><Globe2 size={14}/> Supporting enquiries from around the world</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><PlusMark/></span><span>GLOBAL <b>MED CARE</b><small>YOUR CARE JOURNEY, COORDINATED</small></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#treatments" onClick={closeMenu}>Treatments</a><a href="#why-india" onClick={closeMenu}>Why India</a><a href="#process" onClick={closeMenu}>How it works</a><a href="#support" onClick={closeMenu}>Patient support</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Free enquiry <ArrowUpRight size={16}/></a>
        <a href="/facilitator.html" onClick={closeMenu}>Become a Facilitator</a>
      </nav>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> INTERNATIONAL PATIENT SERVICES</div>
          <h1>Explore your care options in <em>India.</em></h1>
          <p className="hero-lead">A clearer way to navigate treatment enquiries, connect with healthcare providers and coordinate the details of your medical journey.</p>
          <div className="hero-actions"><a className="btn primary" href="#contact">Request a free consultation <ArrowRight size={18}/></a><a className="text-link" href="#process">See how it works <ArrowRight size={16}/></a></div>
          <div className="hero-note"><ShieldCheck size={18}/><span>Independent coordination. Medical decisions stay with you and your treating clinicians.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" role="img" aria-label="Modern hospital campus with landscaped gardens"/>
          <div className="image-caption"><span className="caption-icon"><HeartHandshake size={19}/></span><span><b>Support at every step</b><small>From first enquiry to travel coordination</small></span></div>
          <div className="floating-stamp"><Globe2 size={22}/><span>CARE<br/>WITHOUT<br/>BORDERS</span></div>
        </div>
        <div className="hero-bottom"><span>PERSON-CENTRED SUPPORT</span><span className="line"/><span>INDIA · INTERNATIONAL ENQUIRIES</span></div>
      </section>
      <section className="trust-strip"><div><ShieldCheck/><span><b>Clear communication</b><small>Understand your next steps</small></span></div><div><Hospital/><span><b>Provider coordination</b><small>Connect with care teams</small></span></div><div><Plane/><span><b>Travel assistance</b><small>Practical visit planning</small></span></div><div><MessageCircle/><span><b>Personal support</b><small>A point of contact</small></span></div></section>
      <section className="section treatments" id="treatments">
        <div className="section-heading"><div><div className="eyebrow">CARE AREAS</div><h2>Where can we help<br/><em>you begin?</em></h2></div><p>Tell us what type of care you are exploring. We can help coordinate an enquiry with relevant providers in India. Treatment recommendations and decisions are made by qualified clinicians.</p></div>
        <div className="treatment-grid">{treatments.map((t) => <article className="treatment-card" key={t.title}><div className="treatment-icon">{t.icon}</div><h3>{t.title}</h3><p>{t.desc}</p><a href="#contact" aria-label={`Enquire about ${t.title}`}>Make an enquiry <ArrowUpRight size={16}/></a></article>)}</div>
      </section>
      <section className="india-section" id="why-india"><div className="india-photo"/><div className="india-copy"><div className="eyebrow light">WHY EXPLORE INDIA?</div><h2>A destination to consider.<br/><em>A decision to make carefully.</em></h2><p>India has a broad healthcare ecosystem, including hospitals and specialist clinics serving international patients. The right option depends on your diagnosis, clinical needs, provider credentials, total costs and follow-up plan.</p><ul><li><Check/> Compare provider options and written estimates</li><li><Check/> Ask about clinician experience and facility credentials</li><li><Check/> Discuss risks, recovery and continuity of care</li><li><Check/> Understand what is and is not included in a quote</li></ul><a href="#contact" className="btn light-btn">Discuss your enquiry <ArrowRight size={17}/></a></div></section>
      <section className="section process" id="process"><div className="center-heading"><div className="eyebrow">A SIMPLE, SUPPORTED PROCESS</div><h2>Your journey, <em>step by step.</em></h2><p>We help with coordination and information so you can make informed decisions with your chosen medical team.</p></div><div className="steps">{steps.map(([n,title,desc])=><article className="step" key={n}><span className="step-number">{n}</span><div className="step-rule"/><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
      <section className="support-section" id="support"><div className="support-copy"><div className="eyebrow light">BEYOND THE CONSULTATION</div><h2>Practical support for the <em>whole visit.</em></h2><p>When you choose to travel, our role can include helping coordinate the non-clinical details around your visit, based on the services agreed with you and your providers.</p><div className="support-list"><div><Plane/><span><b>Travel planning guidance</b><small>Help understanding travel steps and timing.</small></span></div><div><Hospital/><span><b>Hospital communication</b><small>Coordination with the provider's international desk.</small></span></div><div><HeartHandshake/><span><b>Local arrangements</b><small>Help exploring accommodation and ground transport.</small></span></div></div></div><div className="support-visual"><div className="support-visual-img"/><div className="support-quote"><span>“</span><p>Good coordination starts with clear information, realistic expectations and respect for every patient's choices.</p><small>THE GLOBAL MED CARE APPROACH</small></div></div></section>
      <section className="section contact" id="contact"><div className="contact-copy"><div className="eyebrow">START A CONVERSATION</div><h2>Let's understand<br/><em>what you need.</em></h2><p>Share a few basic details and our team can get back to you about the coordination process. This form is for general enquiries only—not for urgent or emergency care.</p><div className="contact-promise"><Clock3/><span><b>A thoughtful first response</b><small>We aim to respond within one business day. This is a target, not a guaranteed service level.</small></span></div><div className="contact-promise"><ShieldCheck/><span><b>Share only what is needed</b><small>Please do not submit medical records, scans, passport details or other sensitive information through this form.</small></span></div><div className="contact-direct"><span>Prefer to speak?</span><a href={waLink} target={WA_NUMBER.startsWith('REPLACE') ? undefined : '_blank'} rel="noreferrer">Call / WhatsApp : +91-9055451499 <ArrowUpRight size={15}/></a></div></div>
        <form className="enquiry-form" onSubmit={submit}><div className="form-title"><span>YOUR ENQUIRY</span><small>All fields marked * are required</small></div><div className="form-row"><label>Full name *<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label><label>Email address *<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label></div><div className="form-row"><label>Country of residence *<input required name="country" value={form.country} onChange={update} placeholder="e.g. United Kingdom"/></label><label>Treatment interest *<span className="select-wrap"><select required name="treatment" value={form.treatment} onChange={update}><option value="">Select a care area</option>{treatments.map(t=><option key={t.title}>{t.title}</option>)}</select><ChevronDown size={16}/></span></label></div><label>How can we help? <textarea name="message" value={form.message} onChange={update} placeholder="Briefly describe the kind of coordination support you are looking for. Please do not include medical records or sensitive health information." rows="4"/></label><label className="consent"><input type="checkbox" name="consent" checked={form.consent} onChange={update} required/><span>I agree that Global Med Care may contact me about this enquiry. I have read the privacy notice.</span></label><button className="btn primary submit" type="submit">Send enquiry <ArrowRight size={18}/></button><p className="form-disclaimer">Submitting opens your email application with the enquiry details. Your information is not sent to a server by this demo website. Configure a secure form service and publish a full privacy notice before launch.</p>{sent && <p className="sent-note">Your email application should open. If it does not, please contact us using the details listed on this site.</p>}</form>
      </section>
      <section className="disclaimer"><ShieldCheck/><p><b>Important:</b> Global Med Care is a medical tourism facilitation and coordination service, not a hospital, clinic or medical provider. We do not diagnose conditions, prescribe treatment or guarantee outcomes. All clinical assessments, treatment decisions, costs, risks and follow-up arrangements must be confirmed directly with the treating healthcare provider. For medical emergencies, contact local emergency services.</p></section>
    </main>
    <footer className="footer">
      <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><PlusMark/></span><span>GLOBAL <b>MED CARE</b><small>YOUR CARE JOURNEY, COORDINATED</small></span></a><p>Helping international patients navigate enquiries and coordinate care journeys in India.</p> <p><b>Office Address:</b>31/3,Channi Himmat,Jammu,Jammu & Kashmir ,India, Pin 180015</p><p><b>Call / WatsApp:</b> +91-9055451499</p><p><b>Email:</b> care@globalmedcare.in</p><div className="footer-links"><a href="#treatments">Treatments</a><a href="#process">How it works</a><a href="#contact">Contact</a><a href="/privacy.html">Privacy notice</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Global Med Care. All rights reserved.</span><span>Medical facilitation · India</span></div>
      <a href="/facilitator.html">Become a Facilitator</a>
      </footer>
    <a
  href="https://wa.me/919055451499?text=Hello%20Global%20Med%20Care,%20I%20would%20like%20to%20know%20more."
  className="whatsapp-float"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Contact Global Med Care on WhatsApp"
>
  <svg
    viewBox="0 0 32 32"
    width="28"
    height="28"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.5 31.5l8-2.1A15.5 15.5 0 1 0 16 .5Zm0 28.2a12.7 12.7 0 0 1-6.5-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5A12.7 12.7 0 1 1 16 28.7Zm7-9.5c-.4-.2-2.2-1.1-2.6-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.3 0-.5 0-.7-.1-.2-.9-2-1.2-2.7-.3-.7-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.8c.2.2 2.6 4 6.3 5.6.9.4 1.6.7 2.2.8.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.1-.4-.3-.8-.5Z" />
  </svg>
  <span>Chat on WhatsApp</span>
</a>
  </>;
}
function PlusMark(){return <span className="plus-mark"><i/><b/></span>}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
