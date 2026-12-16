import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, GraduationCap, Building2, ArrowRight, Filter } from 'lucide-react';
import { Seo, Reveal, PageHero, SectionHead } from '../components/ui';
import { colleges, searchColleges, allStates, allTypes, College } from '../data/colleges';
import { useQuote } from '../components/Quote';
import { FinalCTA } from '../components/Footer';

export default function CollegesListing() {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'established' | 'fees' | 'placements'>('name');
  const { openQuote } = useQuote();

  const filteredColleges = useMemo(() => {
    let result = colleges;

    if (search) {
      result = searchColleges(search);
    }

    if (stateFilter !== 'all') {
      result = result.filter(c => c.state === stateFilter);
    }

    if (typeFilter !== 'all') {
      result = result.filter(c => c.type === typeFilter);
    }

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'established':
          return a.established - b.established;
        case 'fees':
          return a.stats.minFee - b.stats.minFee;
        case 'placements':
          return b.stats.highestPackage.localeCompare(a.stats.highestPackage);
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [search, stateFilter, typeFilter, sortBy]);

  return (
    <>
      <Seo title="Partner Colleges & Universities" description="Explore 20+ partner colleges and universities across India. VidyaHelp Enterprises Solutions provides admission guidance, counselling, and application support for top private universities." />
      <PageHero 
        eyebrow="Education & Academy" 
        title="Our Partner Colleges & Universities" 
        desc="Discover premier private universities across India. We provide end-to-end admission support, counselling, and application assistance — all free for students." 
        crumbs="Home / Education / Colleges" 
      />
      
      {/* Search & Filters Section */}
      <section className="py-16 bg-white border-y border-navy/5">
        <div className="container-x">
          <div className="mb-8">
            <SectionHead align="left" eyebrow="Discover" title="Find Your Ideal University" desc="Filter, search, and compare our partner institutions to find the perfect fit for your academic goals." />
          </div>
          
          <div className="card p-6 md:p-8 bg-gradient-to-br from-white to-mist/50 border-navy/10 shadow-soft">
            <div className="grid gap-4 md:grid-cols-[1fr_180px_180px_160px]">
              <div className="relative">
                <label htmlFor="college-search" className="sr-only">Search colleges</label>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  id="college-search"
                  type="text"
                  placeholder="Search colleges, courses, location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input pl-12 text-lg py-4"
                />
              </div>
              <div>
                <label htmlFor="state-filter" className="sr-only">Filter by state</label>
                <select id="state-filter" value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} className="input text-lg py-4">
                  <option value="all">All States</option>
                  {allStates.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="type-filter" className="sr-only">Filter by type</label>
                <select id="type-filter" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input text-lg py-4">
                  <option value="all">All Types</option>
                  {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="sort-by" className="sr-only">Sort by</label>
                <select id="sort-by" value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="input text-lg py-4">
                  <option value="name">Name (A-Z)</option>
                  <option value="established">Established (Oldest First)</option>
                  <option value="fees">Fees (Low to High)</option>
                  <option value="placements">Highest Package (High to Low)</option>
                </select>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-navy/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate2/60">Showing <strong className="text-navy">{filteredColleges.length}</strong> of <strong className="text-navy">{colleges.length}</strong> partner colleges</p>
              <div className="flex items-center gap-2 text-sm text-slate2/60">
                <Filter size={16} />
                <span>Filters applied: {stateFilter !== 'all' ? 1 : 0}{typeFilter !== 'all' ? 1 : 0}{search ? 1 : 0}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Grid Section */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredColleges.map((college, i) => (
              <Reveal key={college.id} delay={(i % 4) * 60} className="min-w-0">
                <Link to={`/education/colleges/${college.slug}`} className="card group flex h-full w-full min-w-0 flex-col overflow-hidden border-navy/10 bg-white transition-all duration-300 hover:border-royal/30 hover:shadow-xl">
                  {/* Image Header */}
                  <div className="relative h-48 bg-gradient-to-br from-navy/5 to-royal/5 overflow-hidden">
                    <img
                      src={college.logo}
                      alt={`${college.name} campus`}
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-royal/90 px-3 py-1.5 rounded-full backdrop-blur-sm">{college.stats.courses} Courses</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent/90 px-3 py-1.5 rounded-full backdrop-blur-sm">₹{college.stats.minFee.toLocaleString()}+/sem</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm">{college.state}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* University Header */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden bg-mist ring-2 ring-navy/10 group-hover:ring-royal/30 transition-colors">
                        <img src={college.logo} alt="" className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-lg font-semibold text-navy group-hover:text-royal transition-colors truncate">{college.name}</h3>
                        <p className="mt-1 text-[11px] text-royal font-semibold uppercase tracking-wider">{college.shortName} · VidyaHelp Partner</p>
                      </div>
                    </div>
                    
                    {/* Meta Info */}
                    <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate2/70">
                      <span className="flex items-center gap-1.5"><MapPin size={12} />{college.location}, {college.state}</span>
                      <span className="flex items-center gap-1.5"><GraduationCap size={12} />Estd. {college.established}</span>
                      <span className="flex items-center gap-1.5"><Building2 size={12} />{college.type}</span>
                    </div>
                    
                    {/* Description */}
                    <p className="mt-4 text-sm text-slate2/80 leading-relaxed line-clamp-3">{college.description}</p>
                    
                    {/* Approvals & CTA */}
                    <div className="mt-auto pt-6 border-t border-navy/10">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {college.approvals.slice(0, 2).map(a => (
                            <span key={a} className="px-2.5 py-1 text-[10px] font-semibold bg-mist text-navy rounded-md">{a}</span>
                          ))}
                          {college.approvals.length > 2 && (
                            <span className="px-2.5 py-1 text-[10px] font-semibold bg-royal/10 text-royal rounded-md">+{college.approvals.length - 2} more</span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal group-hover:gap-2 transition-all">View Details <ArrowRight size={14} /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {filteredColleges.length === 0 && (
            <div className="text-center py-24">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mist mb-6">
                <GraduationCap className="text-royal/50" size={40} />
              </div>
              <h3 className="font-display text-xl font-semibold text-navy mb-2">No colleges found</h3>
              <p className="text-slate2/60 max-w-md mx-auto">Try adjusting your search or filters to find matching universities.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Highlight Section */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-bg opacity-50" />
        <div className="container-x">
          <div className="relative grid gap-8 md:grid-cols-4 text-center">
            <div className="p-4">
              <p className="font-display text-4xl md:text-5xl font-bold text-accent">{colleges.length}+</p>
              <p className="mt-2 text-white/70 text-lg">Partner Universities</p>
            </div>
            <div className="p-4 border-l border-white/10">
              <p className="font-display text-4xl md:text-5xl font-bold text-royal">7</p>
              <p className="mt-2 text-white/70 text-lg">States Across India</p>
            </div>
            <div className="p-4 border-l border-white/10">
              <p className="font-display text-4xl md:text-5xl font-bold text-white">500+</p>
              <p className="mt-2 text-white/70 text-lg">Total Programs</p>
            </div>
            <div className="p-4 border-l border-white/10">
              <p className="font-display text-4xl md:text-5xl font-bold text-accent">100%</p>
              <p className="mt-2 text-white/70 text-lg">Free Counselling</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-mist to-white">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-royal/10 text-royal text-sm font-semibold mb-6">Free Admission Support</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-navy mb-4">Need Help Choosing the Right College?</h2>
            <p className="text-slate2/70 text-lg mb-10 max-w-2xl mx-auto">Our expert counsellors provide personalized guidance on college selection, admission process, scholarships, and application support — completely free for students.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => openQuote('College Admission Counselling')} className="btn-primary px-8 py-3 text-lg"><ArrowRight size={18} /> Get Free Counselling</button>
              <a href="https://wa.me/919391485316?text=Hello%20VidyaHelp%2C%20I%20need%20help%20with%20college%20admission%20guidance." target="_blank" rel="noreferrer" className="btn-outline px-8 py-3 text-lg bg-white border-navy/20 hover:border-royal hover:bg-royal/5">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}