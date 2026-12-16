import { ArrowDown, ArrowRight, BadgeCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuote } from './Quote';
import { whatsappLink } from '../data/site';

type EducationServiceHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  service: string;
  highlights: string[];
  metric: string;
  metricLabel: string;
  exploreHref: string;
  whatsappMessage: string;
};

export function EducationServiceHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imageCaption,
  service,
  highlights,
  metric,
  metricLabel,
  exploreHref,
  whatsappMessage,
}: EducationServiceHeroProps) {
  const { openQuote } = useQuote();

  return (
    <section className="relative isolate overflow-hidden bg-[#F7F6F2]">
      <div className="light-grid-bg absolute inset-0 opacity-50" />
      <div className="absolute -left-40 top-12 h-96 w-96 rounded-full bg-royal/10 blur-3xl" />
      <div className="container-x relative grid items-center gap-8 py-8 md:grid-cols-[1.02fr_.98fr] md:gap-10 md:py-10 lg:gap-16 lg:py-12">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-9 flex items-center gap-2 text-xs font-medium text-slate2/55">
            <Link to="/" className="transition hover:text-royal">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/education" className="transition hover:text-royal">Education</Link>
            <span aria-hidden="true">/</span>
            <span className="text-navy">{eyebrow}</span>
          </nav>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-royal/15 bg-white/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.17em] text-royal shadow-sm">
            <Sparkles size={14} className="text-accent" />
            {eyebrow}
          </div>
          <h1 className="max-w-2xl font-display text-[2.8rem] font-semibold leading-[1.02] tracking-[-0.035em] text-navy sm:text-6xl lg:text-[4.25rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate2/75 sm:text-lg sm:leading-8">
            {description}
          </p>

          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2.5 text-sm font-medium text-navy/80">
                <BadgeCheck size={17} className="shrink-0 text-royal" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => openQuote(service)} className="btn-primary !px-6 !py-3.5">
              Talk to an advisor <ArrowRight size={17} />
            </button>
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost !border-navy/10 !bg-white/80 !px-6 !py-3.5"
            >
              Message us on WhatsApp
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 text-xs leading-relaxed text-slate2/60">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-royal shadow-sm">
              <BadgeCheck size={17} />
            </span>
            Personal guidance, clear next steps, and support at your pace.
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] md:ml-auto">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-accent/50 sm:-right-7 sm:-top-7 sm:h-32 sm:w-32" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_90px_-35px_rgba(16,42,67,.48)] sm:rounded-[2.5rem]">
            <img src={image} alt={imageAlt} className="h-[390px] w-full object-cover sm:h-[500px] lg:h-[540px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/5 to-transparent" />
            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-navy/35 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md sm:left-7 sm:top-7">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Thoughtful support for your next step
            </div>
            <Link
              to={exploreHref}
              aria-label="Explore service options"
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy transition hover:bg-accent hover:text-white sm:right-7 sm:top-7"
            >
              <ArrowDown size={20} />
            </Link>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 text-white sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">The VidyaHelp approach</p>
                <p className="mt-2 max-w-xs font-display text-2xl font-medium leading-tight sm:text-3xl">{imageCaption}</p>
              </div>
            </div>
          </div>

          <div className="absolute right-4 top-24 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-lift backdrop-blur sm:-right-5 sm:top-28 sm:p-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-light text-royal">
              <Sparkles size={20} />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-none text-navy">{metric}</span>
              <span className="mt-1 block text-[11px] font-medium text-slate2/60">{metricLabel}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
