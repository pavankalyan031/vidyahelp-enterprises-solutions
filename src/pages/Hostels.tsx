import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Home, Building, Users, Shield, Search, Filter, MapPin, Wifi, Utensils, Dumbbell, Car, Key, Star, ArrowRight, CheckCircle2, GraduationCap, ExternalLink } from 'lucide-react';
import { Seo, Reveal, SectionHead } from '../components/ui';
import { EducationServiceHero } from '../components/EducationServiceHero';
import { hostelListings, getHostelsByCity, getHostelsByType, allCities, allHostelTypes, HostelListing } from '../data/education-services';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

export default function Hostels() {
  const { openQuote } = useQuote();
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const cityFilter = searchParams.get('city') || 'all';
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rent' | 'rating' | 'distance'>('rating');

  const genders = [...new Set(hostelListings.map(h => h.gender))];

  const filtered = useMemo(() => {
    let result = hostelListings;

    if (search) {
      result = result.filter(h => 
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        h.city.toLowerCase().includes(search.toLowerCase()) ||
        h.area.toLowerCase().includes(search.toLowerCase()) ||
        h.nearbyColleges.some(c => c.toLowerCase().includes(search.toLowerCase()))
      );
    }

    if (cityFilter !== 'all') {
      result = result.filter(h => h.city === cityFilter);
    }

    if (typeFilter !== 'all') {
      result = result.filter(h => h.type === typeFilter);
    }

    if (genderFilter !== 'all') {
      result = result.filter(h => h.gender === genderFilter);
    }

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'rent':
          return a.rentRange.min - b.rentRange.min;
        case 'distance':
          return 0; // would need distance calculation
        default:
          return b.rating - a.rating;
      }
    });

    return result;
  }, [search, cityFilter, typeFilter, genderFilter, sortBy]);

  return (
    <>
      <Seo title="Student Hostels & PG - Verified Listings" description="Find verified student hostels, PGs, and co-living spaces near top universities. Compare rent, amenities, book visits. Free assistance from VidyaHelp." />
      <EducationServiceHero
        eyebrow="Student accommodation"
        title="Find a place that feels like home."
        description="A good place to live makes it easier to settle into student life. Explore accommodation options, compare what matters to you, and get help with the next steps."
        image="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&h=1500&fit=crop"
        imageAlt="Comfortable student accommodation with a shared living area"
        imageCaption="A more comfortable start to student life."
        service="Student Hostel Assistance"
        highlights={['Explore options by city and type', 'Compare rent, location, and amenities', 'Shortlist options near your campus', 'Guidance with visits and booking']}
        metric={`${hostelListings.length} listings`}
        metricLabel="to explore in our guide"
        exploreHref="#hostels"
        whatsappMessage="Hello VidyaHelp, I am looking for student accommodation. Please help me explore options near my college."
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Why VidyaHelp" title="Your Student Housing Partner" desc="We verify every listing, negotiate rent, arrange visits, and handle paperwork. 10,000+ students placed in safe, comfortable accommodation." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard icon={<Shield />} title="Verified Listings" desc="Physical verification, photos, reviews, and ratings for every property." />
              <FeatureCard icon={<Users />} title="Gender-Specific Options" desc="Boys, girls, and co-ed hostels with appropriate safety measures." />
              <FeatureCard icon={<GraduationCap />} title="Near Universities" desc="Walking distance to top colleges with shuttle/metro connectivity." />
              <FeatureCard icon={<Key />} title="End-to-End Support" desc="Visit booking, rent negotiation, agreement, move-in assistance." />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filters & Search */}
      <section id="hostels" className="scroll-mt-24 py-8 bg-gradient-to-b from-mist to-white border-y border-navy/5">
        <div className="container-x">
          <Reveal>
            <div className="card p-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_160px_160px_140px_140px]">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input type="text" placeholder="Search hostels, areas, colleges..." value={search} onChange={e => setSearch(e.target.value)} className="input pl-12 py-3" />
                </div>
                <select
                  value={cityFilter}
                  onChange={e => {
                    const next = new URLSearchParams(searchParams);
                    if (e.target.value === 'all') next.delete('city');
                    else next.set('city', e.target.value);
                    setSearchParams(next, { replace: true });
                  }}
                  className="input py-3"
                >
                  <option value="all">All Cities</option>
                  {allCities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="input py-3">
                  <option value="all">All Types</option>
                  {allHostelTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <select value={genderFilter} onChange={e => setGenderFilter(e.target.value)} className="input py-3">
                  <option value="all">All Genders</option>
                  {genders.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <select value={sortBy} onChange={e => setSortBy(e.target.value as 'rent' | 'rating' | 'distance')} className="input py-3">
                  <option value="rating">Rating (High to Low)</option>
                  <option value="rent">Rent (Low to High)</option>
                </select>
              </div>
              <p className="mt-4 text-sm text-slate2/60">Showing <strong className="text-navy">{filtered.length}</strong> of <strong className="text-navy">{hostelListings.length}</strong> verified hostels</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hostels Grid */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((hostel, i) => (
                <Reveal key={hostel.id} delay={i * 80}>
                  <Link to={`/education/hostels/${hostel.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-3xl border-navy/10 bg-white transition-all duration-300 hover:border-royal/30 hover:shadow-xl">
                    <div className="relative h-56 shrink-0 overflow-hidden rounded-t-3xl">
                      <img src={hostel.images[0]} alt={`${hostel.name} hostel`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                      <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
                        <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-sm ${hostel.type === 'University' ? 'bg-green-500/90 text-white' : hostel.type === 'Co-living' ? 'bg-purple-500/90 text-white' : 'bg-blue-500/90 text-white'}`}>{hostel.type}</span>
                        <div className="flex shrink-0 items-center gap-1 rounded-full bg-navy/45 px-2.5 py-1.5 backdrop-blur-sm">
                          {[...Array(5)].map((_, i) => i < Math.floor(hostel.rating) ? <Star key={i} className="text-accent" size={12} fill="currentColor" /> : <Star key={i} className="text-white/50" size={12} />)}
                          <span className="text-white/90 text-xs font-semibold ml-1">{hostel.rating}</span>
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">
                        <h3 className="font-display text-xl font-semibold leading-tight">{hostel.name}</h3>
                        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80"><MapPin size={14} className="shrink-0" /> {hostel.area}, {hostel.city}</p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-5 flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${hostel.gender === 'Girls' ? 'bg-pink-100 text-pink-700' : hostel.gender === 'Boys' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{hostel.gender}</span>
                        <span className="rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-navy">{hostel.availability}</span>
                        {hostel.verified && <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700"><CheckCircle2 size={12} /> Verified</span>}
                      </div>
                      
                      <div className="mb-5 space-y-3 rounded-2xl bg-mist/65 p-4">
                        <div className="flex items-center gap-3 text-sm">
                          <MapPin size={16} className="shrink-0 text-royal" />
                          <span className="text-slate2/70">{hostel.distanceFromColleges}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Home size={16} className="shrink-0 text-royal" />
                          <span className="font-semibold text-navy">₹{hostel.rentRange.min.toLocaleString()} – ₹{hostel.rentRange.max.toLocaleString()} <span className="font-normal text-slate2/60">/ month</span></span>
                        </div>
                      </div>

                      <div className="mb-5 flex flex-wrap gap-2">
                        {hostel.amenities.slice(0, 5).map(a => (
                          <span key={a} className="rounded-lg border border-navy/5 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate2/75">{a}</span>
                        ))}
                        {hostel.amenities.length > 5 && <span className="rounded-lg bg-royal/10 px-2.5 py-1.5 text-[11px] font-semibold text-royal">+{hostel.amenities.length - 5} more</span>}
                      </div>

                      <div className="mt-auto border-t border-navy/10 pt-4">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate2/45">Nearby campuses</span>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {hostel.nearbyColleges.slice(0, 2).map(c => (
                            <span key={c} className="rounded-full bg-royal/10 px-2.5 py-1 text-[10px] font-semibold text-royal">{c}</span>
                          ))}
                        </div>
                        <span className="mt-4 flex items-center justify-between border-t border-navy/5 pt-4 text-sm font-semibold text-royal">
                          View listing details
                          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-24">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mist mb-6">
                  <Home className="text-royal/50" size={40} />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-2">No hostels found</h3>
                <p className="text-slate2/60 max-w-md mx-auto">Try adjusting your search or filters to find matching hostels.</p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* City-wise Quick Access */}
      <section className="py-20 bg-gradient-to-b from-mist to-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Popular Cities" title="Explore Hostels by City" desc="Click a city to see all verified hostels near major universities." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allCities.map((city, i) => (
                <Reveal key={city} delay={i * 50}>
                  <Link to={`/education/hostels?city=${encodeURIComponent(city)}#hostels`} aria-label={`View student accommodation in ${city}`} className="card group flex h-full items-center gap-4 rounded-3xl p-4 transition-all hover:border-royal/30 hover:shadow-lg sm:p-5">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy to-royal text-white transition-transform group-hover:scale-105">
                      <MapPin size={24} />
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block truncate font-display text-lg font-semibold text-navy">{city}</span>
                      <span className="mt-1 block text-xs text-slate2/60">Student accommodation</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block font-display text-xl font-semibold leading-none text-royal">{getHostelsByCity(city).length}</span>
                      <span className="mt-1 block text-[10px] font-medium text-slate2/55">{getHostelsByCity(city).length === 1 ? 'listing' : 'listings'}</span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-royal/70 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-bg opacity-50" />
        <div className="container-x">
          <Reveal>
            <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
              <StatLarge value="50+" label="Verified Properties" icon={<Home />} color="text-accent" />
              <StatLarge value="10,000+" label="Students Placed" icon={<Users />} color="text-royal" />
              <StatLarge value="6" label="Cities Covered" icon={<MapPin />} color="text-white" />
              <StatLarge value="4.3/5" label="Avg Rating" icon={<Star />} color="text-accent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-navy to-royal text-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Find Your Perfect Student Home</h2>
              <p className="text-white/80 text-lg mb-8">Free visit booking, rent negotiation, and move-in support. Verified listings only.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => openQuote('Hostel booking assistance')} className="btn-accent px-8 py-3 text-lg"><ArrowRight size={18} /> Book Free Visit</button>
                <a href={whatsappLink("Hello VidyaHelp, I need a hostel/PG near my college. Please help me find verified options.")} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp Us</a>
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