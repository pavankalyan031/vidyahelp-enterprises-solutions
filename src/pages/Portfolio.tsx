import { useMemo, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { Seo, Reveal, PageHero } from '../components/ui';
import { demoProjects, portfolioCategories, type PortfolioCategory } from '../data/content';
import { useQuote } from '../components/Quote';
import { FinalCTA } from '../components/Footer';
import { portfolioMockups } from '../components/PortfolioImages';

export default function Portfolio() {
  const [cat, setCat] = useState<'All' | PortfolioCategory>('All');
  const { openQuote } = useQuote();
  const list = useMemo(() => (cat === 'All' ? demoProjects : demoProjects.filter((p) => p.category === cat)), [cat]);
  return (
    <>
      <Seo title="Our Portfolio / Projects" description="VidyaHelp portfolio — websites, mobile apps, software, branding, digital marketing, automation and educational project concepts." />
      <PageHero eyebrow="Portfolio" title="Our Work & Project Concepts" desc="A filterable showcase of what we build. Every item below is clearly labelled as a demo concept until verified client work is published — no invented clients." crumbs="Home / Portfolio" />
      <section className="container-x py-14 sm:py-20">
        <Reveal>
          <div className="flex items-start gap-3 rounded-2xl border border-royal/20 bg-royal-light p-5 text-sm leading-relaxed text-navy">
            <Info className="mt-0.5 shrink-0 text-royal" size={18} />
            <p><strong>Demo placeholders:</strong> These cards illustrate capabilities, formats and technologies. We never present demo work as completed client projects. Ask us for a tailored sample or concept for your business.</p>
          </div>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {(['All', ...portfolioCategories] as const).map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-navy text-white shadow-soft' : 'bg-mist text-navy hover:bg-royal-light hover:text-royal'}`}>{c}</button>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate2/65">Showing {list.length} project{list.length !== 1 ? 's' : ''}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => {
            const Mockup = portfolioMockups[p.title];
            return (
              <Reveal key={p.title} delay={(i % 3) * 70}>
                <article className="card group h-full overflow-hidden">
                  <div className="relative h-48 bg-white overflow-hidden">
                    {Mockup && <Mockup className="w-full h-full object-cover" />}
                    <span className="absolute top-3 left-3 w-fit rounded-full bg-navy/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur text-white">{p.demo} · {p.category}</span>
                  </div>
                  <div className="p-6">
                    <p className="font-display text-xl font-semibold leading-tight text-navy">{p.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate2/80">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold text-navy">{t}</span>)}</div>
                    <button onClick={() => openQuote(`Project like: ${p.title}`)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:gap-2.5 transition-all">I Want Something Like This <ArrowRight size={15} /></button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        {list.length === 0 && <p className="mt-10 text-center text-slate2/70">No projects in this category yet — demo concepts are being added.</p>}
      </section>
      <FinalCTA />
    </>
  );
}
