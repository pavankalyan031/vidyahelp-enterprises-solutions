import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Calculator, Shield, TrendingUp, ArrowRight, CheckCircle2, Star, Percent, Clock, Banknote, GraduationCap, ExternalLink, Filter, Search, FileText, Banknote as BanknoteIcon } from 'lucide-react';
import { Seo, Reveal, SectionHead } from '../components/ui';
import { EducationServiceHero } from '../components/EducationServiceHero';
import { educationLoanProviders, getLoanProviderBySlug, EducationLoanProvider } from '../data/education-services';
import { useQuote } from '../components/Quote';
import { whatsappLink } from '../data/site';
import { FinalCTA } from '../components/Footer';

export default function EducationLoans() {
  const { openQuote } = useQuote();
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'rate' | 'amount' | 'rating'>('rate');

  const types = [...new Set(educationLoanProviders.map(p => p.type))];

  const filtered = useMemo(() => {
    let result = educationLoanProviders;

    if (search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.type.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter !== 'all') {
      result = result.filter(p => p.type === filter);
    }

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'amount':
          return parseFloat(b.maxAmount.replace(/[^0-9.]/g, '')) - parseFloat(a.maxAmount.replace(/[^0-9.]/g, ''));
        case 'rating':
          return b.stats.rating - a.stats.rating;
        default:
          const aRate = parseFloat(a.interestRate.split('%')[0]);
          const bRate = parseFloat(b.interestRate.split('%')[0]);
          return aRate - bRate;
      }
    });

    return result;
  }, [search, filter, sortBy]);

  return (
    <>
      <Seo title="Education Loans - Compare & Apply" description="Compare education loans from SBI, HDFC Credila, ICICI, Axis, Auxilo, MPOWER. Lowest rates, no collateral options, abroad & domestic studies. Free guidance." />
      <EducationServiceHero
        eyebrow="Education loans"
        title="Invest in your education with confidence."
        description="Understand your funding options before you commit. We help you compare lenders, make sense of the requirements, and prepare for the application process."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=1500&fit=crop"
        imageAlt="Student reviewing education plans and documents"
        imageCaption="Make room for the education you want."
        service="Education Loan Guidance"
        highlights={['Compare available lender options', 'Understand eligibility and documents', 'Guidance for India and overseas study', 'Support through your application']}
        metric={`${educationLoanProviders.length} lenders`}
        metricLabel="in our comparison guide"
        exploreHref="#lenders"
        whatsappMessage="Hello VidyaHelp, I need education loan guidance. Please help me understand lender options and the application process."
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Why VidyaHelp" title="Your Education Loan Partner" desc="We don't just compare loans. We negotiate rates, handle paperwork, and ensure you get the best deal. 5000+ students funded, ₹500Cr+ loans facilitated." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard icon={<Calculator />} title="Rate Comparison" desc="Real-time comparison across 6 lenders with transparent APR calculations." />
              <FeatureCard icon={<Shield />} title="Eligibility Check" desc="Instant eligibility assessment without impacting your credit score." />
              <FeatureCard icon={<Percent />} title="Rate Negotiation" desc="We negotiate with banks for 0.25-0.50% lower rates on your behalf." />
              <FeatureCard icon={<Clock />} title="Fast Processing" desc="Document collection to disbursement in 7-15 days with our assistance." />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lenders Grid */}
      <section id="lenders" className="scroll-mt-24 py-20 bg-gradient-to-b from-mist to-white">
        <div className="container-x">
          <Reveal>
            <div className="mb-12">
              <SectionHead align="center" eyebrow="Lenders" title="Compare Top Education Loan Providers" desc="Public banks, private banks, NBFCs, and international lenders - all in one place." />
            </div>

            <div className="card p-6 mb-10">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input type="text" placeholder="Search lenders..." value={search} onChange={e => setSearch(e.target.value)} className="input pl-12 text-lg py-3" />
                </div>
                <select value={filter} onChange={e => setFilter(e.target.value)} className="input w-full md:w-48 text-lg py-3">
                  <option value="all">All Types</option>
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="input w-full md:w-48 text-lg py-3">
                  <option value="rate">Interest Rate (Low to High)</option>
                  <option value="amount">Max Loan Amount (High to Low)</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {filtered.map((provider, i) => (
                <Reveal key={provider.id} delay={i * 60} className="h-full">
                  <Link to={`/education/education-loans/${provider.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-all duration-300 hover:border-royal/30 hover:shadow-xl">
                    <div className="relative flex h-36 shrink-0 items-center justify-between gap-4 overflow-hidden rounded-t-3xl bg-gradient-to-br from-[#EFF6FF] via-[#E8F0FF] to-[#DCE9FF] px-5 py-5 sm:px-6">
                      <div className="light-grid-bg absolute inset-0 opacity-50" />
                      <div className="relative min-w-0">
                        <span className="inline-flex rounded-full border border-white/80 bg-white/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-royal">Education finance</span>
                        <p className="mt-3 font-display text-base font-semibold leading-tight text-navy sm:text-lg">Funding for your next step</p>
                      </div>
                      <span className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/90 bg-white p-2 shadow-soft">
                        <img
                          src={provider.logo}
                          alt={`${provider.name} logo`}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold ${provider.type === 'Public Bank' ? 'bg-green-100 text-green-700' : provider.type === 'Private Bank' ? 'bg-blue-100 text-blue-700' : provider.type === 'NBFC' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>{provider.type}</span>
                        <div className="ml-auto flex items-center gap-1" aria-label={`${provider.stats.rating} out of 5 stars`}>
                          {[...Array(5)].map((_, i) => i < Math.floor(provider.stats.rating) ? <Star key={i} className="text-accent" size={14} fill="currentColor" /> : <Star key={i} className="text-slate2/30" size={14} />)}
                        </div>
                      </div>
                      <h3 className="mb-2 font-display text-xl font-semibold text-navy transition-colors group-hover:text-royal">{provider.name}</h3>
                      <p className="mb-5 min-h-10 text-sm leading-relaxed text-slate2/70 line-clamp-2">{provider.description}</p>
                      
                      <div className="mb-5 space-y-3 rounded-2xl border border-navy/5 bg-mist/55 p-4">
                        <StatRow icon={<Percent />} label="Interest Rate" value={provider.interestRate} highlight />
                        <StatRow icon={<Banknote />} label="Max Amount" value={provider.maxAmount} />
                        <StatRow icon={<Clock />} label="Tenure" value={provider.repaymentTenure} />
                        <StatRow icon={<Shield />} label="Collateral" value={provider.collateralRequired ? 'Required' : 'Not Required'} color={provider.collateralRequired ? 'text-red-600' : 'text-green-600'} />
                      </div>

                      <div className="mb-5 flex flex-wrap gap-2">
                        {provider.features.slice(0, 3).map(f => (
                          <span key={f} className="rounded-lg border border-navy/5 bg-white px-2.5 py-1.5 text-[10px] font-medium leading-snug text-slate2/75">{f}</span>
                        ))}
                        {provider.features.length > 3 && <span className="rounded-lg bg-royal/10 px-2.5 py-1.5 text-[10px] font-semibold text-royal">+{provider.features.length - 3} more</span>}
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-navy/10 pt-4">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-all group-hover:gap-2">View Details <ArrowRight size={14} /></span>
                        <span className="text-right text-xs text-slate2/60">{provider.stats.customers} customers</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Loan Calculator Preview */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="card p-8 md:p-12 max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <SectionHead align="center" eyebrow="Calculator" title="Education Loan EMI Calculator" desc="Estimate your monthly EMI, total interest, and repayment schedule instantly." />
              </div>
              <LoanCalculator />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gradient-to-b from-mist to-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <SectionHead align="center" eyebrow="Process" title="How We Help You Get the Best Loan" desc="End-to-end support from comparison to disbursement." />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
              {[
                { step: 1, icon: <Search />, title: "Compare", desc: "Real-time rates across 6 lenders" },
                { step: 2, icon: <Shield />, title: "Eligibility", desc: "Soft check without credit impact" },
                { step: 3, icon: <FileText />, title: "Documents", desc: "Checklist & preparation support" },
                { step: 4, icon: <ArrowRight />, title: "Apply", desc: "Single application to multiple banks" },
                { step: 5, icon: <Banknote />, title: "Disburse", desc: "Fast tracking to disbursement" }
              ].map((item, i) => (
                <ProcessStep key={i} {...item} />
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
            <div className="relative grid gap-8 md:grid-cols-4 text-center">
              <StatLarge value="₹500 Cr+" label="Loans Facilitated" icon={<Banknote />} color="text-accent" />
              <StatLarge value="5,000+" label="Students Funded" icon={<GraduationCap />} color="text-royal" />
              <StatLarge value="6" label="Partner Lenders" icon={<Shield />} color="text-white" />
              <StatLarge value="98%" label="Approval Rate" icon={<CheckCircle2 />} color="text-accent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-navy to-royal text-white">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Find Your Best Education Loan</h2>
              <p className="text-white/80 text-lg mb-8">Free comparison, eligibility check, and application support. No obligation.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => openQuote('Education Loan Comparison')} className="btn-accent px-8 py-3 text-lg"><ArrowRight size={18} /> Compare Loans Free</button>
                <a href={whatsappLink("Hello VidyaHelp, I need an education loan for my studies. Please help me compare options and check eligibility.")} target="_blank" rel="noreferrer" className="btn-ghost px-8 py-3 text-lg !border-white/30 !bg-transparent !text-white hover:!border-white hover:!text-white"><ExternalLink size={18} /> WhatsApp Us</a>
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

function StatRow({ icon: Icon, label, value, highlight, color }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean; color?: string }) {
  return (
    <div className="flex items-start gap-2.5 text-sm">
      <span className="mt-0.5 shrink-0 text-royal">{Icon}</span>
      <span className="shrink-0 text-slate2/60">{label}</span>
      <span className={`ml-auto max-w-[58%] text-right font-semibold leading-snug ${highlight ? 'text-royal' : 'text-navy'} ${color || ''}`}>{value}</span>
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

function LoanCalculator() {
  const { openQuote } = useQuote();
  const [principal, setPrincipal] = useState(2000000);
  const [rate, setRate] = useState(9.5);
  const [tenure, setTenure] = useState(120); // months

  const monthlyRate = rate / 12 / 100;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1);
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - principal;

  const formatINR = (num: number) => '₹' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-6">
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
      </div>
      <div className="card p-6 bg-gradient-to-br from-navy/5 to-royal/5 border-royal/20">
        <h3 className="font-display text-lg font-semibold text-navy mb-4">EMI Breakdown</h3>
        <div className="space-y-3">
          <div className="flex justify-between"><span className="text-slate2/70">Monthly EMI</span><span className="font-display text-xl font-bold text-royal">{formatINR(emi)}</span></div>
          <div className="flex justify-between"><span className="text-slate2/70">Total Interest</span><span className="font-semibold text-accent">{formatINR(totalInterest)}</span></div>
          <div className="flex justify-between"><span className="text-slate2/70">Total Payable</span><span className="font-display text-xl font-bold text-navy">{formatINR(totalPayable)}</span></div>
        </div>
        <p className="mt-4 text-sm text-slate2/60">*Calculations are indicative. Actual EMI may vary based on lender terms, processing fees, and insurance.</p>
        <button onClick={() => openQuote('Education Loan EMI Calculation')} className="btn-primary w-full mt-4"><Calculator size={16} /> Talk to Expert</button>
      </div>
    </div>
  );
}