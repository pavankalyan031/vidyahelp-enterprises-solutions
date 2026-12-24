import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BadgeCheck, BookOpen, Clock3, FileText, MessageCircle,
  Printer, Scan, ShieldCheck, Sparkles, Store,
} from 'lucide-react';
import { Seo, Reveal, SectionHead } from '../components/ui';
import { FinalCTA } from '../components/Footer';
import { CustomerOrderFlow } from '../components/CustomerOrderFlow';
import { orderServices, type ServiceId } from '../data/digitalServices';
import { siteConfig, whatsappLink } from '../data/site';

const serviceIcons: Record<ServiceId, typeof Printer> = {
  printing: Printer,
  scanning: Scan,
  lamination: ShieldCheck,
  stationery: Store,
  'spiral-binding': BookOpen,
  'thermal-binding': FileText,
  passport: BadgeCheck,
  'job-applications': FileText,
  epfo: BadgeCheck,
};

export default function DigitalServicesOrder() {
  const [serviceId, setServiceId] = useState<ServiceId>('printing');

  const buildOrder = () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Seo
        title="Digital Service Centre — Online Services & Orders"
        description="Order printing, scanning, binding, lamination, stationery and document-assistance services online from VidyaHelp Digital Service Centre."
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-royal/35 blur-3xl" />
        <div className="container-x relative py-10 sm:py-14 lg:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60 sm:text-sm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-accent">Home</Link><span>/</span>
            <Link to="/digital-service-centre" className="hover:text-accent">Digital Service Centre</Link><span>/</span>
            <span className="text-white">Online services</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                <Sparkles size={14} /> VidyaHelp service desk
              </span>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">Document services, made simple to order.</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">Choose your files and print options, review an estimate, and send your request directly to our service team on WhatsApp.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={buildOrder} className="btn-accent">Build an order <ArrowRight size={16} /></button>
                <Link to="/digital-service-centre" className="btn-ghost !border-white/25 !bg-transparent !text-white hover:!border-accent hover:!text-accent">About the service centre</Link>
              </div>
              <p className="mt-5 text-xs text-white/55">Requests are accepted 24/7. We confirm the final price and payment method with you directly.</p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-lift backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">A clearer way to request</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">From file to finished service</h2>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent"><FileText size={23} /></span>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {['Choose files', 'Options', 'Send request'].map((step, index) => (
                  <div key={step} className="rounded-2xl border border-white/10 bg-navy/35 p-3 sm:p-4">
                    <span className="text-xs font-bold tracking-widest text-accent">0{index + 1}</span>
                    <p className="mt-2 text-xs font-semibold text-white/90 sm:text-sm">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-white/70">
                <ShieldCheck className="mt-0.5 shrink-0 text-accent" size={18} />
                <p>Files stay on your device. Attach them manually in WhatsApp after reviewing your request.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Services" title={<>Useful support for your <span className="italic text-royal">next task</span></>} desc="Choose a service below, then prepare a WhatsApp request. The final scope, timing and price are confirmed before processing." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {orderServices.map((service, index) => {
              const Icon = serviceIcons[service.id];
              return (
                <Reveal key={service.id} delay={(index % 3) * 50} className="h-full min-w-0">
                  <article className={`card flex h-full flex-col p-6 ${serviceId === service.id ? 'border-royal/40 shadow-lift' : ''}`}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-royal/10 text-royal"><Icon size={22} /></span>
                      <span className="rounded-full bg-mist px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate2/65">{service.tag}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-navy">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate2/75">{service.description}</p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy/10 pt-4">
                      <span className="text-sm font-semibold text-royal">{service.rateLabel}</span>
                      <button type="button" onClick={() => { setServiceId(service.id); buildOrder(); }} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-royal">Select <ArrowRight size={14} /></button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <SectionHead align="left" eyebrow="Indicative pricing" title={<>Clear starting rates, <span className="italic text-royal">before you order</span></>} desc="Estimates are for guidance only. We confirm the final price after reviewing your files and options." />
            <p className="mt-5 text-sm leading-relaxed text-slate2/70">Mini Xerox (photos), mixed-colour printing, special materials and some finishing services require a confirmed quote.</p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft">
            {[
              ['Black & white printing / photocopy', 'From ₹2 per A4 page'],
              ['Colour printing', 'From ₹5 per A4 page'],
              ['A3 printing', 'Estimated at 5× A4 rate'],
              ['Scanning', 'From ₹5 per page'],
              ['Lamination', 'From ₹40 per item'],
              ['Spiral binding', 'From ₹20 per set'],
            ].map(([label, price], index) => (
              <div key={label} className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 ${index > 0 ? 'border-t border-navy/5' : ''}`}>
                <span className="text-sm font-medium text-slate2/80">{label}</span>
                <span className="text-sm font-semibold text-navy sm:text-right">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-x">
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-soft sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">Our 5 core services</p>
            <div className="mt-4 grid gap-3 text-sm text-slate2/75 sm:grid-cols-2 lg:grid-cols-3">
              <p><span className="font-semibold text-navy">1. Xerox</span> · Colour &amp; black and white</p>
              <p><span className="font-semibold text-navy">2. Lamination</span></p>
              <p><span className="font-semibold text-navy">3. Stationery</span> · Files, pens and pads</p>
              <p><span className="font-semibold text-navy">4. Spiral binding</span></p>
              <p><span className="font-semibold text-navy">5. Thermal binding</span> · Book-finish reports</p>
            </div>
            <p className="mt-5 border-t border-navy/10 pt-4 text-xs leading-relaxed text-slate2/60">Need extra stationery or assisted online services such as job applications or EPFO support? Add the details to your order notes or contact us on WhatsApp.</p>
          </div>
        </div>
      </section>

      <CustomerOrderFlow
        selectedServiceId={serviceId}
        onServiceChange={setServiceId}
      />

      <section className="bg-white pb-16">
        <div className="container-x">
          <div className="rounded-3xl border border-navy/10 bg-gradient-to-r from-navy to-royal p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Need a person to help?</p>
                <h2 className="mt-2 font-display text-2xl font-semibold">Ask our service team before you order.</h2>
                <p className="mt-2 text-sm text-white/70">We can clarify a file format, an application step or a finishing option.</p>
                <p className="mt-3 flex items-center gap-2 text-xs text-white/55"><Clock3 size={14} />{siteConfig.hours}</p>
              </div>
              <a href={whatsappLink('Hello VidyaHelp, I have a question about Digital Service Centre services.')} target="_blank" rel="noreferrer" className="btn-ghost shrink-0 !border-white/25 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><MessageCircle size={16} /> Message us</a>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
