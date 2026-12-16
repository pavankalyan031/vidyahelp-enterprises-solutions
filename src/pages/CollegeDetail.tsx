import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, GraduationCap, Building2, Award, IndianRupee, Briefcase, BookOpen, Home, Shield, Phone, Mail, Globe, Check, Sparkles, Building, Users as UsersIcon, Award as AwardIcon, GraduationCap as GraduationCapIcon, Search, ArrowRight, CheckCircle2, TrendingUp, ExternalLink } from 'lucide-react';
import { Seo, Reveal, SectionHead, CheckList, Eyebrow, PageHero } from '../components/ui';
import { colleges, getCollegeBySlug, College, CollegeCourse } from '../data/colleges';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

type TabKey = 'overview' | 'courses' | 'admission' | 'placements' | 'scholarships' | 'campus';

const tabs: { key: TabKey; label: string; icon: React.ReactNode; shortLabel: string }[] = [
  { key: 'overview', label: 'Overview', shortLabel: 'Overview', icon: <BookOpen size={16} /> },
  { key: 'courses', label: 'Courses & Fees', shortLabel: 'Courses', icon: <GraduationCap size={16} /> },
  { key: 'admission', label: 'Admission', shortLabel: 'Admission', icon: <Shield size={16} /> },
  { key: 'placements', label: 'Placements', shortLabel: 'Placements', icon: <Briefcase size={16} /> },
  { key: 'scholarships', label: 'Scholarships', shortLabel: 'Scholarships', icon: <Award size={16} /> },
  { key: 'campus', label: 'Campus & Hostel', shortLabel: 'Campus', icon: <Home size={16} /> },
];

