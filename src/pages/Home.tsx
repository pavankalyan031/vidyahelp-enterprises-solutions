import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers, HeartHandshake, Cpu, BadgeCheck, Shuffle, Handshake, Search, PenTool, Rocket, LifeBuoy, Building2, GraduationCap, ShoppingBag, HeartPulse, Store, Landmark, UserCheck, Quote } from 'lucide-react';
import { Seo, Reveal, SectionHead, Eyebrow, CheckList, ArrowLink, FaqAccordion } from '../components/ui';
import { divisions, demoProjects, faqs } from '../data/content';
import { useQuote } from '../components/Quote';
import { FinalCTA } from '../components/Footer';
import { portfolioMockups } from '../components/PortfolioImages';

const why = [
  { icon: Layers, t: 'Multiple services, one organisation', d: 'Education, technology, BPO and document services under one roof — fewer vendors, simpler accountability.' },
  { icon: HeartHandshake, t: 'Customer-focused approach', d: 'We start with your outcome, then recommend the simplest reliable way to achieve it.' },
  { icon: Cpu, t: 'Technology-driven solutions', d: 'Modern tools, automation and clean processes — from WhatsApp automation to MIS dashboards.' },
  { icon: BadgeCheck, t: 'Professional support', d: 'Structured delivery, clear communication and follow-through after launch.' },
  { icon: Shuffle, t: 'Flexible service models', d: 'Monthly, project-based or dedicated-team engagements scaled to your budget and volume.' },
  { icon: Handshake, t: 'Long-term partnerships', d: 'We grow with our clients — students, institutions and businesses return for more.' },
];
const process = [
  { icon: Search, t: 'Understand Your Requirements', d: 'A short discovery call or form to understand goals, users and constraints.' },
  { icon: PenTool, t: 'Plan the Right Solution', d: 'A clear plan with scope, timeline and transparent pricing before we begin.' },
  { icon: Rocket, t: 'Deliver the Services', d: 'Structured execution with milestones and regular updates.' },
  { icon: LifeBuoy, t: 'Provide Ongoing Support', d: 'Maintenance, reporting and support so results keep compounding.' },
];
const homeIndustries = [
  { icon: GraduationCap, t: 'Educational Institutions' }, { icon: Building2, t: 'Schools & Colleges' },
  { icon: Sparkles, t: 'Startups' }, { icon: Store, t: 'Small & Medium Businesses' },
  { icon: ShoppingBag, t: 'Retail & E-commerce' }, { icon: HeartPulse, t: 'Healthcare & Clinics' },
  { icon: Landmark, t: 'Corporate Organisations' }, { icon: UserCheck, t: 'Individual Professionals' },
];

