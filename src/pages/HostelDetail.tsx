import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Home, Building, Users, Shield, Search, Filter, Wifi, Utensils, Dumbbell, Car, Key, Star, ArrowRight, CheckCircle2, GraduationCap, ExternalLink, Phone, Mail, Clock, Building2, Bed, Bath, Refrigerator, Microwave, Tv, WashingMachine, ParkingSquare, ShieldCheck, Laptop, Coffee, Music, Gamepad2, Sun, Moon, Sparkles, type LucideIcon } from 'lucide-react';
import { Seo, Reveal, SectionHead, CheckList, PageHero } from '../components/ui';
import { hostelListings, getHostelBySlug, HostelListing } from '../data/education-services';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

export default function HostelDetail() {
  const { openQuote } = useQuote();
  const pathParts = window.location.pathname.split('/');
  const slug = pathParts[pathParts.length - 1];
  const hostel = getHostelBySlug(slug);

  if (!hostel) {
    return (
      <>
        <Seo title="Hostel Not Found" description="The requested hostel could not be found." />
        <PageHero eyebrow="Error" title="Hostel Not Found" desc="The hostel you are looking for does not exist or has been removed." crumbs="Home / Education / Hostels" />
        <section className="py-24 bg-white">
          <div className="container-x">
            <div className="text-center max-w-md mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mist mb-6">
                <Home className="text-royal/50" size={40} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-navy mb-3">Hostel Not Found</h2>
              <p className="text-slate2/60 mb-8">The hostel you are looking for does not exist or has been removed.</p>
              <Link to="/education/hostels" className="btn-primary"><ArrowLeft size={16} /> Back to Hostels</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'amenities' | 'gallery' | 'reviews' | 'booking'>('overview');
  const [activeImage, setActiveImage] = useState(0);

  const tabs = [
    { key: 'overview', label: 'Overview', icon: <Home size={16} /> },
    { key: 'rooms', label: 'Rooms & Rent', icon: <Bed size={16} /> },
    { key: 'amenities', label: 'Amenities', icon: <Sparkles size={16} /> },
    { key: 'gallery', label: 'Gallery', icon: <Tv size={16} /> },
    { key: 'reviews', label: 'Reviews', icon: <Star size={16} /> },
    { key: 'booking', label: 'Book Visit', icon: <Key size={16} /> },
  ];

  const allAmenities = [
    { key: 'wifi', icon: Wifi, label: 'High-Speed WiFi', available: hostel.features.wifi },
    { key: 'ac', icon: Sun, label: 'Air Conditioning', available: hostel.features.ac },
    { key: 'meals', icon: Utensils, label: 'Meals Included', available: hostel.features.meals },
    { key: 'laundry', icon: WashingMachine, label: 'Laundry Service', available: hostel.features.laundry },
    { key: 'gym', icon: Dumbbell, label: 'Gym/Fitness', available: hostel.features.gym },
    { key: 'studyRoom', icon: Laptop, label: 'Study Room', available: hostel.features.studyRoom },
    { key: 'security', icon: ShieldCheck, label: '24/7 Security', available: hostel.features.security },
    { key: 'parking', icon: ParkingSquare, label: 'Parking', available: hostel.features.parking },
  ];

  return (
    <>
      <Seo title={`${hostel.name} - ${hostel.city} | Rent, Amenities, Book Visit`} description={`${hostel.name} in ${hostel.area}, ${hostel.city}. ${hostel.type} ${hostel.gender} hostel. Rent: ₹${hostel.rentRange.min.toLocaleString()}-${hostel.rentRange.max.toLocaleString()}/month. Verified listing with photos, amenities, reviews.`} />
      
      {/* Hero Header */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 hero-grid-bg opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/70 to-transparent" />
        <div className="container-x">
          <div className="relative py-12 md:py-16">
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-8" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <span>/</span>
              <Link to="/education" className="hover:text-accent transition-colors">Education</Link>
              <span>/</span>
              <Link to="/education/hostels" className="hover:text-accent transition-colors">Hostels</Link>
              <span>/</span>
              <span className="text-white truncate max-w-xs">{hostel.name}</span>
            </nav>
            
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${hostel.type === 'University' ? 'bg-green-500/20 text-green-400' : hostel.type === 'Co-living' ? 'bg-purple-500/20 text-purple-400' : hostel.type === 'Private' ? 'bg-blue-500/20 text-blue-400' : 'bg-orange-500/20 text-orange-400'}`}>{hostel.type}</span>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${hostel.gender === 'Girls' ? 'bg-pink-500/20 text-pink-400' : hostel.gender === 'Boys' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'}`}>{hostel.gender}</span>
                  {hostel.verified && <span className="px-3 py-1.5 rounded-full text-sm font-semibold bg-green-500/20 text-green-400 flex items-center gap-1"><CheckCircle2 size={12} /> Verified</span>}
                  <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${hostel.availability === 'Available' ? 'bg-green-500/20 text-green-400' : hostel.availability === 'Limited' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>{hostel.availability}</span>
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">{hostel.name}</h1>
                <div className="flex items-center gap-4 text-white/80 mb-6">
                  <MapPin size={20} />
                  <span className="text-lg">{hostel.area}, {hostel.city}, {hostel.state}</span>
                </div>
                <p className="text-white/70 text-lg max-w-2xl mb-8 leading-relaxed">{hostel.distanceFromColleges} from major colleges</p>
                
                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm text-white/70">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Building2 size={14} />{hostel.nearbyColleges.slice(0, 3).join(', ')}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Star size={14} />{hostel.rating}/5 ({hostel.reviewsCount} reviews)</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Home size={14} />₹{hostel.rentRange.min.toLocaleString()} - ₹{hostel.rentRange.max.toLocaleString()}/month</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 mt-8 lg:mt-0 lg:w-auto">
                <button onClick={() => openQuote(`Book visit for ${hostel.name}`)} className="btn-accent px-8 py-3.5 text-lg"><Key size={18} /> Book Free Visit</button>
                <a href={`tel:${hostel.contactPhone}`} className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><Phone size={18} /> Call</a>
                <a href={whatsappLink(`Hello VidyaHelp, I want to book a visit for ${hostel.name} in ${hostel.city}. Please help me.`)} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><ExternalLink size={18} /> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <section className="py-8 bg-white border-y border-navy/5">
        <div className="container-x">
          <Reveal>
            <div className="relative max-w-5xl mx-auto">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
                <img src={hostel.images[activeImage]} alt={`${hostel.name} - Image ${activeImage + 1}`} className="w-full h-full object-cover" />
                {hostel.images.length > 1 && (
                  <>
                    <button onClick={() => setActiveImage((activeImage - 1 + hostel.images.length) % hostel.images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 text-navy flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                      <ArrowRight size={20} className="rotate-180" />
                    </button>
                    <button onClick={() => setActiveImage((activeImage + 1) % hostel.images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 text-navy flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                      <ArrowRight size={20} />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {hostel.images.map((_, i) => (
                        <button key={i} onClick={() => setActiveImage(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeImage ? 'bg-white w-8' : 'bg-white/50'}`} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-mist border-y border-navy/10 py-8">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-1">
            <StatCard icon={<Home />} value={`₹${hostel.rentRange.min.toLocaleString()} - ₹${hostel.rentRange.max.toLocaleString()}`} label="Monthly Rent" color="text-navy" />
            <StatCard icon={<Shield />} value={hostel.securityDeposit.toLocaleString()} label="Security Deposit" color="text-royal" />
            <StatCard icon={<Star />} value={`${hostel.rating}/5`} label="Rating" color="text-accent" />
            <StatCard icon={<Users />} value={`${hostel.reviewsCount}`} label="Reviews" color="text-navy" />
            <StatCard icon={<MapPin />} value={`${hostel.nearbyColleges.length}`} label="Nearby Colleges" color="text-accent" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-x">
          <div className="grid min-w-0 gap-10 lg:grid-cols-[1fr_320px]">
            <div className="min-w-0">
              {/* Tabs */}
              <div className="mb-8 min-w-0 max-w-full">
                <nav className="relative w-full min-w-0 max-w-full overflow-hidden" role="tablist" aria-label="Hostel sections">
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-navy/10" />
                  <div className="relative z-10 flex w-full min-w-0 max-w-full flex-nowrap gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
                    {tabs.map((tab) => (
                      <button
                        key={tab.key}
                        role="tab"
                        aria-selected={activeTab === tab.key}
                        onClick={() => setActiveTab(tab.key as any)}
                        className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-t-lg px-5 py-4 text-sm font-semibold transition-all ${activeTab === tab.key
                          ? 'text-royal bg-white border-b-2 border-royal -mb-px shadow-sm'
                          : 'text-slate2/60 hover:text-navy hover:bg-mist'}`}
                      >
                        {tab.icon}{tab.label}
                      </button>
                    ))}
                  </div>
                </nav>
              </div>

              {/* Tab Panels */}
              <div role="tabpanel" aria-label={activeTab} className="animate-fade-in">
                {activeTab === 'overview' && <OverviewTab hostel={hostel} />}
                {activeTab === 'rooms' && <RoomsTab hostel={hostel} />}
                {activeTab === 'amenities' && <AmenitiesTab hostel={hostel} allAmenities={allAmenities} />}
                {activeTab === 'gallery' && <GalleryTab hostel={hostel} activeImage={activeImage} setActiveImage={setActiveImage} />}
                {activeTab === 'reviews' && <ReviewsTab hostel={hostel} />}
                {activeTab === 'booking' && <BookingTab hostel={hostel} />}
              </div>

              {/* Book Visit CTA */}
              <div className="mt-12 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-navy via-navy/90 to-royal text-white relative overflow-hidden">
                <div className="absolute inset-0 hero-grid-bg opacity-20" />
                <div className="relative max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-4">Ready to Visit?</div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">Schedule Your Visit to {hostel.name}</h3>
                  <p className="text-white/70 text-lg mb-6">Free accompanied visit, rent negotiation, and move-in support from VidyaHelp.</p>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => openQuote(`Book visit for ${hostel.name}`)} className="btn-accent px-6 py-3 text-lg"><Key size={18} /> Book Free Visit</button>
                    <a href={`tel:${hostel.contactPhone}`} className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><Phone size={18} /> Call</a>
                    <a href={whatsappLink(`Hello VidyaHelp, I want to book a visit for ${hostel.name} in ${hostel.city}. Please help me.`)} target="_blank" rel="noreferrer" className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 space-y-6">
              <Reveal>
                <SidebarCard title="Quick Facts" icon={<Sparkles size={18} />}>
                  <dl className="space-y-4">
                    <InfoRow label="Hostel Name" value={hostel.name} />
                    <InfoRow label="Type" value={hostel.type} />
                    <InfoRow label="Gender" value={hostel.gender} />
                    <InfoRow label="City" value={`${hostel.city}, ${hostel.state}`} />
                    <InfoRow label="Area" value={hostel.area} />
                    <InfoRow label="Monthly Rent" value={`₹${hostel.rentRange.min.toLocaleString()} - ₹${hostel.rentRange.max.toLocaleString()}`} valueClass="text-royal font-semibold" />
                    <InfoRow label="Security Deposit" value={`₹${hostel.securityDeposit.toLocaleString()}`} valueClass="text-slate2/80" />
                    <InfoRow label="Rating" value={`${hostel.rating}/5 (${hostel.reviewsCount} reviews)`} valueClass="text-accent font-semibold" />
                    <InfoRow label="Availability" value={hostel.availability} valueClass={hostel.availability === 'Available' ? 'text-green-600 font-semibold' : hostel.availability === 'Limited' ? 'text-yellow-600 font-semibold' : 'text-red-600 font-semibold'} />
                    <InfoRow label="Verified" value={hostel.verified ? 'Yes - Physically Verified' : 'No'} valueClass={hostel.verified ? 'text-green-600 font-semibold' : 'text-slate2/80'} />
                    <InfoRow label="Managed By" value={hostel.managedBy} valueClass="text-slate2/80" />
                  </dl>
                </SidebarCard>
              </Reveal>

              <Reveal delay={80}>
                <SidebarCard title="Contact" icon={<Phone size={18} />}>
                  <address className="not-italic text-sm text-slate2/80 space-y-3">
                    <div className="flex items-start gap-3"><MapPin size={18} className="text-royal mt-0.5 flex-shrink-0" /><div className="text-slate2/70">{hostel.address}</div></div>
                    <div className="flex items-center gap-3"><Phone size={18} className="text-royal flex-shrink-0" /><a href={`tel:${hostel.contactPhone}`} className="text-royal hover:underline text-sm">{hostel.contactPhone}</a></div>
                    <div className="flex items-center gap-3"><Mail size={18} className="text-royal flex-shrink-0" /><a href={`mailto:${hostel.contactEmail}`} className="text-royal hover:underline text-sm">{hostel.contactEmail}</a></div>
                  </address>
                </SidebarCard>
              </Reveal>

              <Reveal delay={160}>
                <SidebarCard title="Nearby Colleges" icon={<GraduationCap size={18} />}>
                  <ul className="space-y-3">
                    {hostel.nearbyColleges.map((college, i) => (
                      <li key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-mist transition-colors">
                        <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center"><GraduationCap size={18} className="text-royal" /></div>
                        <span className="text-sm font-semibold text-navy">{college}</span>
                      </li>
                    ))}
                  </ul>
                </SidebarCard>
              </Reveal>

              <Reveal delay={240}>
                <div className="card p-6 bg-gradient-to-br from-navy/5 to-royal/5 border-royal/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><Key size={24} className="text-royal" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy">Book Free Visit</h3>
                      <p className="text-sm text-slate2/60">Accompanied visit & negotiation</p>
                    </div>
                  </div>
                  <button onClick={() => openQuote(`Book visit for ${hostel.name}`)} className="btn-primary w-full mb-3"><Key size={16} /> Book Visit Now</button>
                  <a href={`tel:${hostel.contactPhone}`} className="btn-ghost w-full justify-center mb-3"><Phone size={16} /> Call {hostel.contactPhone}</a>
                  <a href={whatsappLink(`Hello VidyaHelp, I want to book a visit for ${hostel.name}. Please help me.`)} target="_blank" rel="noreferrer" className="btn-ghost w-full justify-center bg-green-50 border-green-200 text-green-700 hover:bg-green-100"><ExternalLink size={16} /> WhatsApp Us</a>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

// Tab Components
function OverviewTab({ hostel }: { hostel: HostelListing }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Overview" title={hostel.name} />
        <div className="prose prose-slate max-w-none">
          <p className="text-slate2/80 leading-relaxed text-lg">{hostel.name} is a {hostel.type.toLowerCase()} {hostel.gender.toLowerCase()} hostel located in {hostel.area}, {hostel.city}. It offers {hostel.roomTypes.length} room types with rent ranging from ₹{hostel.rentRange.min.toLocaleString()} to ₹{hostel.rentRange.max.toLocaleString()} per month. The property is {hostel.verified ? 'physically verified by our team' : 'listed by the provider'} and has a rating of {hostel.rating}/5 based on {hostel.reviewsCount} reviews.</p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <SectionHead align="left" eyebrow="Highlights" title="Why Choose This Hostel" />
        <div className="grid gap-4 sm:grid-cols-2">
          {hostel.highlights.map((highlight, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 flex items-start gap-4 hover:border-royal/30 transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center"><CheckCircle2 size={18} className="text-accent" /></div>
                <p className="text-slate2/80 pt-0.5">{highlight}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Rules" title="House Rules" />
        <div className="grid gap-4 sm:grid-cols-2">
          {hostel.rules.map((rule, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-4 hover:border-royal/30 transition-colors flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-royal/10 flex items-center justify-center"><Shield size={18} className="text-royal" /></div>
                <p className="text-sm text-slate2/80 pt-0.5">{rule}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <SectionHead align="left" eyebrow="Location" title="Location Advantage" />
        <div className="card p-6 space-y-4">
          <div className="flex items-start gap-4"><MapPin size={22} className="text-royal mt-0.5 flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Full Address</dt><dd className="mt-1 text-sm text-slate2/80">{hostel.address}</dd></div></div>
          <div className="flex items-center gap-4"><Phone size={22} className="text-royal flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Phone</dt><dd className="mt-1 text-sm text-slate2/80"><a href={`tel:${hostel.contactPhone}`} className="text-royal hover:underline">{hostel.contactPhone}</a></dd></div></div>
          <div className="flex items-center gap-4"><Mail size={22} className="text-royal flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Email</dt><dd className="mt-1 text-sm text-slate2/80"><a href={`mailto:${hostel.contactEmail}`} className="text-royal hover:underline">{hostel.contactEmail}</a></dd></div></div>
          <p className="text-sm text-slate2/70 pt-2 border-t border-navy/10"><strong>Distance from colleges:</strong> {hostel.distanceFromColleges}. Major nearby colleges: {hostel.nearbyColleges.join(', ')}.</p>
        </div>
      </Reveal>
    </div>
  );
}

function RoomsTab({ hostel }: { hostel: HostelListing }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Rooms" title="Room Types & Rent" desc={`Choose from ${hostel.roomTypes.length} room configurations designed for student comfort and budget.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-6">
          {hostel.roomTypes.map((room, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-6 hover:border-royal/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy to-royal flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                      {room.occupancy.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-navy">{room.type}</h3>
                      <p className="mt-1 text-slate2/70">{room.occupancy} · {room.features.length} features included</p>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end md:flex-row gap-4">
                    <div className="text-right">
                      <p className="font-display text-3xl font-bold text-royal">₹{room.rent.toLocaleString()}</p>
                      <p className="text-sm text-slate2/60">per month</p>
                    </div>
                    <button onClick={() => openQuote(`Interested in ${room.type} at ${hostel.name} - ₹${room.rent}/month`)} className="btn-primary w-full md:w-auto"><Key size={16} /> Book This Room</button>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-navy/10">
                  <h4 className="font-semibold text-navy mb-3">Features Included</h4>
                  <div className="flex flex-wrap gap-2">
                    {room.features.map((feature, j) => (
                      <span key={j} className="px-3 py-1.5 text-sm font-semibold bg-mist text-navy rounded-lg flex items-center gap-2"><CheckCircle2 size={14} className="text-accent" />{feature}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Security Deposit: ₹{hostel.securityDeposit.toLocaleString()}</h3>
          <p className="text-sm text-slate2/70 mb-4">Refundable at move-out. Rent includes {hostel.features.meals ? 'meals, ' : ''}{hostel.features.wifi ? 'WiFi, ' : ''}{hostel.features.laundry ? 'laundry, ' : ''}and all listed amenities.</p>
          <button onClick={() => openQuote(`Room inquiry for ${hostel.name}`)} className="btn-primary"><Key size={16} /> Inquire About Availability</button>
        </div>
      </Reveal>
    </div>
  );
}

function AmenitiesTab({ hostel, allAmenities }: { hostel: HostelListing; allAmenities: { key: string; icon: LucideIcon; label: string; available: boolean }[] }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Amenities" title="All Amenities & Facilities" desc="Everything you need for comfortable student living, all included in your rent." />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allAmenities.map((amenity, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className={`card p-5 flex items-center gap-4 transition-colors ${amenity.available ? 'hover:border-royal/30' : 'opacity-50'}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${amenity.available ? 'bg-royal/10 text-royal' : 'bg-mist text-slate2/40'}`}>
                  <amenity.icon size={24} />
                </div>
                <div>
                  <h4 className={`font-semibold ${amenity.available ? 'text-navy' : 'text-slate2/50'}`}>{amenity.label}</h4>
                  <p className={`text-sm ${amenity.available ? 'text-green-600' : 'text-red-500'}`}>
                    {amenity.available ? 'Available' : 'Not Available'}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Details" title="Included Amenities Details" />
        <div className="grid gap-4 sm:grid-cols-2">
          {hostel.amenities.map((amenity, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-4 hover:border-royal/30 transition-colors flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center"><CheckCircle2 size={18} className="text-accent" /></div>
                <p className="text-slate2/80">{amenity}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function GalleryTab({ hostel, activeImage, setActiveImage }: { hostel: HostelListing; activeImage: number; setActiveImage: (n: number) => void }) {
  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Gallery" title="Photo Gallery" desc="Real photos of the hostel, rooms, common areas, and facilities." />
      </Reveal>

      <Reveal delay={80}>
        <div className="relative max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-4">
            <img src={hostel.images[activeImage]} alt={`${hostel.name} - Image ${activeImage + 1}`} className="w-full h-full object-cover" />
            {hostel.images.length > 1 && (
              <>
                <button onClick={() => setActiveImage((activeImage - 1 + hostel.images.length) % hostel.images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 text-navy flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                  <ArrowRight size={20} className="rotate-180" />
                </button>
                <button onClick={() => setActiveImage((activeImage + 1) % hostel.images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 text-navy flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                  <ArrowRight size={20} />
                </button>
              </>
            )}
          </div>
          {hostel.images.length > 1 && (
            <div className="flex justify-center gap-2 flex-wrap">
              {hostel.images.map((_, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === activeImage ? 'border-royal scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                  <img src={hostel.images[i]} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hostel.images.slice(1).map((img, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer" onClick={() => setActiveImage(i + 1)}>
                <img src={img} alt={`${hostel.name} gallery`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ArrowRight size={24} className="text-white" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function ReviewsTab({ hostel }: { hostel: HostelListing }) {
  const { openQuote } = useQuote();
  const sampleReviews = [
    { name: 'Rahul K.', course: 'B.Tech CSE', college: 'Nearby University', rating: 5, date: '2 months ago', text: 'Excellent hostel with great food and WiFi. The management is very responsive. Rooms are clean and spacious. Highly recommended for students!' },
    { name: 'Priya S.', course: 'MBA', college: 'Nearby University', rating: 4, date: '1 month ago', text: 'Good location near campus. Food could be better but overall satisfactory. Security is tight which is good for girls hostel. WiFi speed is decent.' },
    { name: 'Amit P.', course: 'B.Com', college: 'Nearby University', rating: 5, date: '3 months ago', text: 'Best hostel in the area! Gym, study room, laundry - everything included. Warden is friendly. Metro station is walking distance. Worth every rupee.' },
    { name: 'Sneha R.', course: 'BBA', college: 'Nearby University', rating: 4, date: '2 weeks ago', text: 'Clean rooms, good food variety. Only issue is water pressure sometimes. But maintenance team fixes issues quickly. Safe environment for girls.' },
  ];

  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Reviews" title="Student Reviews" desc={`${hostel.reviewsCount} verified reviews from students who stayed here.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <ReviewStat label="Overall" value={hostel.rating.toFixed(1)} max={5} />
          <ReviewStat label="Cleanliness" value="4.5" max={5} />
          <ReviewStat label="Food Quality" value="4.2" max={5} />
          <ReviewStat label="Safety" value="4.7" max={5} />
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="space-y-6">
          {sampleReviews.map((review, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-6 hover:border-royal/30 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy to-royal flex items-center justify-center text-white font-semibold text-lg">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy">{review.name}</h4>
                      <p className="text-sm text-slate2/60">{review.course} @ {review.college}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => i < review.rating ? <Star key={i} className="text-accent" size={16} fill="currentColor" /> : <Star key={i} className="text-slate2/30" size={16} />)}
                  </div>
                </div>
                <p className="text-slate2/80 leading-relaxed mb-4">{review.text}</p>
                <span className="text-xs text-slate2/50">{review.date}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20 text-center">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Write a Review</h3>
          <p className="text-sm text-slate2/70 mb-4">Stayed here? Help other students make informed decisions.</p>
          <button onClick={() => openQuote(`Review for ${hostel.name}`)} className="btn-primary"><Star size={16} /> Write Review</button>
        </div>
      </Reveal>
    </div>
  );
}

function ReviewStat({ label, value, max }: { label: string; value: string; max: number }) {
  const percentage = (parseFloat(value) / max) * 100;
  return (
    <div className="card p-5 text-center hover:border-royal/30 transition-colors">
      <div className="mb-3">
        <div className="relative w-24 h-24 mx-auto">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="48" cy="48" r="42" stroke="#e2e8f0" strokeWidth="6" fill="none" />
            <circle cx="48" cy="48" r="42" stroke="#0ea5e9" strokeWidth="6" fill="none" strokeDasharray={`${percentage * 2.64} 264`} strokeLinecap="round" className="transition-all duration-1000" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-2xl font-bold text-navy">{value}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-slate2/60 font-medium">{label}</p>
    </div>
  );
}

function BookingTab({ hostel }: { hostel: HostelListing }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Booking" title="Book Your Visit" desc="Schedule a free accompanied visit to see the hostel before you decide. Our counsellor will join you." />
      </Reveal>

      <Reveal delay={80}>
        <div className="card p-6 space-y-6">
          <h3 className="font-display text-lg font-semibold text-navy">Visit Booking Form</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-1">Full Name</label>
              <input type="text" placeholder="Your full name" className="input" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1">Phone Number</label>
              <input type="tel" placeholder="+91 9XXXXXXXXX" className="input" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1">Email</label>
              <input type="email" placeholder="your@email.com" className="input" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1">Preferred Date</label>
              <input type="date" className="input" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1">Preferred Time</label>
              <select className="input">
                <option>10:00 AM - 11:00 AM</option>
                <option>11:00 AM - 12:00 PM</option>
                <option>02:00 PM - 03:00 PM</option>
                <option>03:00 PM - 04:00 PM</option>
                <option>04:00 PM - 05:00 PM</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1">Accompanied By</label>
              <select className="input">
                <option>VidyaHelp Counsellor (Free)</option>
                <option>Parent/Guardian</option>
                <option>Self Visit</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-1">Room Type Interested</label>
              <select className="input">
                <option>Explore All Options</option>
                {hostel.roomTypes.map(r => <option key={r.type}>{r.type} - ₹{r.rent.toLocaleString()}/month</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-navy mb-1">Special Requirements / Notes</label>
              <textarea rows={3} placeholder="Any specific requirements, dietary needs, budget constraints..." className="input" />
            </div>
            <div className="sm:col-span-2">
              <button onClick={() => openQuote(`Visit booking for ${hostel.name}`)} className="btn-primary w-full sm:w-auto"><Key size={16} /> Confirm Booking</button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Process" title="What Happens After Booking?" />
        <div className="space-y-4">
          {[
            'Our team confirms your slot within 2 hours',
            'Counsellor contacts you to understand requirements',
            'Accompanied visit to hostel with room inspection',
            'Rent negotiation with management on your behalf',
            'Document verification & agreement explanation',
            'Move-in coordination & welcome kit'
          ].map((step, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 flex gap-4 hover:border-royal/30 transition-colors">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center font-semibold text-royal">{i + 1}</div>
                <div className="flex-1 pt-0.5">
                  <p className="text-slate2/80">{step}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Prefer WhatsApp?</h3>
          <p className="text-sm text-slate2/70 mb-4">Share your requirements on WhatsApp and we'll arrange everything.</p>
          <a href={whatsappLink(`Hello VidyaHelp, I want to book a visit for ${hostel.name} in ${hostel.city}. My preferred date is [date]. Please confirm.`)} target="_blank" rel="noreferrer" className="btn-ghost w-full sm:w-auto justify-center bg-green-50 border-green-200 text-green-700 hover:bg-green-100"><ExternalLink size={16} /> Book via WhatsApp</a>
        </div>
      </Reveal>
    </div>
  );
}

// Helper Components
function StatCard({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="p-4 md:p-6 text-center relative">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy/5 mb-3 ${color}`}>{icon}</div>
      <p className={`font-display text-2xl md:text-3xl font-bold ${color}`}>{value}</p>
      <p className="mt-1 text-xs text-slate2/60 font-medium">{label}</p>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-1/2 bg-navy/10 hidden md:block" />
    </div>
  );
}

function SidebarCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center text-royal">{icon}</div>
        <h3 className="font-display text-lg font-semibold text-navy">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}

function InfoRow({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60 flex-shrink-0">{label}</dt>
      <dd className={`font-semibold text-navy text-sm text-right ${valueClass}`}>{value}</dd>
    </div>
  );
}