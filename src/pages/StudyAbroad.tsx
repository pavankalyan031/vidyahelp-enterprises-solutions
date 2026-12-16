import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, GraduationCap, Briefcase, DollarSign, TrendingUp, ArrowRight, CheckCircle2, Star, MapPin, Shield, Plane, Award, Users, BookOpen, ExternalLink } from 'lucide-react';
import { Seo, Reveal, SectionHead } from '../components/ui';
import { EducationServiceHero } from '../components/EducationServiceHero';
import { studyAbroadDestinations, getStudyAbroadBySlug, StudyAbroadDestination } from '../data/education-services';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

export default function StudyAbroad() {
  const { openQuote } = useQuote();
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const countries = [...new Set(studyAbroadDestinations.map(d => d.name))];

  const filtered = studyAbroadDestinations.filter(d => {
    if (filter !== 'all' && d.name !== filter) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.popularCourses.some(c => c.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  return (
    <>
      <Seo title="Study Abroad Guidance" description="Expert study abroad counselling for USA, UK, Canada, Australia, Germany, Ireland. Free guidance on university selection, applications, visas, scholarships." />
      <EducationServiceHero
        eyebrow="Study abroad"
        title="A world of possibility. A plan that feels like yours."
        description="Turn your ambition into a considered study plan. Explore destinations, compare your options, and get practical guidance from your first question to your departure."
        image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=1500&fit=crop"
        imageAlt="University students walking together across campus"
        imageCaption="Your next chapter starts with a conversation."
        service="Study Abroad Counselling"
        highlights={['Destination and course guidance', 'Application and document support', 'Visa preparation guidance', 'Pre-departure planning']}
        metric={`${studyAbroadDestinations.length} destinations`}
        metricLabel="to begin exploring"
        exploreHref="#destinations"
        whatsappMessage="Hello VidyaHelp, I want to explore study abroad options. Please guide me with destinations, courses, and applications."
      />

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Why VidyaHelp" title="Your Gateway to Global Education" desc="We don't just process applications. We build careers. From profile evaluation to landing your dream job abroad, our counsellors walk every step with you." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard icon={<GraduationCap />} title="Profile Evaluation" desc="Comprehensive academic & career profiling to match you with perfect-fit universities." />
              <FeatureCard icon={<BookOpen />} title="University Shortlisting" desc="Data-driven shortlisting from 1000+ partner universities across 6 countries." />
              <FeatureCard icon={<Shield />} title="Application & SOP" desc="Expert guidance on applications, SOPs, LORs, essays - crafted for admission success." />
              <FeatureCard icon={<Plane />} title="Visa & Pre-Departure" desc="Mock interviews, document prep, visa filing, and complete pre-departure orientation." />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="destinations" className="scroll-mt-24 py-20 bg-gradient-to-b from-mist to-white">
        <div className="container-x">
          <Reveal>
            <div className="mb-12">
              <SectionHead align="center" eyebrow="Destinations" title="Explore Top Study Destinations" desc="Compare countries, costs, career outcomes, and choose your ideal study abroad destination." />
            </div>

            {/* Filters */}
            <div className="card p-6 mb-10">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input type="text" placeholder="Search destinations, courses..." value={search} onChange={e => setSearch(e.target.value)} className="input pl-12 text-lg py-3" />
                </div>
                <select value={filter} onChange={e => setFilter(e.target.value)} className="input w-full md:w-64 text-lg py-3">
                  <option value="all">All Countries</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {filtered.map((dest, i) => (
                <Reveal key={dest.id} delay={i * 60} className="h-full">
                  <Link to={`/education/study-abroad/${dest.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-all duration-300 hover:border-royal/30 hover:shadow-xl">
                    <div className="relative h-52 shrink-0 overflow-hidden rounded-t-3xl">
                      <img src={dest.image} alt={`${dest.name} study abroad`} className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-navy/35 text-2xl shadow-sm backdrop-blur-sm">{dest.flag}</span>
                        <span className="rounded-full border border-white/20 bg-navy/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">{dest.stats.visaRate}% Visa Success</span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">
                        <h3 className="font-display text-2xl font-semibold leading-tight">{dest.name}</h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/80">{dest.popularCourses.slice(0, 3).join(' · ')}</p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="mb-5 min-h-10 text-sm leading-relaxed text-slate2/70 line-clamp-2">{dest.description}</p>
                      <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl border border-navy/5 bg-mist/55 p-3">
                        <StatTile icon={<DollarSign size={15} />} label="Tuition" value={dest.avgTuition} />
                        <StatTile icon={<MapPin size={15} />} label="Living cost" value={dest.livingCost} />
                        <StatTile icon={<Briefcase size={15} />} label="Post-study work" value={dest.postStudyWork} />
                        <StatTile icon={<Users size={15} />} label="Indian students" value={dest.stats.indianStudents} />
                      </div>
                      <div className="mb-5 flex flex-wrap gap-2">
                        {dest.topUniversities.slice(0, 3).map(u => (
                          <span key={u} className="rounded-lg border border-navy/5 bg-white px-2.5 py-1.5 text-[10px] font-medium leading-snug text-slate2/75">{u}</span>
                        ))}
                        {dest.topUniversities.length > 3 && <span className="rounded-lg bg-royal/10 px-2.5 py-1.5 text-[10px] font-semibold text-royal">+{dest.topUniversities.length - 3} more</span>}
                      </div>
                      <span className="mt-auto flex items-center justify-between border-t border-navy/10 pt-4 text-sm font-semibold text-royal">
                        Explore destination details
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Process */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Our Process" title="Step-by-Step Study Abroad Journey" desc="A structured, transparent process that has helped 10,000+ students achieve their global education dreams." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
              {[
                { step: 1, icon: <UsersIcon />, title: "Profile Evaluation", desc: "Academic analysis, career goals, budget, preferences" },
                { step: 2, icon: <GraduationCapIcon />, title: "Country & Course Match", desc: "Data-driven matching with 1000+ universities" },
                { step: 3, icon: <BookOpen />, title: "Test Preparation", desc: "IELTS/TOEFL/GRE/GMAT coaching & resources" },
                { step: 4, icon: <FileText />, title: "Application & Docs", desc: "SOP, LOR, essays, transcripts - expertly crafted" },
                { step: 5, icon: <Shield />, title: "Visa Filing", desc: "Complete visa documentation & mock interviews" },
                { step: 6, icon: <Plane />, title: "Pre-Departure", desc: "Accommodation, forex, travel, orientation" }
              ].map((item, i) => (
                <ProcessStep key={i} {...item} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-bg opacity-50" />
        <div className="container-x">
          <Reveal>
            <div className="relative grid gap-8 md:grid-cols-4 text-center">
              <StatLarge value="10,000+" label="Students Guided" icon={<Users />} color="text-accent" />
              <StatLarge value="95%+" label="Visa Success Rate" icon={<CheckCircle2 />} color="text-royal" />
              <StatLarge value="1,000+" label="University Partners" icon={<GraduationCap />} color="text-white" />
              <StatLarge value="500+ Cr" label="Scholarships Won" icon={<Award />} color="text-accent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Success Stories" title="Students Who Made It" desc="Real students, real results. Hear from those who trusted us with their global education journey." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { name: "Priya Sharma", course: "MS Computer Science", university: "Stanford University", country: "USA", quote: "From profile building to visa interview prep, VidyaHelp was with me at every step. Got into my dream university with a 50% scholarship!", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" },
                { name: "Rahul Patel", course: "MBA", university: "London Business School", country: "UK", quote: "The SOP guidance was exceptional. My counsellor understood my profile better than I did. Secured admission to LBS with Chevening scholarship.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
                { name: "Ananya Reddy", course: "MS Data Science", university: "University of Toronto", country: "Canada", quote: "Best decision was choosing VidyaHelp. Their document checklist and mock visa interviews made the process smooth. Got PGWP ready!", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" }
              ].map((t, i) => (
                <TestimonialCard key={i} {...t} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-navy to-royal text-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Ready to Start Your Global Journey?</h2>
              <p className="text-white/80 text-lg mb-8">Free profile evaluation & counselling session. No obligation, expert guidance.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => openQuote('Study Abroad Counselling')} className="btn-accent px-8 py-3 text-lg"><ArrowRight size={18} /> Free Counselling</button>
                <a href={whatsappLink("Hello VidyaHelp, I want to study abroad. Please guide me with country selection, universities, and application process.")} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp Us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="card p-6 h-full hover:border-royal/30 transition-colors">
      <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center text-royal mb-4">{Icon}</div>
      <h4 className="font-display text-lg font-semibold text-navy mb-2">{title}</h4>
      <p className="text-slate2/70">{desc}</p>
    </div>
  );
}

function StatTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/90 bg-white/80 p-3">
      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate2/55">{icon}{label}</span>
      <span className="mt-2 block min-h-9 break-words text-xs font-semibold leading-snug text-navy">{value}</span>
    </div>
  );
}

function ProcessStep({ step, icon: Icon, title, desc }: { step: number; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="card p-6 relative">
      <div className="absolute -top-3 -left-3 w-12 h-12 rounded-full bg-royal/10 flex items-center justify-center text-royal font-bold text-xl">{step}</div>
      <div className="pt-8">
        <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center text-royal mb-4">{Icon}</div>
        <h4 className="font-display text-lg font-semibold text-navy mb-2">{title}</h4>
        <p className="text-slate2/70 text-sm">{desc}</p>
      </div>
    </div>
  );
}

function StatLarge({ value, label, icon: Icon, color }: { value: string; label: string; icon: React.ReactNode; color: string }) {
  return (
    <div className="p-4 relative">
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 mb-4 ${color}`}>{Icon}</div>
      <p className={`font-display text-4xl md:text-5xl font-bold ${color}`}>{value}</p>
      <p className="mt-2 text-white/70 text-lg">{label}</p>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-1/2 bg-white/10 hidden md:block" />
    </div>
  );
}

function TestimonialCard({ name, course, university, country, quote, img }: { name: string; course: string; university: string; country: string; quote: string; img: string }) {
  return (
    <div className="card p-6 h-full hover:border-royal/30 transition-colors">
      <div className="flex items-center gap-3 mb-4">
        <img src={img} alt={name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-navy">{name}</p>
          <p className="text-sm text-royal">{course} @ {university}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => <Star key={i} className="text-accent" size={16} fill="currentColor" />)}
      </div>
      <p className="text-slate2/70 leading-relaxed">"{quote}"</p>
      <div className="mt-4 pt-4 border-t border-navy/10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-semibold">{country}</span>
      </div>
    </div>
  );
}

import { Search, Users as UsersIcon, GraduationCap as GraduationCapIcon, FileText, Plane as PlaneIcon } from 'lucide-react';