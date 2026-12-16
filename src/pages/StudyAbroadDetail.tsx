import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, GraduationCap, Briefcase, DollarSign, TrendingUp, ArrowRight, CheckCircle2, Star, Shield, Plane, Award, Users, BookOpen, ExternalLink, Check, Sparkles, Building, Users as UsersIcon, Award as AwardIcon, GraduationCap as GraduationCapIcon, Target, Flag, CreditCard, Home, Clock, Globe, Phone } from 'lucide-react';
import { Seo, Reveal, SectionHead, CheckList, Eyebrow, PageHero } from '../components/ui';
import { studyAbroadDestinations, getStudyAbroadBySlug, StudyAbroadDestination } from '../data/education-services';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

export default function StudyAbroadDetail() {
  const { openQuote } = useQuote();
  const pathParts = window.location.pathname.split('/');
  const slug = pathParts[pathParts.length - 1];
  const destination = getStudyAbroadBySlug(slug);

  if (!destination) {
    return (
      <>
        <Seo title="Destination Not Found" description="The requested study destination could not be found." />
        <PageHero eyebrow="Error" title="Destination Not Found" desc="The study destination you are looking for does not exist." crumbs="Home / Education / Study Abroad" />
        <section className="py-24 bg-white">
          <div className="container-x">
            <div className="text-center max-w-md mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mist mb-6">
                <Globe className="text-royal/50" size={40} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-navy mb-3">Destination Not Found</h2>
              <p className="text-slate2/60 mb-8">The study destination you are looking for does not exist.</p>
              <Link to="/education/study-abroad" className="btn-primary"><ArrowLeft size={16} /> Back to Destinations</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const [activeTab, setActiveTab] = useState<'overview' | 'universities' | 'courses' | 'visa' | 'scholarships' | 'life'>('overview');

  const tabs = [
    { key: 'overview', label: 'Overview', icon: <BookOpen size={16} /> },
    { key: 'universities', label: 'Top Universities', icon: <GraduationCap size={16} /> },
    { key: 'courses', label: 'Popular Courses', icon: <Target size={16} /> },
    { key: 'visa', label: 'Visa Process', icon: <Shield size={16} /> },
    { key: 'scholarships', label: 'Scholarships', icon: <Award size={16} /> },
    { key: 'life', label: 'Student Life', icon: <Users size={16} /> },
  ];

  return (
    <>
      <Seo title={`Study in ${destination.name} - Universities, Courses, Visa, Scholarships`} description={`${destination.description} Free guidance on university selection, applications, visa, and scholarships for ${destination.name}.`} />
      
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
              <Link to="/education/study-abroad" className="hover:text-accent transition-colors">Study Abroad</Link>
              <span>/</span>
              <span className="text-white">{destination.name}</span>
            </nav>
            
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-royal/20 text-royal text-sm font-semibold mb-4">{destination.flag} {destination.name}</span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">Study in {destination.name}</h1>
                <p className="text-white/80 text-lg max-w-2xl mb-8 leading-relaxed">{destination.description}</p>
                
                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm text-white/70">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><GraduationCap size={14} />{destination.stats.universities}+ Universities</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><UsersIcon size={14} />{destination.stats.indianStudents} Indian Students</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><CheckCircle2 size={14} />{destination.stats.visaRate}% Visa Success</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Briefcase size={14} />Avg Salary: {destination.stats.avgSalary}</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 mt-8 lg:mt-0 lg:w-auto">
                <button onClick={() => openQuote(`Study in ${destination.name} counselling`)} className="btn-accent px-8 py-3.5 text-lg"><GraduationCap size={18} /> Free Counselling</button>
                <a href={`tel:+919391485316`} className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><Phone size={18} /> Call</a>
                <a href={whatsappLink(`Hello VidyaHelp, I want to study in ${destination.name}. Please guide me with university selection, applications, and visa process.`)} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><ExternalLink size={18} /> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-mist border-y border-navy/10 py-8">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
            <StatCard icon={<DollarSign />} value={destination.avgTuition} label="Avg Tuition/Year" color="text-navy" />
            <StatCard icon={<Home />} value={destination.livingCost} label="Living Cost/Year" color="text-royal" />
            <StatCard icon={<Plane />} value={destination.postStudyWork} label="Post-Study Work" color="text-accent" />
            <StatCard icon={<CheckCircle2 />} value={`${destination.stats.visaRate}%`} label="Visa Success Rate" color="text-navy" />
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
                <nav className="relative w-full min-w-0 max-w-full overflow-hidden" role="tablist" aria-label="Destination sections">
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
                {activeTab === 'overview' && <OverviewTab destination={destination} />}
                {activeTab === 'universities' && <UniversitiesTab destination={destination} />}
                {activeTab === 'courses' && <CoursesTab destination={destination} />}
                {activeTab === 'visa' && <VisaTab destination={destination} />}
                {activeTab === 'scholarships' && <ScholarshipsTab destination={destination} />}
                {activeTab === 'life' && <LifeTab destination={destination} />}
              </div>

              {/* Apply CTA */}
              <div className="mt-12 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-navy via-navy/90 to-royal text-white relative overflow-hidden">
                <div className="absolute inset-0 hero-grid-bg opacity-20" />
                <div className="relative max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-4">Ready to Apply?</div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">Start Your {destination.name} Journey</h3>
                  <p className="text-white/70 text-lg mb-6">Free expert counselling, university selection, application & visa support from VidyaHelp.</p>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => openQuote(`Apply to study in ${destination.name}`)} className="btn-accent px-6 py-3 text-lg"><GraduationCap size={18} /> Apply Now</button>
                    <a href={`tel:+919391485316`} className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><Phone size={18} /> Call Counsellor</a>
                    <a href={whatsappLink(`Hello VidyaHelp, I want to study in ${destination.name}. Please guide me with the complete process.`)} target="_blank" rel="noreferrer" className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 space-y-6">
              <Reveal>
                <SidebarCard title="Quick Facts" icon={<Sparkles size={18} />}>
                  <dl className="space-y-4">
                    <InfoRow label="Country" value={destination.name} />
                    <InfoRow label="Universities" value={`${destination.stats.universities}+`} />
                    <InfoRow label="Indian Students" value={destination.stats.indianStudents} />
                    <InfoRow label="Avg Tuition" value={destination.avgTuition} valueClass="text-royal font-semibold" />
                    <InfoRow label="Living Cost" value={destination.livingCost} valueClass="text-royal font-semibold" />
                    <InfoRow label="Visa Success" value={`${destination.stats.visaRate}%`} valueClass="text-accent font-semibold" />
                    <InfoRow label="Post-Study Work" value={destination.postStudyWork} valueClass="text-accent font-semibold" />
                    <InfoRow label="Avg Salary" value={destination.stats.avgSalary} valueClass="text-accent font-semibold" />
                  </dl>
                </SidebarCard>
              </Reveal>

              <Reveal delay={80}>
                <SidebarCard title="Why Choose {destination.name}?" icon={<Target size={18} />}>
                  <ul className="space-y-3">
                    {destination.whyChoose.slice(0, 6).map((reason, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate2/80">
                        <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={18} />
                        {reason}
                      </li>
                    ))}
                  </ul>
                  <Link to="#why-choose" className="mt-4 block text-center text-sm font-semibold text-royal hover:text-navy">View All Reasons <ArrowRight size={14} /></Link>
                </SidebarCard>
              </Reveal>

              <Reveal delay={160}>
                <div className="card p-6 bg-gradient-to-br from-navy/5 to-royal/5 border-royal/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><GraduationCap size={24} className="text-royal" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy">Free {destination.name} Counselling</h3>
                      <p className="text-sm text-slate2/60">Profile eval, shortlisting, SOP, visa</p>
                    </div>
                  </div>
                  <button onClick={() => openQuote(`Study in ${destination.name} counselling`)} className="btn-primary w-full mb-3"><GraduationCap size={16} /> Get Free Counselling</button>
                  <a href={`tel:+919391485316`} className="btn-ghost w-full justify-center mb-3"><Phone size={16} /> Call +91 9391485316</a>
                  <a href={whatsappLink(`Hello VidyaHelp, I want to study in ${destination.name}. Please guide me.`)} target="_blank" rel="noreferrer" className="btn-ghost w-full justify-center bg-green-50 border-green-200 text-green-700 hover:bg-green-100"><ExternalLink size={16} /> WhatsApp Us</a>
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
function OverviewTab({ destination }: { destination: StudyAbroadDestination }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Overview" title={destination.name} />
        <div className="prose prose-slate max-w-none">
          <p className="text-slate2/80 leading-relaxed text-lg">{destination.description}</p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div id="why-choose" className="scroll-mt-24">
          <SectionHead align="left" eyebrow="Key Highlights" title={`Why Indian Students Choose ${destination.name}`} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {destination.whyChoose.map((reason, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 flex items-start gap-4 hover:border-royal/30 transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center"><Check size={18} className="text-accent" /></div>
                <p className="text-slate2/80 pt-0.5">{reason}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="At a Glance" title="Quick Facts" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FactCard icon={<GraduationCapIcon />} label="Universities" value={`${destination.stats.universities}+`} />
          <FactCard icon={<UsersIcon />} label="Indian Students" value={destination.stats.indianStudents} />
          <FactCard icon={<CheckCircle2 />} label="Visa Success" value={`${destination.stats.visaRate}%`} />
          <FactCard icon={<Briefcase />} label="Avg Salary" value={destination.stats.avgSalary} />
        </div>
      </Reveal>

      <Reveal delay={240}>
        <SectionHead align="left" eyebrow="Costs" title="Tuition & Living Costs" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate2/60 border-b border-navy/10">
                <th className="pb-3 pr-4">Expense</th>
                <th className="pb-3">Annual Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Tuition Fees</td><td className="py-4 text-royal font-semibold">{destination.avgTuition}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Living Expenses</td><td className="py-4 text-royal font-semibold">{destination.livingCost}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Health Insurance</td><td className="py-4 text-slate2/80">Varies by country/university</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Visa Fees</td><td className="py-4 text-slate2/80">Country specific</td></tr>
            </tbody>
          </table>
        </div>
      </Reveal>
    </div>
  );
}

function UniversitiesTab({ destination }: { destination: StudyAbroadDestination }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Universities" title="Top Universities in {destination.name}" desc={`Explore ${destination.topUniversities.length}+ world-class universities with strong Indian student communities.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2">
          {destination.topUniversities.map((uni, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-5 hover:border-royal/30 hover:shadow-lg transition-all group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><GraduationCap size={24} className="text-royal" /></div>
                  <div className="flex-1">
                    <h4 className="font-display text-lg font-semibold text-navy group-hover:text-royal transition-colors">{uni}</h4>
                    <p className="mt-1 text-sm text-slate2/70">World-class research & teaching excellence</p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-slate2/60">
                      <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-accent" />High Indian student intake</span>
                      <span className="flex items-center gap-1"><Award size={12} className="text-accent" />Scholarships available</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Need Help Shortlisting?</h3>
          <p className="text-sm text-slate2/70 mb-4">Our counsellors match your profile with the best-fit universities based on academics, budget, career goals, and preferences.</p>
          <button onClick={() => openQuote(`University shortlisting for ${destination.name}`)} className="btn-primary"><GraduationCap size={16} /> Get Shortlisting Help</button>
        </div>
      </Reveal>
    </div>
  );
}

function CoursesTab({ destination }: { destination: StudyAbroadDestination }) {
  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Courses" title="Popular Courses in {destination.name}" desc="High-demand programs with excellent career outcomes and post-study work opportunities." />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destination.popularCourses.map((course, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-5 hover:border-royal/30 transition-colors h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center"><BookOpen size={20} className="text-royal" /></div>
                  <h4 className="font-display text-lg font-semibold text-navy">{course}</h4>
                </div>
                <p className="text-sm text-slate2/70">High employability · Strong industry links · Post-study work eligible</p>
                <div className="mt-4 pt-4 border-t border-navy/10 flex items-center justify-between">
                  <span className="text-sm text-royal font-semibold">Explore Specializations</span>
                  <ArrowRight size={14} className="text-royal" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Emerging Fields" title="Emerging & Future-Proof Courses" />
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            'Artificial Intelligence & Machine Learning',
            'Data Science & Business Analytics',
            'Cybersecurity & Information Security',
            'FinTech & Financial Engineering',
            'Renewable Energy & Sustainability',
            'Biotechnology & Bioinformatics',
            'Robotics & Automation',
            'Digital Marketing & E-Commerce'
          ].map((course, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-4 hover:border-royal/30 transition-colors flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center"><TrendingUp size={18} className="text-accent" /></div>
                <span className="text-sm font-semibold text-navy">{course}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function VisaTab({ destination }: { destination: StudyAbroadDestination }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Visa" title="Student Visa Process for {destination.name}" desc="Complete step-by-step visa guidance with document checklists, timelines, and mock interview preparation." />
      </Reveal>

      <Reveal delay={80}>
        <SectionHead align="left" eyebrow="Key Info" title="Visa Overview" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <VisaStat label="Visa Type" value={destination.name === 'United States' ? 'F-1' : destination.name === 'United Kingdom' ? 'Student Route' : destination.name === 'Canada' ? 'Study Permit' : destination.name === 'Australia' ? 'Subclass 500' : destination.name === 'Germany' ? 'Student Visa' : 'Stamp 2'} />
          <VisaStat label="Success Rate" value={`${destination.stats.visaRate}%`} />
          <VisaStat label="Processing Time" value="4-12 weeks" />
          <VisaStat label="Work Rights" value="Part-time during study" />
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Process" title="Step-by-Step Visa Process" />
        <div className="space-y-4">
          {[
            'Receive offer letter & pay tuition deposit',
            'Get CAS/I-20/Letter of Acceptance from university',
            'Prepare financial documents (bank statements, sponsors)',
            'Complete online visa application form',
            'Pay visa application fee & healthcare surcharge',
            'Book & attend biometrics appointment',
            'Submit passport & supporting documents',
            'Attend visa interview (if required)',
            'Track application & receive decision',
            'Collect passport with visa vignette'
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
        <SectionHead align="left" eyebrow="Documents" title="Required Documents Checklist" />
        <CheckList items={[
          'Valid passport (6+ months validity)',
          'University offer letter & CAS/I-20',
          'Academic transcripts & certificates',
          'English proficiency scores (IELTS/TOEFL/PTE)',
          'Standardized test scores (GRE/GMAT if required)',
          'Financial proof (bank statements, loan sanction, sponsor letters)',
          'TB test certificate (if applicable)',
          'Police clearance certificate',
          'Passport-size photographs',
          'Visa application fee receipt',
          'Statement of Purpose (SOP)',
          'Medical insurance proof'
        ]} />
      </Reveal>

      <Reveal delay={320}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Visa Interview Preparation</h3>
          <p className="text-sm text-slate2/70 mb-4">Mock interviews, expected questions, document organization, and confidence building sessions with our visa experts.</p>
          <button onClick={() => openQuote(`Visa help for ${destination.name}`)} className="btn-primary"><Shield size={16} /> Get Visa Guidance</button>
        </div>
      </Reveal>
    </div>
  );
}

function VisaStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-5 text-center hover:border-royal/30 transition-colors">
      <p className="font-display text-2xl font-bold text-navy">{value}</p>
      <p className="mt-1 text-sm text-slate2/60">{label}</p>
    </div>
  );
}

function ScholarshipsTab({ destination }: { destination: StudyAbroadDestination }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Scholarships" title="Scholarships for {destination.name}" desc={`${destination.scholarships.length}+ major scholarships available for Indian students. We help you identify, apply, and win funding.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destination.scholarships.map((scholarship, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-6 hover:border-royal/30 hover:shadow-lg transition-all h-full">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><Award size={24} className="text-royal" /></div>
                  <div className="flex-1">
                    <h4 className="font-display text-lg font-semibold text-navy">{scholarship}</h4>
                    <p className="mt-2 text-sm text-slate2/70">Merit-based / Need-based / Country-specific funding available</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Types" title="Scholarship Categories" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <AwardIcon />, label: "Merit-Based", desc: "Academic excellence awards" },
            { icon: <CreditCard />, label: "Need-Based", desc: "Financial need support" },
            { icon: <Flag />, label: "Government", desc: "Country-sponsored programs" },
            { icon: <Building />, label: "University", desc: "Institution-specific awards" }
          ].map((item, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 text-center hover:border-royal/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center mx-auto mb-3 text-royal">{item.icon}</div>
                <h4 className="font-semibold text-navy mb-1">{item.label}</h4>
                <p className="text-sm text-slate2/70">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Scholarship Application Support</h3>
          <p className="text-sm text-slate2/70 mb-4">Essay review, document prep, deadline tracking, and submission assistance for all eligible scholarships.</p>
          <button onClick={() => openQuote(`Scholarship help for ${destination.name}`)} className="btn-primary"><Award size={16} /> Get Scholarship Help</button>
        </div>
      </Reveal>
    </div>
  );
}

function LifeTab({ destination }: { destination: StudyAbroadDestination }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Life" title="Student Life in {destination.name}" desc="Experience the culture, community, and career opportunities awaiting you." />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: <UsersIcon />, title: "Indian Community", desc: `Thriving Indian diaspora (${destination.stats.indianStudents}) with cultural associations, festivals, and support networks.` },
            { icon: <Home />, title: "Accommodation", desc: "On-campus halls, private apartments, homestays - options for every budget and preference." },
            { icon: <CreditCard />, title: "Part-Time Work", desc: "20 hrs/week during term, full-time during breaks. Earn while you learn." },
            { icon: <Clock />, title: "Post-Study Work", desc: destination.postStudyWork },
            { icon: <Globe />, title: "Travel & Explore", desc: "Easy access to neighboring countries, rich history, and diverse landscapes." },
            { icon: <Shield />, title: "Safety & Support", desc: "World-class healthcare, student support services, and safe multicultural environments." }
          ].map((item, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card p-5 hover:border-royal/30 transition-colors h-full">
                <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center text-royal mb-4">{item.icon}</div>
                <h4 className="font-display text-lg font-semibold text-navy mb-2">{item.title}</h4>
                <p className="text-sm text-slate2/70">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Budget" title="Monthly Living Budget (Estimated)" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate2/60 border-b border-navy/10">
                <th className="pb-3 pr-4">Category</th>
                <th className="pb-3">Monthly Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {[
                { cat: 'Accommodation', cost: destination.name === 'United States' ? '$800-1,500' : destination.name === 'United Kingdom' ? '£600-1,200' : destination.name === 'Canada' ? 'CAD 800-1,500' : destination.name === 'Australia' ? 'AUD 1,000-1,800' : destination.name === 'Germany' ? '€400-800' : '€700-1,200' },
                { cat: 'Food & Groceries', cost: destination.name === 'United States' ? '$300-500' : destination.name === 'United Kingdom' ? '£200-400' : destination.name === 'Canada' ? 'CAD 300-500' : destination.name === 'Australia' ? 'AUD 400-600' : destination.name === 'Germany' ? '€200-350' : '€250-400' },
                { cat: 'Transport', cost: destination.name === 'United States' ? '$50-150' : destination.name === 'United Kingdom' ? '£50-150' : destination.name === 'Canada' ? 'CAD 100-150' : destination.name === 'Australia' ? 'AUD 100-200' : destination.name === 'Germany' ? '€50-100' : '€100-150' },
                { cat: 'Utilities & Internet', cost: destination.name === 'United States' ? '$100-200' : destination.name === 'United Kingdom' ? '£80-150' : destination.name === 'Canada' ? 'CAD 100-200' : destination.name === 'Australia' ? 'AUD 150-250' : destination.name === 'Germany' ? '€80-150' : '€100-180' },
                { cat: 'Personal & Misc', cost: destination.name === 'United States' ? '$200-400' : destination.name === 'United Kingdom' ? '£150-300' : destination.name === 'Canada' ? 'CAD 200-400' : destination.name === 'Australia' ? 'AUD 200-400' : destination.name === 'Germany' ? '€150-300' : '€200-350' }
              ].map((item, i) => (
                <tr key={i} className="hover:bg-mist"><td className="py-3 pr-4 font-semibold text-navy">{item.cat}</td><td className="py-3 text-royal font-semibold">{item.cost}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate2/60">Estimates vary by city and lifestyle. Major metros are typically 30-50% higher.</p>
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

function FactCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="card p-5 text-center hover:border-royal/30 transition-colors">
      <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center mx-auto mb-3 text-royal">{icon}</div>
      <p className="font-display text-2xl font-bold text-navy">{value}</p>
      <p className="mt-1 text-sm text-slate2/60">{label}</p>
    </div>
  );
}