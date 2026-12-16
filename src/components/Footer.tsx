import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Facebook, Youtube, Mail, Phone, MapPin, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { Logo } from './Header';
import { divisions } from '../data/content';
import { educationServiceLinks } from '../data/education-navigation';
import { siteConfig, whatsappLink } from '../data/site';
import { useQuote } from './Quote';

export function Footer() {
  const { openQuote } = useQuote();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">A multi-service organisation helping students, institutions, individuals and businesses through education, technology, BPO and digital services.</p>
            <p className="mt-3 font-display text-lg italic text-accent">Empowering Education. Enabling Businesses.</p>
            <div className="mt-6 flex gap-3">
              {[{ icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' }, { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' }, { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' }, { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' }].map((s) => (
                <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-royal hover:-translate-y-0.5"><s.icon size={18} /></a>
              ))}
            </div>
          </div>
          <nav aria-label="Quick links">
            <h4 className="font-display text-lg font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {[['/', 'Home'], ['/about', 'About Us'], ['/careers', 'Careers'], ['/contact', 'Contact Us'], ['/partner', 'Partner With Us'], ['/portfolio', 'Portfolio']].map(([to, l]) => (
                <li key={to}><Link className="hover:text-accent" to={to}>{l}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <h4 className="font-display text-lg font-semibold">Our Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {educationServiceLinks.map((service) => <li key={service.to}><Link className="hover:text-accent" to={service.to}>{service.label}</Link></li>)}
              {divisions.map((d) => <li key={d.id}><Link className="hover:text-accent" to={d.path}>{d.name}</Link></li>)}
              <li className="pl-4"><Link className="hover:text-accent" to="/digital-service-centre/services">Digital service orders</Link></li>
              <li><Link className="hover:text-accent" to="/industries">Industries We Serve</Link></li>
            </ul>
          </nav>
          <div>
            <h4 className="font-display text-lg font-semibold">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex gap-2.5"><Mail size={16} className="mt-0.5 shrink-0 text-accent" /><a href={`mailto:${siteConfig.email}`} className="hover:text-accent">{siteConfig.email}</a></li>
              <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-accent" /><a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`} className="hover:text-accent">{siteConfig.phone}</a></li>
              <li className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-accent" />{siteConfig.address}</li>
              <li className="flex gap-2.5"><Clock size={16} className="mt-0.5 shrink-0 text-accent" />{siteConfig.hours}</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={() => openQuote()} className="btn-accent !px-5 !py-2.5">Get a Quote <ArrowRight size={15} /></button>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent"><MessageCircle size={16} /> WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/55 sm:flex-row">
          <p>© {year} VidyaHelp Enterprises Solutions. All Rights Reserved.</p>
          <p className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            <Link to="/privacy-policy" className="hover:text-accent">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent">Terms &amp; Conditions</Link>
            <Link to="/refund-policy" className="hover:text-accent">Refund / Cancellation Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[90] grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-105">
      <MessageCircle size={26} />
      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white sm:block">Chat with us</span>
    </a>
  );
}

export function CallFloat() {
  const tel = `tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`;
  return (
    <a href={tel} aria-label="Call us"
      className="fixed right-5 z-[90] grid h-14 w-14 place-items-center rounded-full bg-royal text-white shadow-lift transition hover:scale-105 bottom-24">
      <Phone size={24} />
      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white sm:block">Call us</span>
    </a>
  );
}

export function FinalCTA() {
  const { openQuote } = useQuote();
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="absolute inset-0 hero-grid-bg" />
      <div className="absolute right-16 top-0 h-80 w-80 rounded-full bg-royal/30 blur-3xl" />
      <div className="container-x relative py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">Let&apos;s Build Something Better Together.</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Tell us what you need — a course, a website, a support team or a document service. We will respond with clear next steps.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => openQuote()} className="btn-accent">Start a Project <ArrowRight size={16} /></button>
          <Link to="/contact" className="btn-ghost !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent">Contact Our Team</Link>
        </div>
      </div>
    </section>
  );
}
