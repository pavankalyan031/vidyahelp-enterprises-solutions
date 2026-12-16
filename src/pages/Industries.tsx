import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo, Reveal, SectionHead, PageHero } from '../components/ui';
import { industries } from '../data/content';
import { FinalCTA } from '../components/Footer';
import { IndustryPhoto } from '../components/IndustryPhotos';

export default function Industries() {
  return (
    <>
      <Seo title="Industries We Serve" description="VidyaHelp serves education, healthcare, retail, e-commerce, manufacturing, real estate, hospitality, startups and corporate businesses with customised services." />
      <PageHero eyebrow="Industries" title="Industries We Serve" desc="Customised services based on each industry's workflows, compliance needs and scale — from a single centre to a dedicated support team." crumbs="Home / Industries" />
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 3) * 80}>
              <article className="card group h-full p-7">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-accent group-hover:bg-royal group-hover:text-white overflow-hidden relative ring-2 ring-royal/20 group-hover:ring-royal transition-all duration-300">
                  <div className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-white/10">
                    <IndustryPhoto industry={ind.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-navy">{ind.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate2/80">{ind.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">{ind.points.map((p) => <span key={p} className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy">{p}</span>)}</div>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">Discuss your needs <ArrowRight size={15} /></Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12"><p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-slate2/75">Don&apos;t see your sector? Our divisions are deliberately generalist — education operations, digital builds and BPS processes adapt to most industries. <Link to="/contact" className="font-semibold text-royal underline">Talk to our team</Link> about your workflow.</p></Reveal>
      </section>
      <FinalCTA />
    </>
  );
}
