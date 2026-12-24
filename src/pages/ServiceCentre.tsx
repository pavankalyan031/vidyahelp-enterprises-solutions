import { Link } from 'react-router-dom';
import { MousePointerClick, UploadCloud, Send, BadgeCheck, SearchCheck, PackageCheck, MessageCircle, Store, MonitorSmartphone, ShieldAlert, ArrowRight } from 'lucide-react';
import { Seo, Reveal, SectionHead, CheckList, Eyebrow } from '../components/ui';
import { divisions } from '../data/content';
import { EnquiryForm } from '../components/Quote';
import { FinalCTA } from '../components/Footer';
import { whatsappLink } from '../data/site';

const steps = [
  { icon: MousePointerClick, t: 'Select a Service', d: 'Printing, PDF, binding, applications, EPFO, resumes & more.' },
  { icon: UploadCloud, t: 'Upload Documents', d: 'PDF / JPG / PNG / DOC up to 10 MB — privately, with consent.' },
  { icon: Send, t: 'Submit Your Request', d: 'Send the form and we confirm receipt right away.' },
  { icon: BadgeCheck, t: 'Quote & Confirmation', d: 'Transparent price and timeline before work begins.' },
  { icon: SearchCheck, t: 'Track Your Request', d: 'We keep you updated on WhatsApp / call at each stage.' },
  { icon: PackageCheck, t: 'Collect or Receive', d: 'Pick up at the centre or receive digital files online.' },
];

export default function ServiceCentre() {
  const d = divisions.find((x) => x.id === 'service-centre')!;
  return (
    <>
      <Seo title="VidyaHelp Digital Service Centre" description="Printing & xerox, PDF & document services, binding, stationery, government & scholarship applications, EPFO assistance and professional services — your one-stop destination." />
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hero-grid-bg" /><div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl" />
        <div className="container-x relative py-8 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Home / Digital Service Centres</p>
          <span className="eyebrow mt-5 !text-accent"><span className="h-px w-8 bg-accent inline-block" /> VidyaHelp Digital Service Centre</span>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">Your One-Stop Destination for Digital, Documentation &amp; Professional Assistance.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">For students, job seekers, individuals, local businesses and working professionals — walk in, WhatsApp, or request online below.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/digital-service-centre/services" className="btn-accent">Browse Services &amp; Order <ArrowRight size={16} /></Link>
            <a href={whatsappLink('Hello VidyaHelp Digital Service Centre, I need assistance with: ')} target="_blank" rel="noreferrer" className="btn-ghost !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><MessageCircle size={16} /> WhatsApp Enquiry</a>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title={<>Simple, customer-friendly <span className="italic text-royal">workflow</span></>} desc="From selecting a service to collecting your documents — in six clear steps." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={(i % 3) * 80}><div className="card relative h-full p-7"><span className="absolute right-5 top-5 font-display text-4xl font-bold text-navy/10">{i + 1}</span><span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-accent"><s.icon size={22} /></span><h3 className="mt-4 font-display text-xl font-semibold text-navy">{s.t}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate2/80">{s.d}</p></div></Reveal>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[{ icon: MonitorSmartphone, t: 'Online requests', d: 'Browse services, set your options and prepare an order online.' }, { icon: Store, t: 'Walk-in centre', d: 'Visit during business hours — Mon–Sat 9–7.' }, { icon: MessageCircle, t: 'WhatsApp enquiries', d: 'Fast answers for prices & availability.' }].map((c) => (
              <Reveal key={c.t}><div className="flex items-start gap-3 rounded-3xl border border-navy/10 bg-white p-5 shadow-soft"><c.icon className="mt-0.5 shrink-0 text-royal" size={20} /><div><p className="font-display font-semibold text-navy">{c.t}</p><p className="text-sm text-slate2/75">{c.d}</p></div></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-16 sm:py-20">
        <SectionHead eyebrow="Service catalogue" title={<>Everything under <span className="italic text-royal">one roof</span></>} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {d.categories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 3) * 70}><div className="card h-full p-6"><h3 className="font-display text-lg font-semibold leading-snug text-navy">{cat.title}</h3><div className="mt-3"><CheckList items={cat.items} /></div></div></Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="flex items-start gap-4 rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-7">
            <ShieldAlert className="mt-1 shrink-0 text-amber-600" size={24} />
            <p className="text-sm leading-relaxed text-amber-900"><strong>Important — assistance, not approval:</strong> VidyaHelp provides application and documentation assistance only. We do not guarantee government approval or outcomes, and regulated services must be handled through appropriately qualified or authorised professionals. This website does not store Digital Service Centre order files; you choose whether to attach selected files in WhatsApp. Enquiry form attachments are sent only when a submission endpoint is configured. See our <Link to="/privacy-policy" className="font-semibold underline">Privacy Policy</Link>.</p>
          </div>
        </Reveal>
      </section>

      {/* Request a service */}
      <section id="request" className="scroll-mt-28 bg-mist py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <Eyebrow>Request a service</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">Describe your request — we&apos;ll help with next steps.</h2>
            <p className="mt-4 leading-relaxed text-slate2/85">Tell us what you need and we&apos;ll confirm the service, price and timing. Enquiry form attachments are delivered only if a submission endpoint has been configured. Digital Service Centre order files are selected locally and attached manually in WhatsApp. No online payment is taken on this website.</p>
            <CheckList items={['Quote confirmed before processing', 'Order files are not uploaded by this website', 'Attach files in WhatsApp only if you choose', 'Updates arranged on call / WhatsApp']} />
          </Reveal>
          <Reveal delay={100}><div className="card p-7 sm:p-8"><EnquiryForm showUpload presetCategory="Digital Service Centres" presetSubject="Digital Service Centre request" submitLabel="Submit Service Request" /></div></Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
