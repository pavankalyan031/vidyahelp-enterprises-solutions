import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/* SEO: sets title + meta description + OG per route (SPA-friendly). */
export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | VidyaHelp Enterprises Solutions`;
    const set = (sel: string, attr: string, val: string) => {
      let el = document.head.querySelector(sel) as HTMLElement | null;
      if (!el) { el = document.createElement(sel.includes('property') ? 'meta' : 'meta'); el.setAttribute(attr, sel.replace(/.*name=|.*property=/, '').replace(/"$/,'')); document.head.appendChild(el); }
      if (sel.includes('name=')) el.setAttribute('content', val); else el.setAttribute('content', val);
    };
    set('meta[name="description"]', 'name', description);
    set('meta[property="og:title"]', 'property', document.title);
    set('meta[property="og:description"]', 'property', description);
  }, [title, description]);
  return null;
}

/* Scroll-reveal wrapper */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('is-visible'); io.disconnect(); } }, { threshold: 0, rootMargin: '120px 0px 120px 0px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${Math.min(delay, 100)}ms` }}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow"><span className="h-px w-8 bg-accent inline-block" />{children}</span>;
}

export function SectionHead({ eyebrow, title, desc, align = 'center' }: { eyebrow: string; title: ReactNode; desc?: string; align?: 'center' | 'left' }) {
  const centered = align === 'center';
  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {centered ? <div className="flex justify-center"><Eyebrow>{eyebrow}</Eyebrow></div> : <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-navy sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-slate2/80 sm:text-lg">{desc}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, desc, crumbs }: { eyebrow: string; title: string; desc: string; crumbs: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 hero-grid-bg" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-royal/30 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x relative py-8 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{crumbs}</p>
        <span className="eyebrow mt-5 text-accent"><span className="h-px w-8 bg-accent inline-block" />{eyebrow}</span>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{desc}</p>
      </div>
    </section>
  );
}

export function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className={`flex items-start gap-2.5 text-sm leading-relaxed ${dark ? 'text-white/85' : 'text-slate2/85'}`}>
          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" size={18} />{i}
        </li>
      ))}
    </ul>
  );
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-royal-dark">{children}<ArrowRight size={16} className="transition group-hover:translate-x-1" /></Link>;
}

/* FAQ accordion */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-white shadow-soft">
      {items.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
            <span className="font-display text-lg font-semibold text-navy">{f.q}</span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-royal transition ${open === i ? 'rotate-45 bg-royal text-white' : ''}`}>+</span>
          </button>
          {open === i && <p className="px-6 pb-6 text-sm leading-relaxed text-slate2/80">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
