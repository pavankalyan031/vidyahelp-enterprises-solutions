import { Handshake, Store, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { Seo, Reveal, PageHero, SectionHead } from '../components/ui';
import { EnquiryForm } from '../components/Quote';
import { FinalCTA } from '../components/Footer';

const partners = [
  { icon: GraduationCap, t: 'Educational Institutions', d: 'Admission ops, student services, LMS/portals and training & placement coordination for schools, colleges and institutes.', points: 'Institution partnership enquiry' },
  { icon: Briefcase, t: 'Businesses & Startups', d: 'Website/app builds, marketing, automation and dedicated BPO/BPS support teams.', points: 'Project / BPO partnership' },
  { icon: Store, t: 'Local Businesses & Centres', d: 'Digital presence, document services and walk-in customer assistance under the VidyaHelp service model.', points: 'Service-centre enquiry' },
];
export default function Partner() {
  return (
    <>
      <Seo title="Partner With Us" description="Partner with VidyaHelp Enterprises Solutions — institutions, businesses and local service partners across India." />
      <PageHero eyebrow="Partner With Us" title="Partner with VidyaHelp" desc="Build a wider service offering for your students, customers or clients — with one accountable, technology-driven partner." crumbs="Home / Partner With Us" />
      <section className="container-x py-16 sm:py-20">
        <SectionHead eyebrow="Partnership models" title={<>Ways to <span className="italic text-royal">work together</span></>} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {partners.map((p, i) => <Reveal key={p.t} delay={i * 90}><div className="card h-full p-7"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-accent"><p.icon size={22} /></span><h3 className="mt-4 font-display text-xl font-semibold text-navy">{p.t}</h3><p className="mt-2 text-sm leading-relaxed text-slate2/80">{p.d}</p><p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal"><Handshake size={14} /> {p.points}</p></div></Reveal>)}
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.25fr]">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-navy">Tell us about your organisation</h2>
            <p className="mt-3 leading-relaxed text-slate2/80">Share your type, location and what outcomes you are looking for. We reply with partnership options, requirements and next steps — no obligation.</p>
            <a href="/contact" className="btn-navy mt-6">Talk to Our Team <ArrowRight size={16} /></a>
          </Reveal>
          <Reveal delay={100}><div className="card p-7"><EnquiryForm presetCategory="Other" presetSubject="Partnership enquiry" submitLabel="Send Partnership Enquiry" /></div></Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