export default function Home() {
  const { openQuote } = useQuote();
  return (
    <>
      <Seo title="VidyaHelp Enterprises Solutions - Empowering Education. Enabling Businesses." description="VidyaHelp Enterprises Solutions | education & academy, digital & IT solutions, BPO/BPS and digital service centres for students, institutions and businesses across India." />

      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-royal/35 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 py-8 sm:py-16 lg:grid-cols-2">
          <div>
            <span className="eyebrow !text-accent"><span className="h-px w-8 bg-accent inline-block" /> VidyaHelp Enterprises Solutions</span>
            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.2rem]">
              Empowering <span className="italic text-accent">Education.</span><br />Enabling <span className="italic text-royal" style={{ color: '#7DB4FF' }}>Businesses.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">Your trusted partner for educational services, professional training, digital transformation, technology solutions and business process outsourcing.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/digital-it" className="btn-accent">Explore Our Services <ArrowRight size={16} /></Link>
              <button onClick={() => openQuote()} className="btn-primary">Get a Free Consultation</button>
              <Link to="/partner" className="btn-ghost !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent">Partner With Us</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-accent" /> 4 divisions, one organisation</span>
              <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-accent" /> Students to enterprises</span>
              <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-accent" /> Serving across India</span>
            </div>
          </div>

          {/* Hero visual — abstract dashboard illustration */}
          <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
            <div className="floaty rounded-[2rem] border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-base font-semibold">VidyaHelp Digital Service Centre</p>
                <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-navy">OPEN</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-left">
                {divisions.slice(0, 4).map((d) => (
                  <div key={d.id} className="rounded-2xl bg-white/10 p-4">
                    <d.icon size={22} className="text-accent" />
                    <p className="mt-2 text-sm font-semibold leading-tight">{d.name}</p>
                    <p className="mt-1 text-[11px] leading-snug text-white/65">{d.highlights.slice(0, 2).join(' · ')}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-white p-4 text-navy">
                <div className="flex items-center justify-between text-xs font-semibold"><span>New service request</span><span className="text-emerald-600">● In progress</span></div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full w-3/4 rounded-full bg-gradient-to-r from-royal to-accent" /></div>
                <p className="mt-2 text-[11px] text-slate2/60">Quote sent → Documents received → Delivery</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-lift sm:-left-8">
              <p className="text-[11px] font-bold uppercase tracking-wider text-royal">One-stop destination</p>
              <p className="font-display text-sm font-semibold">Print · Apply · Build · Learn</p>
            </div>
          </div>
        </div>
      </section>

      {/* marquee */}
      <div className="overflow-hidden border-b border-navy/10 bg-mist py-3.5" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm font-semibold text-navy/70">
          {[...Array(2)].map((_, i) => <span key={i} className="flex gap-10">{['Education & Academy', 'Websites & Apps', 'BPO & BPS', 'Printing & Xerox', 'Digital Marketing', 'AI Automation', 'Scholarship Assistance', 'Student Services'].map((s) => <span key={s} className="flex items-center gap-10">{s}<span className="text-accent">✦</span></span>)}</span>)}
        </div>
      </div>

      {/* Intro */}
      <section className="container-x py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">One organisation for learning, technology and everyday business services.</h2>
            <p className="mt-5 leading-relaxed text-slate2/85">VidyaHelp Enterprises Solutions is a multi-service company designed to help students, educational institutions, individuals, startups and established businesses — through education services, technology solutions, digital transformation, business process outsourcing and professional assistance.</p>
            <p className="mt-3 leading-relaxed text-slate2/85">From a student&apos;s admission application to a company&apos;s website, support team and monthly reports, essential services become more accessible, efficient and technology-driven.</p>
            <div className="mt-7"><ArrowLink to="/about">Learn more about VidyaHelp</ArrowLink></div>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              {[['4', 'Business divisions'], ['1', 'Trusted point of contact'], ['360°', 'Student-to-enterprise support'], ['Pan-India', 'Remote-first delivery']].map(([n, l]) => (
                <div key={l} className="card p-6 text-center"><p className="font-display text-3xl font-bold text-navy">{n}</p><p className="mt-1 text-sm text-slate2/70">{l}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four divisions */}
      <section className="bg-mist light-grid-bg py-16 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="What we do" title={<>Our four business <span className="italic text-royal">divisions</span></>} desc="Four specialist divisions, one accountable team. Start wherever you are — a course, a website, a support team or a single document." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {divisions.slice(0, 4).map((d, i) => (
              <Reveal key={d.id} delay={i * 90}>
                <article className="card group h-full p-7 sm:p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-accent transition group-hover:bg-royal group-hover:text-white"><d.icon size={26} /></span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-navy">{d.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate2/80">{d.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{d.highlights.map((h) => <span key={h} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy">{h}</span>)}</div>
                  <div className="mt-6"><ArrowLink to={d.path}>Explore More</ArrowLink></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="container-x py-16 sm:py-24">
        <SectionHead eyebrow="Why VidyaHelp" title={<>Why organisations &amp; individuals <span className="italic text-royal">choose us</span></>} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <Reveal key={w.t} delay={(i % 3) * 90}>
              <div className="card h-full p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal-light text-royal"><w.icon size={22} /></span>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate2/80">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Industries strip */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Industries we serve" title="Built for the sectors you work in" desc="Customised services based on each industry's workflows, compliance needs and scale." />
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {homeIndustries.map((x, i) => (
              <Reveal key={x.t} delay={(i % 4) * 70}>
                <Link to="/industries" className="card flex h-full items-center gap-3 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-accent"><x.icon size={20} /></span>
                  <span className="min-w-0 text-sm font-semibold leading-snug text-navy">{x.t}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-x py-16 sm:py-24">
        <SectionHead eyebrow="How we work" title={<>A simple, transparent <span className="italic text-royal">working process</span></>} />
        <div className="relative mt-12 grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden border-t-2 border-dashed border-royal/25 md:block" aria-hidden="true" />
          {process.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}>
              <div className="relative text-center">
                <span className="relative z-10 mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-mist bg-navy text-accent shadow-soft"><p.icon size={28} /></span>
                <span className="mt-3 inline-block rounded-full bg-royal px-3 py-0.5 text-[11px] font-bold text-white">STEP {i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-navy">{p.t}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate2/75">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured portfolio */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead align="left" eyebrow="Our work" title={<>Featured concepts &amp; <span className="italic text-royal">portfolio</span></>} desc="Clearly-labelled demo concepts until client work is ready to publish." />
            <Reveal><ArrowLink to="/portfolio">View Full Portfolio</ArrowLink></Reveal>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {demoProjects.slice(0, 3).map((p, i) => {
              const Mockup = portfolioMockups[p.title];
              return (
                <Reveal key={p.title} delay={i * 90}>
                  <article className="card group h-full overflow-hidden">
                    <div className="relative h-48 bg-white overflow-hidden">
                      {Mockup && <Mockup className="w-full h-full object-cover" />}
                      <span className="absolute top-3 left-3 w-fit rounded-full bg-navy/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur text-white">{p.demo} · {p.category}</span>
                    </div>
                    <div className="p-6">
                      <p className="font-display text-xl font-semibold leading-tight text-navy">{p.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate2/80">{p.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold text-navy">{t}</span>)}</div>
                      <div className="mt-5"><ArrowLink to="/portfolio">View Project</ArrowLink></div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="container-x py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Eyebrow>Customer voices</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">What our customers will say — <span className="italic text-royal">honestly, in their own words.</span></h2>
            <p className="mt-4 leading-relaxed text-slate2/80">We are building long-term relationships first. Until verified customer testimonials are collected and approved for publication, this section intentionally contains sample placeholders — no invented clients or reviews.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2].map((n) => (
              <Reveal key={n} delay={n * 90}>
                <figure className="card h-full border-dashed p-6">
                  <Quote className="text-royal/40" size={26} />
                  <blockquote className="mt-3 text-sm leading-relaxed text-slate2/70">[ Sample testimonial placeholder — publish only with real, approved customer quotes. ]</blockquote>
                  <figcaption className="mt-4 text-xs font-bold uppercase tracking-wider text-navy/60">Customer Name · Organisation · Verified quote pending</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-4xl">
          <SectionHead eyebrow="FAQ" title="Common questions" />
          <Reveal className="mt-8"><FaqAccordion items={faqs.slice(0, 4)} /></Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