export default function CollegeDetail() {
  const { openQuote } = useQuote();
  const pathParts = window.location.pathname.split('/');
  const slug = pathParts[pathParts.length - 1];
  const college = getCollegeBySlug(slug);

  if (!college) {
    return (
      <>
        <Seo title="College Not Found" description="The requested college could not be found." />
        <PageHero eyebrow="Error" title="College Not Found" desc="The college you are looking for does not exist or has been removed." crumbs="Home / Education / Colleges" />
        <section className="py-24 bg-white">
          <div className="container-x">
            <div className="text-center max-w-md mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mist mb-6">
                <GraduationCap className="text-royal/50" size={40} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-navy mb-3">College Not Found</h2>
              <p className="text-slate2/60 mb-8">The college you are looking for does not exist or has been removed.</p>
              <Link to="/education/colleges" className="btn-primary"><ArrowLeft size={16} /> Back to Colleges</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  return (
    <>
      <Seo title={`${college.name} [${college.shortName}] - Admission, Courses, Fees, Placements`} description={`${college.description} Get free admission guidance, counselling, and application support from VidyaHelp Enterprises Solutions.`} />
      
      {/* Hero Header */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 hero-grid-bg opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/70 to-transparent" />
        <div className="container-x">
          <div className="relative py-12 md:py-16">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-8" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <span>/</span>
              <Link to="/education" className="hover:text-accent transition-colors">Education</Link>
              <span>/</span>
              <Link to="/education/colleges" className="hover:text-accent transition-colors">Colleges</Link>
              <span>/</span>
              <span className="text-white font-medium truncate max-w-xs">{college.name}</span>
            </nav>
            
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-royal/20 text-royal text-sm font-semibold mb-4">{college.shortName} · VidyaHelp Partner</span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">{college.name}</h1>
                <p className="text-white/80 text-lg max-w-2xl mb-8 leading-relaxed">{college.description}</p>
                
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm text-white/70">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><MapPin size={14} />{college.location}, {college.state}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><GraduationCap size={14} />Est. {college.established}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Building2 size={14} />{college.type}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Shield size={14} />{college.approvals.slice(0, 3).join(', ')}{college.approvals.length > 3 ? ` +${college.approvals.length - 3}` : ''}</span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8 lg:mt-0 lg:w-auto">
                <button onClick={() => openQuote(`Admission enquiry for ${college.name}`)} className="btn-accent px-8 py-3.5 text-lg"><Briefcase size={18} /> Apply Now</button>
                <a href={`tel:+919391485316`} className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><Phone size={18} /> Call</a>
                <a href={whatsappLink(`Hello VidyaHelp, I want to apply to ${college.name} [${college.shortName}]. Please guide me.`)} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><ExternalLink size={18} /> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-mist border-y border-navy/10 py-8">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
            <StatCard icon={<GraduationCapIcon size={24} />} value={`${college.stats.courses}+`} label="Courses Offered" color="text-navy" />
            <StatCard icon={<IndianRupee size={24} />} value={`₹${college.stats.minFee.toLocaleString()}+`} label="Fees From / Sem" color="text-royal" />
            <StatCard icon={<AwardIcon size={24} />} value={college.stats.highestPackage} label="Highest Package" color="text-accent" />
            <StatCard icon={<UsersIcon size={24} />} value={`${college.stats.companiesVisited}+`} label="Companies Visited" color="text-navy" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-x">
          <div className="grid min-w-0 gap-10 lg:grid-cols-[1fr_320px]">
            {/* Main Content Area */}
            <div className="min-w-0">
              {/* Tabs */}
              <div className="mb-8 min-w-0 max-w-full">
                <nav className="relative w-full min-w-0 max-w-full overflow-hidden" role="tablist" aria-label="College sections">
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-navy/10" />
                  <div className="relative z-10 flex w-full min-w-0 max-w-full flex-nowrap gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
                    {tabs.map((tab) => (
                      <button
                        key={tab.key}
                        role="tab"
                        aria-selected={activeTab === tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-t-lg px-5 py-4 text-sm font-semibold transition-all ${activeTab === tab.key
                          ? 'text-royal bg-white border-b-2 border-royal -mb-px shadow-sm'
                          : 'text-slate2/60 hover:text-navy hover:bg-mist'}`}
                      >
                        {tab.icon}
                        <span className="hidden sm:inline">{tab.label}</span>
                        <span className="sm:hidden">{tab.shortLabel}</span>
                      </button>
                    ))}
                  </div>
                </nav>
              </div>

              {/* Tab Panels */}
              <div role="tabpanel" aria-label={activeTab} className="animate-fade-in">
                {activeTab === 'overview' && <OverviewTab college={college} />}
                {activeTab === 'courses' && <CoursesTab college={college} />}
                {activeTab === 'admission' && <AdmissionTab college={college} />}
                {activeTab === 'placements' && <PlacementsTab college={college} />}
                {activeTab === 'scholarships' && <ScholarshipsTab college={college} />}
                {activeTab === 'campus' && <CampusTab college={college} />}
              </div>

              {/* Apply CTA at bottom */}
              <div className="mt-12 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-navy via-navy/90 to-royal text-white relative overflow-hidden">
                <div className="absolute inset-0 hero-grid-bg opacity-20" />
                <div className="relative max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-4">Ready to Apply?</div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">Start Your Journey at {college.name}</h3>
                  <p className="text-white/70 text-lg mb-6">Get free expert counselling, admission guidance, and application support from VidyaHelp.</p>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => openQuote(`Apply to ${college.name} [${college.shortName}]`)} className="btn-accent px-6 py-3 text-lg"><Briefcase size={18} /> Apply Now</button>
                    <a href={`tel:+919391485316`} className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><Phone size={18} /> Call Counsellor</a>
                    <a href={whatsappLink(`Hello VidyaHelp, I want to apply to ${college.name} [${college.shortName}]. Please guide me with admission process, fees, and scholarships.`)} target="_blank" rel="noreferrer" className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 space-y-6">
              {/* Quick Info Card */}
              <Reveal>
                <SidebarCard title="Quick Facts" icon={<Sparkles size={18} />}>
                  <dl className="space-y-4">
                    <InfoRow label="University" value={college.name} />
                    <InfoRow label="Short Name" value={college.shortName} />
                    <InfoRow label="Type" value={college.type} />
                    <InfoRow label="Established" value={college.established.toString()} />
                    <InfoRow label="Location" value={`${college.location}, ${college.state}`} />
                    <InfoRow label="Approvals" value={college.approvals.join(', ')} />
                    <InfoRow label="Courses" value={`${college.stats.courses}+`} />
                    <InfoRow label="Fees From" value={`₹${college.stats.minFee.toLocaleString()}/sem`} valueClass="text-royal font-semibold" />
                    <InfoRow label="Highest Package" value={college.stats.highestPackage} valueClass="text-accent font-semibold" />
                    <InfoRow label="Companies Visited" value={`${college.stats.companiesVisited}+`} />
                  </dl>
                </SidebarCard>
              </Reveal>

              {/* Contact Card */}
              <Reveal delay={80}>
                <SidebarCard title="University Contact" icon={<Building size={18} />}>
                  <address className="not-italic text-sm text-slate2/80 space-y-3">
                    <div className="flex items-start gap-3"><MapPin size={18} className="text-royal mt-0.5 flex-shrink-0" /><div className="text-slate2/70">{college.contact.address}</div></div>
                    <div className="flex items-center gap-3"><Phone size={18} className="text-royal flex-shrink-0" /><a href={`tel:${college.contact.phone}`} className="text-royal hover:underline text-sm">{college.contact.phone}</a></div>
                    <div className="flex items-center gap-3"><Mail size={18} className="text-royal flex-shrink-0" /><a href={`mailto:${college.contact.email}`} className="text-royal hover:underline text-sm">{college.contact.email}</a></div>
                    <div className="flex items-center gap-3"><Globe size={18} className="text-royal flex-shrink-0" /><a href={college.contact.website} target="_blank" rel="noreferrer" className="text-royal hover:underline text-sm">{college.contact.website}</a></div>
                  </address>
                </SidebarCard>
              </Reveal>

              {/* Apply Card */}
              <Reveal delay={160}>
                <div className="card p-6 bg-gradient-to-br from-navy/5 to-royal/5 border-royal/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><Briefcase size={24} className="text-royal" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy">Apply Through VidyaHelp</h3>
                      <p className="text-sm text-slate2/60">Free end-to-end support</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate2/70 mb-5">Free counselling, application assistance, scholarship guidance, and admission support.</p>
                  <button onClick={() => openQuote(`Apply to ${college.name} [${college.shortName}]`)} className="btn-primary w-full mb-3"><Briefcase size={16} /> Apply Now</button>
                  <a href={`tel:+919391485316`} className="btn-ghost w-full justify-center mb-3"><Phone size={16} /> Call +91 9391485316</a>
                  <a href={whatsappLink(`Hello VidyaHelp, I want to apply to ${college.name} [${college.shortName}]. Please guide me.`)} target="_blank" rel="noreferrer" className="btn-ghost w-full justify-center bg-green-50 border-green-200 text-green-700 hover:bg-green-100"><ExternalLink size={16} /> WhatsApp Us</a>
                </div>
              </Reveal>

              {/* Partner Colleges */}
              <Reveal delay={240}>
                <SidebarCard title="Other Partner Colleges" icon={<GraduationCapIcon size={18} />}>
                  <div className="space-y-3">
                    {colleges.filter(c => c.id !== college.id).slice(0, 5).map(c => (
                      <Link key={c.id} to={`/education/colleges/${c.slug}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-mist transition-all group">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-mist ring-1 ring-navy/10 group-hover:ring-royal/30 transition-colors">
                          <img src={c.logo} alt="" className="w-full h-full object-cover" loading="lazy" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-navy truncate group-hover:text-royal transition-colors">{c.name}</p>
                          <p className="text-[11px] text-slate2/60">{c.location}, {c.state} · {c.stats.courses} courses</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link to="/education/colleges" className="mt-3 block text-center text-sm font-semibold text-royal hover:text-navy transition-colors">View All Colleges <ArrowRight size={14} /></Link>
                </SidebarCard>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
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

// Tab Components
function OverviewTab({ college }: { college: College }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="About" title={college.name} />
        <div className="prose prose-slate max-w-none">
          <p className="text-slate2/80 leading-relaxed text-lg">{college.about}</p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <SectionHead align="left" eyebrow="Highlights" title="Key Highlights" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(college.highlights).map(([key, value]) => (
            <div key={key} className="card p-5 hover:border-royal/30 transition-colors">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
              <dd className="mt-2 font-semibold text-navy text-lg">{value}</dd>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Why Choose" title={`Why Choose ${college.name}?`} />
        <div className="grid gap-4 sm:grid-cols-2">
          {college.whyChoose.map((reason, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 flex items-start gap-4 hover:border-royal/30 transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center"><Check size={18} className="text-accent" /></div>
                <p className="text-slate2/80 pt-0.5">{reason}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <SectionHead align="left" eyebrow="Rankings" title="Rankings & Recognitions" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate2/60 border-b border-navy/10">
                <th className="pb-3 pr-4">Ranking Body</th>
                <th className="pb-3 pr-4">Rank / Category</th>
                <th className="pb-3">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {college.rankings.map((r, i) => (
                <Reveal key={i} delay={i * 50}>
                  <tr className="hover:bg-mist transition-colors">
                    <td className="py-4 pr-4 font-semibold text-navy">{r.body}</td>
                    <td className="py-4 pr-4 text-royal font-semibold">{r.rank}</td>
                    <td className="py-4 text-slate2/60">{r.year}</td>
                  </tr>
                </Reveal>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal delay={320}>
        <SectionHead align="left" eyebrow="Contact" title="University Contact Details" />
        <div className="card p-6 space-y-4">
          <div className="flex items-start gap-4"><MapPin size={22} className="text-royal mt-0.5 flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Address</dt><dd className="mt-1 text-sm text-slate2/80">{college.contact.address}</dd></div></div>
          <div className="flex items-center gap-4"><Phone size={22} className="text-royal flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Phone</dt><dd className="mt-1 text-sm text-slate2/80"><a href={`tel:${college.contact.phone}`} className="text-royal hover:underline">{college.contact.phone}</a></dd></div></div>
          <div className="flex items-center gap-4"><Mail size={22} className="text-royal flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Email</dt><dd className="mt-1 text-sm text-slate2/80"><a href={`mailto:${college.contact.email}`} className="text-royal hover:underline">{college.contact.email}</a></dd></div></div>
          <div className="flex items-center gap-4"><Globe size={22} className="text-royal flex-shrink-0" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">Website</dt><dd className="mt-1 text-sm text-slate2/80"><a href={college.contact.website} target="_blank" rel="noreferrer" className="text-royal hover:underline">{college.contact.website}</a></dd></div></div>
        </div>
      </Reveal>
    </div>
  );
}

function CoursesTab({ college }: { college: College }) {
  const [filter, setFilter] = useState<'all' | 'UG' | 'PG' | 'Doctorate'>('all');
  const [search, setSearch] = useState('');

  const filtered = college.courses.filter(c => {
    if (filter !== 'all' && c.level !== filter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.specialization.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Programs" title="Courses & Fee Structure" desc={`Explore ${college.courses.length} programs across undergraduate, postgraduate, and doctoral levels.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="card p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <label htmlFor="course-search" className="sr-only">Search courses</label>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input id="course-search" type="text" placeholder="Search courses, specializations..." value={search} onChange={e => setSearch(e.target.value)} className="input pl-12 text-lg py-3" />
            </div>
            <div className="w-full sm:w-auto">
              <label htmlFor="level-filter" className="sr-only">Filter by level</label>
              <select id="level-filter" value={filter} onChange={e => setFilter(e.target.value as any)} className="input text-lg py-3 w-full">
                <option value="all">All Levels</option>
                <option value="UG">Undergraduate</option>
                <option value="PG">Postgraduate</option>
                <option value="Doctorate">Doctorate</option>
              </select>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <p className="text-sm text-slate2/60">Showing <strong className="text-navy">{filtered.length}</strong> of <strong className="text-navy">{college.courses.length}</strong> courses</p>
      </Reveal>

      <Reveal delay={240}>
        <div className="overflow-x-auto rounded-xl border border-navy/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate2/60 bg-mist border-b border-navy/10">
                <th className="p-4">Course</th>
                <th className="p-4">Specialization</th>
                <th className="p-4">Level</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Fee / Semester</th>
                <th className="p-4">Eligibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5 bg-white">
              {filtered.map((course, i) => (
                <tr key={i} className="hover:bg-mist/50 transition-colors">
                  <td className="p-4 font-semibold text-navy">{course.name}</td>
                  <td className="p-4 text-slate2/80">{course.specialization}</td>
                  <td className="p-4">
                    <span className={`inline-flex px-3 py-1 text-[11px] font-semibold rounded-full ${course.level === 'UG' ? 'bg-blue-50 text-blue-700' : course.level === 'PG' ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}`}>{course.level}</span>
                  </td>
                  <td className="p-4 text-slate2/60">{course.duration}</td>
                  <td className="p-4 font-semibold text-royal">₹{course.feePerSemester.toLocaleString()}</td>
                  <td className="p-4 text-slate2/60 max-w-xs truncate">{course.eligibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      {filtered.length === 0 && (
        <Reveal>
          <div className="text-center py-16">
            <Search className="mx-auto text-royal/50" size={48} />
            <p className="mt-4 text-slate2/60">No courses match your filters.</p>
          </div>
        </Reveal>
      )}
    </div>
  );
}

function AdmissionTab({ college }: { college: College }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Admission" title="Admission Process" desc="Understand the step-by-step admission procedure and requirements." />
        <div className="prose prose-slate max-w-none">
          <p className="text-slate2/80 leading-relaxed text-lg">Admission to {college.name} is based on entrance examination ({college.shortName} Entrance Test / National Level Exams) followed by counselling. The university conducts its own entrance exam in multiple phases. Early applicants receive additional scholarship benefits.</p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <SectionHead align="left" eyebrow="Eligibility" title="Eligibility Criteria by Program" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {college.courses.slice(0, 9).map((course, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 hover:border-royal/30 transition-colors h-full">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex px-2 py-1 text-[10px] font-semibold rounded-full ${course.level === 'UG' ? 'bg-blue-50 text-blue-700' : course.level === 'PG' ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}`}>{course.level}</span>
                </div>
                <h4 className="font-semibold text-navy mb-2">{course.name} - {course.specialization}</h4>
                <p className="text-sm text-slate2/70">{course.eligibility}</p>
                <p className="mt-2 text-xs text-royal font-medium">₹{course.feePerSemester.toLocaleString()}/sem · {course.duration}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Process" title="How to Apply - Step by Step" />
        <div className="space-y-4">
          {[
            'Register online on the official university admission portal',
            'Fill the application form with personal and academic details',
            'Upload required documents (mark sheets, certificates, photos, signature)',
            'Pay the application fee online (typically ₹1,000 - ₹2,000)',
            'Select entrance exam date and centre (if applicable)',
            'Appear for the entrance examination on scheduled date',
            'Check results online / via email/SMS',
            'If qualified, attend counselling and pay seat acceptance fee',
            'Complete document verification and final admission formalities',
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
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><Briefcase size={24} className="text-royal" /></div>
            <div className="flex-1">
              <h3 className="font-display text-lg font-semibold text-navy">Need Help with Admission?</h3>
              <p className="mt-1 text-sm text-slate2/70">Our counsellors guide you through the entire process — form filling, document prep, exam preparation, and counselling.</p>
              <button onClick={() => openQuote(`Admission help for ${college.name}`)} className="btn-primary mt-4"><Briefcase size={16} /> Get Admission Help</button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function PlacementsTab({ college }: { college: College }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Placements" title="Placement Overview" desc="Impressive placement records with top global companies recruiting regularly." />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCardLarge icon={<AwardIcon size={28} />} value={college.placements.highestPackage} label="Highest Package" color="text-accent" />
          <StatCardLarge icon={<IndianRupee size={28} />} value={college.placements.avgPackage} label="Average Package" color="text-royal" />
          <StatCardLarge icon={<Building2 size={28} />} value={`${college.placements.companiesVisited}+`} label="Companies Visited" color="text-navy" />
          <StatCardLarge icon={<UsersIcon size={28} />} value={`${college.placements.placementsOffered}+`} label="Offers Made" color="text-green-600" />
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Highlights" title="Placement Highlights" />
        <div className="grid gap-4 sm:grid-cols-2">
          {college.placements.highlights.map((highlight, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 flex items-start gap-4 hover:border-royal/30 transition-colors">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><TrendingUp size={20} className="text-accent" /></div>
                <p className="text-slate2/80 pt-0.5">{highlight}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <SectionHead align="left" eyebrow="Recruiters" title="Top Recruiters" />
        <div className="flex flex-wrap gap-2">
          {college.placements.topRecruiters.map((r, i) => (
            <Reveal key={i} delay={i * 30}>
              <span className="px-4 py-2 text-sm font-semibold bg-white border border-navy/10 rounded-lg hover:border-royal/30 hover:bg-royal/5 hover:text-royal transition-all">{r}</span>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={320}>
        <SectionHead align="left" eyebrow="Details" title="Placement Details" />
        <div className="card p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DetailItem label="Companies Visited" value={`${college.placements.companiesVisited}+`} />
            <DetailItem label="Placements Offered" value={`${college.placements.placementsOffered}+`} />
            <DetailItem label="Highest Package" value={college.placements.highestPackage} valueClass="text-accent" />
            <DetailItem label="Average Package" value={college.placements.avgPackage} valueClass="text-royal" />
          </div>
          <p className="text-sm text-slate2/70 pt-2 border-t border-navy/10">The dedicated placement cell provides pre-placement training, mock interviews, resume workshops, and industry interaction sessions from the first year.</p>
        </div>
      </Reveal>
    </div>
  );
}

function StatCardLarge({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="card p-6 text-center hover:border-royal/30 transition-colors">
      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy/5 mb-4 ${color}`}>{icon}</div>
      <p className={`font-display text-3xl font-bold ${color}`}>{value}</p>
      <p className="mt-1 text-sm text-slate2/60 font-medium">{label}</p>
    </div>
  );
}

function DetailItem({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="text-center p-4 bg-mist/50 rounded-xl">
      <dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">{label}</dt>
      <dd className={`mt-1 font-display text-xl font-bold text-navy ${valueClass}`}>{value}</dd>
    </div>
  );
}

function ScholarshipsTab({ college }: { college: College }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Scholarships" title="Scholarships & Financial Aid" desc={`${college.name} offers various scholarships based on merit, entrance exam performance, sports achievements, and special categories.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {college.scholarships.map((s, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-6 hover:border-royal/30 hover:shadow-lg transition-all h-full">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><Award size={24} className="text-royal" /></div>
                  <div className="flex-1">
                    <h4 className="font-display text-lg font-semibold text-navy">{s.name}</h4>
                    <p className="mt-2 text-sm text-slate2/70">{s.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><Award size={24} className="text-royal" /></div>
            <div className="flex-1">
              <h3 className="font-display text-lg font-semibold text-navy">Check Your Scholarship Eligibility</h3>
              <p className="mt-1 text-sm text-slate2/70">Our counsellors can help you identify and apply for all eligible scholarships at {college.name}.</p>
              <button onClick={() => openQuote(`Scholarship guidance for ${college.name}`)} className="btn-primary mt-4"><Award size={16} /> Check Eligibility</button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function CampusTab({ college }: { college: College }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Campus" title="Campus Infrastructure" desc="World-class facilities spread across a sprawling campus designed for holistic development." />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(college.highlights).filter(([k]) => ['campusArea', 'library', 'eBooks', 'eJournals', 'industryPartnerships', 'departments', 'hostelCapacity', 'distanceFromCity'].includes(k)).map(([key, value]) => (
            <Reveal key={key} delay={80}>
              <div className="card p-5 text-center hover:border-royal/30 transition-colors">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate2/60">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                <dd className="mt-2 font-semibold text-navy text-lg">{value}</dd>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Hostel" title="Hostel Facilities & Fees" />
        <div className="card p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate2/60 border-b border-navy/10">
                  <th className="p-4">Room Type</th>
                  <th className="p-4">Non-AC (Per Annum)</th>
                  <th className="p-4">AC (Per Annum)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/5">
                {college.hostelFees.map((h, i) => (
                  <tr key={i} className="hover:bg-mist/50 transition-colors">
                    <td className="p-4 font-semibold text-navy">{h.type}</td>
                    <td className="p-4 text-slate2/60">{h.nonAC}</td>
                    <td className="p-4 text-slate2/60">{h.ac || 'Not Available'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate2/60">Fees are indicative and subject to change. Includes mess charges for most room types. Contact us for latest details.</p>
        </div>
      </Reveal>

      <Reveal delay={240}>
        <SectionHead align="left" eyebrow="Gallery" title="Campus Gallery" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {college.gallery.map((img, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                <img src={img} alt={`${college.name} campus`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </div>
  );
}