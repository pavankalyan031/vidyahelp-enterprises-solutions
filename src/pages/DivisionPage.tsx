import type { Division } from '../data/content';
import { Seo, Reveal, PageHero, SectionHead, CheckList } from '../components/ui';
import { EnquiryForm } from '../components/Quote';
import { useQuote } from '../components/Quote';
import { FinalCTA } from '../components/Footer';
import { ArrowRight, ShieldAlert, Workflow, FileText, Rocket } from 'lucide-react';

const extras: Record<string, React.ReactNode> = {
  education: (
    <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-900">
      <strong>Please note:</strong> VidyaHelp provides training and application assistance. We do not claim to award accredited degrees or certificates unless a specific program is delivered with the required authorisation — ask our team which programs include certification.
    </div>
  ),
  'digital-it': (
    <div className="grid gap-6 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-2">
      <div>
        <h3 className="flex items-center gap-2 font-display text-3xl font-semibold"><Rocket className="text-accent" /> From Business Idea to Digital Business</h3>
        <p className="mt-3 leading-relaxed text-white/80">A traditional business doesn&apos;t need to “become a tech company” — it needs a clear digital foundation: a credible website, a recognisable identity, a way to capture enquiries, and simple automation for follow-ups.</p>
      </div>
      <CheckList dark items={['Business website + Google presence', 'Logo, social creatives & brand identity', 'Lead capture forms, WhatsApp & CRM', 'SEO + ads to be found locally', 'Automation for enquiries & reminders', 'Ongoing maintenance & support']} />
    </div>
  ),
  bpo: (
    <div className="grid gap-6 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-2">
      <div>
        <h3 className="flex items-center gap-2 font-display text-3xl font-semibold"><Workflow className="text-accent" /> Outsource Operations. Focus on Growth.</h3>
        <p className="mt-3 leading-relaxed text-white/80">Hand routine, repetitive operations to a structured, technology-enabled team — while your core team focuses on customers and growth.</p>
      </div>
      <div className="space-y-3">
        {[['Monthly contracts', 'Dedicated hours & predictable SLAs for ongoing operations.'], ['Project-based engagement', 'Fixed-scope work: data cleaning, digitisation, listing, campaigns.'], ['Dedicated support teams', 'A named team trained on your process, tools and quality standards.']].map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-white/10 p-4"><p className="font-semibold">{t}</p><p className="mt-0.5 text-sm text-white/75">{d}</p></div>
        ))}
      </div>
    </div>
  ),
};

export default function DivisionPage({ division, seoDesc }: { division: Division; seoDesc: string }) {
  const { openQuote } = useQuote();
  const Icon = division.icon;
  const isProfessional = division.categories.length === 1 && division.categories[0].items.length <= 9;
  return (
    <>
      <Seo title={division.name} description={seoDesc} />
      <PageHero eyebrow={division.name} title={division.tagline} desc={division.description} crumbs={`Home / ${division.name}`} />
      <section className="container-x py-14 sm:py-20">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-accent"><Icon size={26} /></span>
          <div className="flex flex-wrap gap-2">{division.highlights.map((h) => <span key={h} className="rounded-full bg-mist px-4 py-1.5 text-sm font-semibold text-navy">{h}</span>)}</div>
          <button onClick={() => openQuote(division.name)} className="btn-primary ml-auto">Request a Quote <ArrowRight size={16} /></button>
        </div>

        {isProfessional ? (
          <>
            <SectionHead align="left" eyebrow="Services" title="Individual service cards" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {division.categories[0].items.map((s, i) => (
                <Reveal key={s} delay={(i % 3) * 80}><div className="card h-full p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-light text-royal"><FileText size={20} /></span><h3 className="mt-3 font-display text-lg font-semibold text-navy">{s}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate2/75">Delivered to a polished, professional standard with clear turnaround confirmed before we begin.</p><button onClick={() => openQuote(s)} className="mt-4 text-sm font-semibold text-royal hover:underline">Enquire →</button></div></Reveal>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <SectionHead align="left" eyebrow="Service catalogue" title={`Explore ${division.name}`} />
              {division.categories.map((cat, ci) => (
                <Reveal key={cat.title} delay={Math.min(ci, 3) * 60}>
                  <div className="card p-7">
                    <h3 className="font-display text-2xl font-semibold text-navy">{cat.title}</h3>
                    <div className="mt-4 grid gap-x-8 sm:grid-cols-2"><CheckList items={cat.items} /></div>
                  </div>
                </Reveal>
              ))}
              {extras[division.id]}
              {division.id === 'education' && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Reveal><div className="card h-full p-6"><h3 className="font-display text-xl font-semibold text-navy">Student Registration</h3><p className="mt-2 text-sm text-slate2/80">New student? Start with guidance + registration assistance for your course or application.</p><button onClick={() => openQuote('Student Registration')} className="btn-primary mt-4 !px-5 !py-2.5">Register / Enquire</button></div></Reveal>
                  <Reveal delay={80}><div className="card h-full p-6"><h3 className="font-display text-xl font-semibold text-navy">Institution Partnership</h3><p className="mt-2 text-sm text-slate2/80">Schools & colleges: admission ops, portals, LMS and digital transformation.</p><a href="/partner" className="btn-navy mt-4 !px-5 !py-2.5">Partner With Us</a></div></Reveal>
                </div>
              )}
              {division.id === 'digital-it' && (
                <div className="flex flex-wrap gap-3">
                  <a href="/portfolio" className="btn-navy">View Portfolio Showcase</a>
                  <button onClick={() => openQuote('Project Consultation')} className="btn-ghost">Book Project Consultation</button>
                </div>
              )}
              {division.id === 'bpo' && (
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => openQuote('BPO Proposal Request')} className="btn-primary">Request BPO Proposal</button>
                  <button onClick={() => openQuote('Discuss BPO Requirements')} className="btn-ghost">Discuss Your Requirements</button>
                </div>
              )}
            </div>
            <Reveal delay={100} className="lg:sticky lg:top-32 h-fit">
              <div className="card p-7">
                <h3 className="font-display text-2xl font-semibold text-navy">Service Enquiry</h3>
                <p className="mb-5 mt-1 text-sm text-slate2/70">Replies within one working day. No payment on this website.</p>
                <EnquiryForm compact presetCategory={division.id === 'bpo' ? 'BPO & BPS Services' : division.id === 'education' ? 'Education & Academy' : division.id === 'digital-it' ? 'Digital & IT Solutions' : 'Digital Service Centres'} presetSubject={`${division.name} enquiry`} />
              </div>
            </Reveal>
          </div>
        )}
        {isProfessional && (
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <Reveal><div className="flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-900"><ShieldAlert className="mt-0.5 shrink-0" size={20} /><span><strong>Honest scope:</strong> Professional documentation and coordination services. Regulated matters (legal, tax, medical) are handled only through appropriately qualified or authorised professionals.</span></div></Reveal>
            <Reveal delay={80}><div className="card p-7"><h3 className="font-display text-2xl font-semibold text-navy">Request a professional service</h3><p className="mb-5 mt-1 text-sm text-slate2/70">Tell us the document or support you need.</p><EnquiryForm compact presetCategory="Professional Services" submitLabel="Request Service" /></div></Reveal>
          </div>
        )}
      </section>
      <FinalCTA />
    </>
  );
}
