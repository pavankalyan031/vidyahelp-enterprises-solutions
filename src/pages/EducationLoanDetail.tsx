import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Percent, Banknote, Clock, Shield, CheckCircle2, ExternalLink, Phone, GraduationCap, FileText, Home, CreditCard, Users, Calculator, ArrowRight, Check } from 'lucide-react';
import { Seo, Reveal, SectionHead, CheckList, PageHero } from '../components/ui';
import { educationLoanProviders, getLoanProviderBySlug, EducationLoanProvider } from '../data/education-services';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

export default function EducationLoanDetail() {
  const { openQuote } = useQuote();
  const pathParts = window.location.pathname.split('/');
  const slug = pathParts[pathParts.length - 1];
  const provider = getLoanProviderBySlug(slug);

  if (!provider) {
    return (
      <>
        <Seo title="Loan Provider Not Found" description="The requested education loan provider could not be found." />
        <PageHero eyebrow="Error" title="Loan Provider Not Found" desc="The loan provider you are looking for does not exist." crumbs="Home / Education / Education Loans" />
        <section className="py-24 bg-white">
          <div className="container-x">
            <div className="text-center max-w-md mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mist mb-6">
                <CreditCard className="text-royal/50" size={40} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-navy mb-3">Loan Provider Not Found</h2>
              <p className="text-slate2/60 mb-8">The loan provider you are looking for does not exist.</p>
              <Link to="/education/education-loans" className="btn-primary"><ArrowLeft size={16} /> Back to Loans</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const [activeTab, setActiveTab] = useState<'overview' | 'eligibility' | 'documents' | 'features' | 'calculator'>('overview');

  const tabs = [
    { key: 'overview', label: 'Overview', icon: <CreditCard size={16} /> },
    { key: 'eligibility', label: 'Eligibility', icon: <CheckCircle2 size={16} /> },
    { key: 'documents', label: 'Documents', icon: <FileText size={16} /> },
    { key: 'features', label: 'Features', icon: <Shield size={16} /> },
    { key: 'calculator', label: 'EMI Calculator', icon: <Calculator size={16} /> },
  ];

  return (
    <>
      <Seo title={`${provider.name} Education Loan - Rates, Eligibility, Apply`} description={`${provider.description} Interest rate: ${provider.interestRate}. Max amount: ${provider.maxAmount}. Free guidance & application support.`} />
      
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
              <Link to="/education/education-loans" className="hover:text-accent transition-colors">Education Loans</Link>
              <span>/</span>
              <span className="text-white">{provider.name}</span>
            </nav>
            
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/20 bg-white p-2">
                    <img src={provider.logo} alt={`${provider.name} logo`} className="h-full w-full object-contain" />
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${provider.type === 'Public Bank' ? 'bg-green-500/20 text-green-400' : provider.type === 'Private Bank' ? 'bg-blue-500/20 text-blue-400' : provider.type === 'NBFC' ? 'bg-purple-500/20 text-purple-400' : 'bg-orange-500/20 text-orange-400'}`}>{provider.type}</span>
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">{provider.name} Education Loan</h1>
                <p className="text-white/80 text-lg max-w-2xl mb-8 leading-relaxed">{provider.description}</p>
                
                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm text-white/70">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Percent size={14} />Rate: {provider.interestRate}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Banknote size={14} />Max: {provider.maxAmount}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Clock size={14} />Tenure: {provider.repaymentTenure}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"><Shield size={14} />Collateral: {provider.collateralRequired ? 'Required' : 'Not Required'}</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 mt-8 lg:mt-0 lg:w-auto">
                <button onClick={() => openQuote(`Education loan from ${provider.name}`)} className="btn-accent px-8 py-3.5 text-lg"><GraduationCap size={18} /> Apply Now</button>
                <a href={`tel:+919391485316`} className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><Phone size={18} /> Call</a>
                <a href={whatsappLink(`Hello VidyaHelp, I want to apply for education loan from ${provider.name}. Please guide me.`)} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3.5 text-lg !border-white/30 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><ExternalLink size={18} /> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-mist border-y border-navy/10 py-8">
        <div className="container-x">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-1">
            <StatCard icon={<Percent />} value={provider.interestRate} label="Interest Rate" color="text-navy" />
            <StatCard icon={<Banknote />} value={provider.maxAmount} label="Max Loan" color="text-royal" />
            <StatCard icon={<Clock />} value={provider.repaymentTenure} label="Repayment Tenure" color="text-accent" />
            <StatCard icon={<Shield />} value={provider.processingFee} label="Processing Fee" color="text-navy" />
            <StatCard icon={<CheckCircle2 />} value={`${provider.stats.rating}/5`} label="Rating ({provider.stats.customers})" color="text-accent" />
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
                <nav className="relative w-full min-w-0 max-w-full overflow-hidden" role="tablist" aria-label="Loan sections">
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
                {activeTab === 'overview' && <OverviewTab provider={provider} />}
                {activeTab === 'eligibility' && <EligibilityTab provider={provider} />}
                {activeTab === 'documents' && <DocumentsTab provider={provider} />}
                {activeTab === 'features' && <FeaturesTab provider={provider} />}
                {activeTab === 'calculator' && <CalculatorTab provider={provider} />}
              </div>

              {/* Apply CTA */}
              <div className="mt-12 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-navy via-navy/90 to-royal text-white relative overflow-hidden">
                <div className="absolute inset-0 hero-grid-bg opacity-20" />
                <div className="relative max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-4">Ready to Apply?</div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">Get Your {provider.name} Education Loan</h3>
                  <p className="text-white/70 text-lg mb-6">Free comparison, eligibility check, document prep, and application support from VidyaHelp.</p>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => openQuote(`Apply for ${provider.name} education loan`)} className="btn-accent px-6 py-3 text-lg"><GraduationCap size={18} /> Apply Now</button>
                    <a href={`tel:+919391485316`} className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><Phone size={18} /> Call Expert</a>
                    <a href={whatsappLink(`Hello VidyaHelp, I want to apply for ${provider.name} education loan. Please help me with eligibility and application.`)} target="_blank" rel="noreferrer" className="btn-ghost px-6 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 space-y-6">
              <Reveal>
                <SidebarCard title="Key Details" icon={<CreditCard size={18} />}>
                  <dl className="space-y-4">
                    <InfoRow label="Provider" value={provider.name} />
                    <InfoRow label="Type" value={provider.type} />
                    <InfoRow label="Interest Rate" value={provider.interestRate} valueClass="text-royal font-semibold" />
                    <InfoRow label="Max Loan Amount" value={provider.maxAmount} valueClass="text-royal font-semibold" />
                    <InfoRow label="Processing Fee" value={provider.processingFee} valueClass="text-slate2/80" />
                    <InfoRow label="Moratorium Period" value={provider.moratoriumPeriod} valueClass="text-slate2/80" />
                    <InfoRow label="Repayment Tenure" value={provider.repaymentTenure} valueClass="text-slate2/80" />
                    <InfoRow label="Collateral Required" value={provider.collateralRequired ? 'Yes' : 'No'} valueClass={provider.collateralRequired ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'} />
                    <InfoRow label="Co-applicant Required" value={provider.coApplicantRequired ? 'Yes' : 'No'} valueClass={provider.coApplicantRequired ? 'text-slate2/80' : 'text-green-600 font-semibold'} />
                    <InfoRow label="Customers Served" value={provider.stats.customers} valueClass="text-slate2/80" />
                    <InfoRow label="Total Disbursed" value={provider.stats.disbursed} valueClass="text-accent font-semibold" />
                  </dl>
                </SidebarCard>
              </Reveal>

              <Reveal delay={80}>
                <SidebarCard title="Pros & Cons" icon={<CheckCircle2 size={18} />}>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-navy mb-2 flex items-center gap-2"><Check className="text-green-600" size={18} /> Pros</h4>
                      <ul className="space-y-1 text-sm text-slate2/70">
                        {provider.pros.slice(0, 5).map((p, i) => (
                          <li key={i} className="flex items-start gap-2"><Check className="text-green-600 flex-shrink-0 mt-0.5" size={14} />{p}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-navy/10">
                      <h4 className="font-semibold text-navy mb-2 flex items-center gap-2 text-red-600">Cons</h4>
                      <ul className="space-y-1 text-sm text-slate2/70">
                        {provider.cons.slice(0, 3).map((c, i) => (
                          <li key={i} className="flex items-start gap-2"><span className="text-red-600 flex-shrink-0 mt-0.5">•</span>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SidebarCard>
              </Reveal>

              <Reveal delay={160}>
                <div className="card p-6 bg-gradient-to-br from-navy/5 to-royal/5 border-royal/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center"><GraduationCap size={24} className="text-royal" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy">Free Loan Comparison</h3>
                      <p className="text-sm text-slate2/60">Expert guidance, rate negotiation</p>
                    </div>
                  </div>
                  <button onClick={() => openQuote(`Compare loans including ${provider.name}`)} className="btn-primary w-full mb-3"><Calculator size={16} /> Compare All Loans</button>
                  <a href={`tel:+919391485316`} className="btn-ghost w-full justify-center mb-3"><Phone size={16} /> Call +91 9391485316</a>
                  <a href={whatsappLink(`Hello VidyaHelp, I want to compare education loans including ${provider.name}. Please guide me.`)} target="_blank" rel="noreferrer" className="btn-ghost w-full justify-center bg-green-50 border-green-200 text-green-700 hover:bg-green-100"><ExternalLink size={16} /> WhatsApp Us</a>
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
function OverviewTab({ provider }: { provider: EducationLoanProvider }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Overview" title={provider.name} />
        <div className="prose prose-slate max-w-none">
          <p className="text-slate2/80 leading-relaxed text-lg">{provider.description}</p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <SectionHead align="left" eyebrow="Key Features" title="Loan Highlights" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {provider.features.map((feature, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 hover:border-royal/30 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center"><CheckCircle2 size={20} className="text-royal" /></div>
                  <p className="text-slate2/80 pt-0.5">{feature}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Cost Breakdown" title="Interest Rate & Charges" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate2/60 border-b border-navy/10">
                <th className="pb-3 pr-4">Parameter</th>
                <th className="pb-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Interest Rate</td><td className="py-4 text-royal font-semibold">{provider.interestRate}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Processing Fee</td><td className="py-4 text-slate2/80">{provider.processingFee}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Max Loan Amount</td><td className="py-4 text-royal font-semibold">{provider.maxAmount}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Repayment Tenure</td><td className="py-4 text-slate2/80">{provider.repaymentTenure}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Moratorium Period</td><td className="py-4 text-slate2/80">{provider.moratoriumPeriod}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Collateral</td><td className="py-4 text-slate2/80">{provider.collateralRequired ? 'Required (varies by amount)' : 'Not Required'}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Co-applicant</td><td className="py-4 text-slate2/80">{provider.coApplicantRequired ? 'Required' : 'Not Required'}</td></tr>
              <tr className="hover:bg-mist"><td className="py-4 pr-4 font-semibold text-navy">Prepayment Charges</td><td className="py-4 text-slate2/80">As per RBI guidelines (typically nil for floating rate)</td></tr>
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal delay={240}>
        <SectionHead align="left" eyebrow="Repayment" title="Repayment Structure" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureBox icon={<Clock />} title="Moratorium" desc={`Course duration + ${provider.moratoriumPeriod.includes('6') ? '6-12' : '6'} months after course completion before EMI starts`} />
          <FeatureBox icon={<Calculator />} title="EMI Options" desc="Step-up EMI, flexible repayment, part-prepayment allowed" />
          <FeatureBox icon={<Banknote />} title="Tenure" desc={`Up to ${provider.repaymentTenure} for comfortable EMIs`} />
          <FeatureBox icon={<Shield />} title="Insurance" desc="Loan protection insurance available for borrower & co-applicant" />
        </div>
      </Reveal>
    </div>
  );
}

function EligibilityTab({ provider }: { provider: EducationLoanProvider }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Eligibility" title="Who Can Apply" desc="Check if you meet the eligibility criteria for this education loan." />
      </Reveal>

      <Reveal delay={80}>
        <SectionHead align="left" eyebrow="Criteria" title="Eligibility Requirements" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {provider.eligibility.map((criteria, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 hover:border-royal/30 transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center"><CheckCircle2 size={20} className="text-royal" /></div>
                  <p className="text-slate2/80 pt-0.5">{criteria}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="card p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-500/20">
          <h3 className="font-display text-lg font-semibold text-green-700 mb-3 flex items-center gap-2"><CheckCircle2 size={20} /> Quick Eligibility Check</h3>
          <p className="text-sm text-green-600 mb-4">Answer a few questions to know your eligibility instantly without impacting credit score.</p>
          <button onClick={() => openQuote(`Eligibility check for ${provider.name}`)} className="btn-primary bg-green-600 hover:bg-green-700"><CheckCircle2 size={16} /> Check My Eligibility</button>
        </div>
      </Reveal>
    </div>
  );
}

function DocumentsTab({ provider }: { provider: EducationLoanProvider }) {
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Documents" title="Required Documents Checklist" desc="Complete document checklist for a smooth loan application process." />
      </Reveal>

      <Reveal delay={80}>
        <CheckList items={provider.documents} />
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Tips" title="Document Preparation Tips" />
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            'Ensure all documents are self-attested',
            'Keep originals ready for verification',
            'Bank statements: last 6 months, stamped by bank',
            'Income proof: latest ITR + salary slips (3 months)',
            'Admission letter must have fee breakdown',
            'Passport copy: all pages for abroad loans',
            'Collateral docs: property chain, valuation report',
            'Maintain a document folder (physical + digital)'
          ].map((tip, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-4 hover:border-royal/30 transition-colors flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-royal/10 flex items-center justify-center"><FileText size={18} className="text-royal" /></div>
                <p className="text-sm text-slate2/80 pt-0.5">{tip}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function FeaturesTab({ provider }: { provider: EducationLoanProvider }) {
  const { openQuote } = useQuote();
  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHead align="left" eyebrow="Features" title="Key Features & Benefits" />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {provider.features.map((feature, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card p-5 hover:border-royal/30 transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center"><CheckCircle2 size={20} className="text-royal" /></div>
                  <p className="text-slate2/80 pt-0.5">{feature}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <SectionHead align="left" eyebrow="Pros & Cons" title="Honest Assessment" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-6 border-green-500/20">
            <h3 className="font-display text-lg font-semibold text-green-700 mb-4 flex items-center gap-2"><CheckCircle2 size={20} /> Advantages</h3>
            <ul className="space-y-2">
              {provider.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate2/80"><Check className="text-green-600 flex-shrink-0 mt-0.5" size={16} />{pro}</li>
              ))}
            </ul>
          </div>
          <div className="card p-6 border-red-500/20">
            <h3 className="font-display text-lg font-semibold text-red-700 mb-4 flex items-center gap-2">Considerations</h3>
            <ul className="space-y-2">
              {provider.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate2/80"><span className="text-red-600 flex-shrink-0 mt-0.5">•</span>{con}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div className="card p-6 bg-gradient-to-r from-navy/5 to-royal/5 border-royal/20">
          <h3 className="font-display text-lg font-semibold text-navy mb-2">Need Help Choosing?</h3>
          <p className="text-sm text-slate2/70 mb-4">Our experts compare all 6 lenders and negotiate the best rate for you. Free, no obligation.</p>
          <button onClick={() => openQuote(`Compare ${provider.name} with other lenders`)} className="btn-primary"><Calculator size={16} /> Compare All Loans</button>
        </div>
      </Reveal>
    </div>
  );
}

function CalculatorTab({ provider }: { provider: EducationLoanProvider }) {
  const { openQuote } = useQuote();
  const [principal, setPrincipal] = useState(2000000);
  const [rate, setRate] = useState(parseFloat(provider.interestRate.split('%')[0]) || 9.5);
  const [tenure, setTenure] = useState(120);

  const monthlyRate = rate / 12 / 100;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1);
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - principal;

  const formatINR = (num: number) => '₹' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <div className="space-y-8">
      <Reveal>
        <SectionHead align="left" eyebrow="Calculator" title="EMI Calculator" desc={`Calculate your monthly EMI for ${provider.name} education loan. Adjust parameters to see real-time updates.`} />
      </Reveal>

      <Reveal delay={80}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="card p-6 space-y-6">
            <h3 className="font-display text-lg font-semibold text-navy">Loan Parameters</h3>
            
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Loan Amount</label>
              <input type="range" min="100000" max="20000000" step="100000" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="w-full h-2 bg-mist rounded-lg appearance-none accent-royal" />
              <p className="mt-1 text-sm font-semibold text-royal">{formatINR(principal)}</p>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Interest Rate (% p.a.)</label>
              <input type="range" min="7" max="16" step="0.1" value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full h-2 bg-mist rounded-lg appearance-none accent-royal" />
              <p className="mt-1 text-sm font-semibold text-royal">{rate}%</p>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Tenure (Months)</label>
              <input type="range" min="12" max="180" step="12" value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full h-2 bg-mist rounded-lg appearance-none accent-royal" />
              <p className="mt-1 text-sm font-semibold text-royal">{tenure} months ({Math.round(tenure/12)} years)</p>
            </div>

            <div className="pt-4 border-t border-navy/10">
              <button onClick={() => openQuote(`EMI calculation for ${provider.name}: ${formatINR(principal)} @ ${rate}% for ${tenure} months`)} className="btn-primary w-full"><Calculator size={16} /> Talk to Expert</button>
            </div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-navy/5 to-royal/5 border-royal/20 sticky top-24">
            <h3 className="font-display text-lg font-semibold text-navy mb-5">EMI Breakdown</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white/50 rounded-xl">
                <span className="text-slate2/70">Monthly EMI</span>
                <span className="font-display text-2xl font-bold text-royal">{formatINR(Math.round(emi))}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/50 rounded-xl">
                <span className="text-slate2/70">Total Interest Payable</span>
                <span className="font-semibold text-accent text-lg">{formatINR(Math.round(totalInterest))}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/50 rounded-xl">
                <span className="text-slate2/70">Total Amount Payable</span>
                <span className="font-display text-2xl font-bold text-navy">{formatINR(Math.round(totalPayable))}</span>
              </div>
            </div>
            <p className="mt-5 text-sm text-slate2/60">*Calculations are indicative. Actual EMI may vary based on lender terms, processing fees, insurance, and rate type (fixed/floating).</p>
            
            <div className="mt-6 pt-6 border-t border-white/20">
              <h4 className="font-semibold text-white mb-3">Amortization Schedule (Yearly)</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {Array.from({ length: Math.ceil(tenure/12) }, (_, i) => {
                  const year = i + 1;
                  const principalPaid = principal * (year / (tenure/12)) * 0.6; // approximate
                  const interestPaid = totalInterest * (year / (tenure/12)) * 0.8; // approximate
                  return (
                    <div key={year} className="flex justify-between text-sm text-white/80">
                      <span>Year {year}</span>
                      <span>{formatINR(Math.round(principalPaid + interestPaid))}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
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

function FeatureBox({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="card p-5 hover:border-royal/30 transition-colors h-full">
      <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center text-royal mb-4">{icon}</div>
      <h4 className="font-display text-lg font-semibold text-navy mb-2">{title}</h4>
      <p className="text-sm text-slate2/70">{desc}</p>
    </div>
  );
}