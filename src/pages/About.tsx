import { Link } from 'react-router-dom';
import { Eye, Target, Heart, Compass } from 'lucide-react';
import { Seo, Reveal, SectionHead, Eyebrow, CheckList } from '../components/ui';
import { divisions } from '../data/content';
import { FinalCTA } from '../components/Footer';

const values = [
  { icon: Heart, t: 'Customer First', d: 'Helpful, honest guidance — we recommend what you actually need, not the biggest package.' },
  { icon: Compass, t: 'Integrity', d: 'Clear scope, clear pricing, no guaranteed outcomes we cannot control.' },
  { icon: Eye, t: 'Accessibility', d: 'Essential services made simple for students, families, professionals and small businesses.' },
  { icon: Target, t: 'Excellence', d: 'Polished documents, reliable processes and consistent follow-through.' },
];
export default function About() {
  return (
    <>
      <Seo title="About Us" description="VidyaHelp Enterprises Solutions was envisioned to bridge the gap between education, technology and business services. Meet our story, vision, mission and values." />
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hero-grid-bg" /><div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-royal/30 blur-3xl" />
        <div className="container-x relative py-8 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Home / About Us</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Bridging education, technology &amp; business services.</h1>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold text-navy">Why VidyaHelp exists</h2>
            <p className="mt-5 leading-relaxed text-slate2/85">VidyaHelp Enterprises Solutions was envisioned to bridge the gap between education, technology and business services.</p>
            <p className="mt-3 leading-relaxed text-slate2/85">Our goal is to provide individuals, students, educational institutions and businesses with reliable solutions through a unified service ecosystem.</p>
            <p className="mt-3 leading-relaxed text-slate2/85">From supporting students and educational institutions to helping businesses establish their digital presence and manage operations, we aim to make essential services more accessible, efficient and technology-driven.</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal><div className="card h-full p-7"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal-light text-royal"><Eye size={22} /></span><h3 className="mt-4 font-display text-xl font-semibold text-navy">Our Vision</h3><p className="mt-2 text-sm leading-relaxed text-slate2/80">To become a trusted multi-service organization empowering individuals, institutions and businesses through education, technology and professional services.</p></div></Reveal>
            <Reveal delay={90}><div className="card h-full p-7"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-accent"><Target size={22} /></span><h3 className="mt-4 font-display text-xl font-semibold text-navy">Our Mission</h3><p className="mt-2 text-sm leading-relaxed text-slate2/80">To deliver accessible, reliable and innovative services that help people learn, organizations grow and businesses transform.</p></div></Reveal>
            <Reveal className="sm:col-span-2"><div className="rounded-3xl bg-navy p-7 text-white"><h3 className="font-display text-xl font-semibold">What we do, every day</h3><div className="mt-4 grid gap-x-8 sm:grid-cols-2"><CheckList dark items={['Guide students & train professionals', 'Build websites, apps & software', 'Run BPO/BPS operations for businesses', 'Serve walk-in customers at digital service centres']} /></div></div></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Our values" title={<>Values that guide <span className="italic text-royal">every engagement</span></>} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => <Reveal key={v.t} delay={i * 80}><div className="card h-full p-6"><v.icon className="text-royal" size={24} /><h3 className="mt-3 font-display text-lg font-semibold text-navy">{v.t}</h3><p className="mt-2 text-sm leading-relaxed text-slate2/80">{v.d}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <SectionHead eyebrow="Structure" title="Our four business divisions" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {divisions.slice(0, 4).map((d) => (
            <Reveal key={d.id}><Link to={d.path} className="card group flex h-full items-start gap-4 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-accent group-hover:bg-royal group-hover:text-white"><d.icon size={22} /></span>
              <span><span className="font-display text-xl font-semibold text-navy group-hover:text-royal">{d.name}</span><span className="mt-1 block text-sm leading-relaxed text-slate2/75">{d.description}</span></span>
            </Link></Reveal>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
