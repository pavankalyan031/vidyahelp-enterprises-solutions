import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { divisions } from '../data/content';
import { educationServiceLinks } from '../data/education-navigation';
import { useQuote } from './Quote';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="VidyaHelp home">
      <img src="/logo.png" alt="VidyaHelp Enterprises Solutions logo" width={512} height={512} className="h-11 w-11 shrink-0 rounded-xl object-contain" />
      <span className="leading-none">
        <span className={`font-display text-[19px] font-bold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>VIDYAHELP</span>
        <span className={`mt-1 block text-[9px] font-bold uppercase tracking-[0.24em] ${light ? 'text-accent' : 'text-royal'}`}>Enterprises Solutions</span>
      </span>
    </Link>
  );
}

const plainLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [drop, setDrop] = useState(false);
  const [studentDrop, setStudentDrop] = useState(false);
  const [mobileSectionOpen, setMobileSectionOpen] = useState<'services' | 'students' | null>(null);
  const loc = useLocation();
  const { openQuote } = useQuote();

  useEffect(() => { setMobile(false); setDrop(false); setStudentDrop(false); setMobileSectionOpen(null); window.scrollTo({ top: 0 }); }, [loc.pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const closeMobileMenu = () => { setMobile(false); setMobileSectionOpen(null); };
  const linkCls = ({ isActive }: { isActive: boolean }) => `rounded-full px-3.5 py-2 text-sm font-semibold transition ${isActive ? 'text-royal bg-royal-light' : 'text-navy hover:text-royal hover:bg-mist'}`;

  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? 'bg-white/95 shadow-soft backdrop-blur' : 'bg-white'}`}>
      <div className="hidden bg-navy text-white lg:block">
        <div className="container-x flex items-center justify-between py-2 text-xs">
          <p className="tracking-wide text-white/75">Empowering Education. Enabling Businesses.</p>
          <p className="text-white/75">Mon–Sat · 9:00 AM – 7:00 PM &nbsp;|&nbsp; Serving clients across India</p>
        </div>
      </div>
      <div className="container-x flex items-center justify-between gap-3 py-3.5">
        <Logo />
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          <NavLink to="/" className={linkCls}>Home</NavLink>
          <NavLink to="/about" className={linkCls}>About</NavLink>
          <div className="relative" onMouseEnter={() => { setDrop(true); setStudentDrop(false); }} onMouseLeave={() => setDrop(false)}>
            <button className={`flex items-center gap-1 ${linkCls({ isActive: divisions.some((d) => d.path === loc.pathname) })}`} aria-haspopup="true" aria-expanded={drop}>
              Services <ChevronDown size={15} className={`transition ${drop ? 'rotate-180' : ''}`} />
            </button>
            {drop && (
              <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2">
                <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-2 shadow-lift">
                  {divisions.map((d) => (
                    <Link key={d.id} to={d.path} className="group flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-mist">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-royal-light text-royal"><d.icon size={18} /></span>
                      <span>
                        <span className="block text-sm font-semibold text-navy group-hover:text-royal">{d.name}</span>
                        <span className="block text-xs leading-snug text-slate2/65">{d.highlights.join(' · ')}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <NavLink to="/industries" className={linkCls}>Industries</NavLink>
          <NavLink to="/portfolio" className={linkCls}>Portfolio</NavLink>
          <div className="relative" onMouseEnter={() => { setStudentDrop(true); setDrop(false); }} onMouseLeave={() => setStudentDrop(false)}>
            <button className={`flex items-center gap-1 ${linkCls({ isActive: educationServiceLinks.some((service) => loc.pathname.startsWith(service.to)) })}`} aria-haspopup="true" aria-expanded={studentDrop}>
              Students <ChevronDown size={15} className={`transition ${studentDrop ? 'rotate-180' : ''}`} />
            </button>
            {studentDrop && (
              <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2">
                <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-2 shadow-lift">
                  {educationServiceLinks.map((service) => (
                    <Link key={service.to} to={service.to} className="group flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-mist">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-royal-light text-royal"><service.icon size={18} /></span>
                      <span>
                        <span className="block text-sm font-semibold text-navy group-hover:text-royal">{service.label}</span>
                        <span className="block text-xs leading-snug text-slate2/65">{service.description}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <NavLink to="/contact" className={linkCls}>Contact</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => openQuote()} className="btn-primary hidden sm:inline-flex">Get a Quote <ArrowRight size={16} /></button>
          <button className="rounded-full bg-mist p-2.5 text-navy xl:hidden" onClick={() => setMobile((v) => !v)} aria-label="Toggle menu" aria-expanded={mobile}>{mobile ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>

      {mobile && (
        <nav className="absolute left-3 right-3 top-full z-50 max-h-[calc(100dvh_-_7rem)] overflow-y-auto overscroll-contain rounded-3xl border border-navy/10 bg-white/95 p-3 shadow-lift backdrop-blur-md sm:left-auto sm:right-6 sm:w-96 xl:hidden" aria-label="Mobile">
          {plainLinks.slice(0, 2).map((l) => <NavLink key={l.to} to={l.to} onClick={closeMobileMenu} className="block rounded-xl px-3 py-2 font-display text-base font-semibold text-navy hover:bg-mist">{l.label}</NavLink>)}
          <button onClick={() => setMobileSectionOpen((open) => open === 'services' ? null : 'services')} className={`mt-2 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition ${mobileSectionOpen === 'services' ? 'bg-royal-light text-royal' : 'bg-mist/70 text-navy hover:bg-mist'}`} aria-expanded={mobileSectionOpen === 'services'}>
            Our Services
            <ChevronDown size={15} className={`transition ${mobileSectionOpen === 'services' ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-200 ${mobileSectionOpen === 'services' ? 'max-h-[36rem]' : 'max-h-0'}`}>
            <div className="mx-1 mt-1 space-y-0.5 rounded-2xl bg-mist/60 p-2">
              {divisions.map((d) => (
                <Link key={d.id} to={d.path} onClick={closeMobileMenu} className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold text-navy transition hover:bg-white hover:text-royal">
                  <d.icon size={16} className="text-accent" />{d.name}
                </Link>
              ))}
            </div>
          </div>
          {plainLinks.slice(2, 4).map((l) => <NavLink key={l.to} to={l.to} onClick={closeMobileMenu} className="block rounded-xl px-3 py-2 font-display text-base font-semibold text-navy hover:bg-mist">{l.label}</NavLink>)}
          <button onClick={() => setMobileSectionOpen((open) => open === 'students' ? null : 'students')} className={`mt-2 flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition ${mobileSectionOpen === 'students' ? 'bg-royal-light text-royal' : 'bg-mist/70 text-navy hover:bg-mist'}`} aria-expanded={mobileSectionOpen === 'students'}>
            Students
            <ChevronDown size={15} className={`transition ${mobileSectionOpen === 'students' ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-200 ${mobileSectionOpen === 'students' ? 'max-h-64' : 'max-h-0'}`}>
            <div className="mx-1 mt-1 space-y-0.5 rounded-2xl bg-mist/60 p-2">
              {educationServiceLinks.map((service) => (
                <Link key={service.to} to={service.to} onClick={closeMobileMenu} className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold text-navy transition hover:bg-white hover:text-royal">
                  <service.icon size={16} className="text-royal" />{service.label}
                </Link>
              ))}
            </div>
          </div>
          {plainLinks.slice(4).map((l) => <NavLink key={l.to} to={l.to} onClick={closeMobileMenu} className="block rounded-xl px-3 py-2 font-display text-base font-semibold text-navy hover:bg-mist">{l.label}</NavLink>)}
          <button onClick={() => { closeMobileMenu(); openQuote(); }} className="btn-primary mt-3 w-full !py-2.5">Get a Quote <ArrowRight size={16} /></button>
          <Link to="/partner" onClick={closeMobileMenu} className="btn-ghost mt-2 w-full !py-2.5">Partner With Us</Link>
        </nav>
      )}
    </header>
  );
}
