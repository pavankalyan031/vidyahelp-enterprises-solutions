import { useState, type FormEvent } from 'react';
import {
  ArrowDownRight, ArrowRight, BadgeCheck, Building2, CalendarDays, Check,
  CircleDollarSign, ClipboardList, Globe2, HeartHandshake,
  Hospital, Languages, MapPin, Plane, ShieldCheck, Stethoscope, Video,
} from 'lucide-react';
import { Seo, Eyebrow, SectionHead } from '../components/ui';
import { siteConfig, whatsappLink } from '../data/site';

const providerExamples = [
  { name: 'Apollo Hospitals', detail: 'Multi-specialty hospital network', tag: 'Example provider' },
  { name: 'Fortis Healthcare', detail: 'Hospitals and specialist care', tag: 'Example provider' },
  { name: 'Medanta – The Medicity', detail: 'Multi-specialty hospital, Gurugram', tag: 'Example provider' },
];

const communicationLanguages = [
  'English', 'Kiswahili', 'French', 'Arabic', 'Portuguese',
  'Amharic', 'Hausa', 'Yoruba', 'Bengali', 'Hindi', 'Urdu', 'Other',
];

const supportSteps = [
  { icon: ClipboardList, title: 'Share your needs', text: 'Tell us your home country, treatment interest and preferred languages. Share records directly with clinicians when requested.' },
  { icon: Video, title: 'Meet care teams online', text: 'We help arrange virtual consultations so you can discuss your case with a hospital team before planning travel.' },
  { icon: Plane, title: 'Plan your India visit', text: 'Coordinate hospital estimates, medical-visa documentation guidance, flights, accommodation and airport transfers.' },
  { icon: HeartHandshake, title: 'Stay supported', text: 'Get help coordinating appointments, discharge arrangements and follow-up care while you recover.' },
];

const copy = {
    eyebrow: 'International patient support · India',
    title: 'A clearer path to treatment in India.',
    description: 'Compare treatment plans, speak with hospital teams online and arrange the practical details of your journey—with one coordinator by your side.',
    consult: 'Request a free initial consultation',
    compare: 'Explore a sample cost plan',
    journeyTitle: 'Coordinated from your first question to your return home.',
    journeyDescription: 'Start virtually from your home country. Get clarity on options and logistics before making travel plans.',
    costTitle: 'Understand the full journey cost—not just the hospital bill.',
    costDescription: 'A sample comparison based on the scenario you described. It is not a hospital quote, medical advice or a guaranteed saving.',
    providersTitle: 'Compare care providers for your needs.',
    consultationTitle: 'Tell us what support you need.',
    consultationDescription: 'Request an initial conversation with our coordination team. We will learn about your plans and explain practical next steps before you decide whether to proceed.',
    formTitle: 'Consultation request',
    formDescription: 'No medical records needed for this first enquiry.',
    name: 'Your name *',
    email: 'Email *',
    phone: 'WhatsApp / phone *',
    country: 'Country of residence (optional)',
    preferredLanguage: 'Languages you prefer for contact (choose all that apply)',
    treatment: 'Treatment area of interest',
    message: 'How can we help? *',
    messagePlaceholder: 'Share your questions and preferred time to contact you. Please do not include sensitive medical records.',
    submit: 'Request a consultation',
};

export default function MedicalTourism() {
  const [preferredLanguages, setPreferredLanguages] = useState<string[]>(['English']);
  const [languageError, setLanguageError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'demo' | 'error'>('idle');
  const [whatsappDraft, setWhatsappDraft] = useState('');
  const t = copy;

  const togglePreferredLanguage = (selected: string) => {
    setLanguageError('');
    setPreferredLanguages((current) => current.includes(selected)
      ? current.filter((item) => item !== selected)
      : [...current, selected]);
  };

  const submitConsultation = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (preferredLanguages.length === 0) {
      setLanguageError('Choose at least one preferred contact language.');
      return;
    }
    setStatus('loading');
    const values = new FormData(form);
    values.set('category', 'Medical Tourism');
    values.set('subject', 'International patient consultation request');

    try {
      if (siteConfig.formsEndpoint) {
        const response = await fetch(siteConfig.formsEndpoint, { method: 'POST', body: values });
        if (!response.ok) throw new Error('Consultation request could not be submitted.');
        setStatus('success');
        form.reset();
      } else {
        const draft = [
          'Hello VidyaHelp, I would like to request an international patient consultation.',
          `Name: ${values.get('name') ?? ''}`,
          `Email: ${values.get('email') ?? ''}`,
          `Phone / WhatsApp: ${values.get('phone') ?? ''}`,
          values.get('country') ? `Country of residence: ${values.get('country')}` : '',
          `Treatment interest: ${values.get('treatment') || 'Not sure yet'}`,
          `Preferred contact languages: ${preferredLanguages.join(', ')}`,
          `Message: ${values.get('message') ?? ''}`,
        ].filter(Boolean).join('\n');
        setWhatsappDraft(whatsappLink(draft));
        setStatus('demo');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Seo
        title="Medical Tourism — International Patient Support in India"
        description="International patient coordination for care in India: virtual consultations, hospital quote comparisons, medical-visa guidance, travel arrangements, accommodation and aftercare coordination."
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-royal/35 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-8 sm:py-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Home / Services / Medical Tourism</p>
              <span className="eyebrow mt-5 !text-accent"><span className="h-px w-8 bg-accent" />{t.eyebrow}</span>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">{t.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{t.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#consultation" className="btn-accent">{t.consult} <ArrowRight size={16} /></a>
              <a href="#cost-plan" className="btn-ghost !border-white/25 !bg-transparent !text-white hover:!border-accent hover:!text-accent">{t.compare} <ArrowDownRight size={16} /></a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-accent" /> Independent coordination</span>
              <span className="flex items-center gap-2"><Globe2 size={16} className="text-accent" /> Supporting patients worldwide</span>
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-accent" /> No treatment guarantees</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-lift backdrop-blur sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.18em] text-accent">Your journey</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">Your country <span className="text-accent">→</span> India</h2>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-accent"><Plane size={23} /></span>
              </div>
              <div className="mt-7 space-y-4">
                {[
                  ['01', 'Online specialist consultation', Video],
                  ['02', 'Hospital estimate & care planning', Hospital],
                  ['03', 'Visa, stay & airport coordination', MapPin],
                  ['04', 'Recovery and follow-up coordination', HeartHandshake],
                ].map(([step, title, Icon]) => {
                  const StepIcon = Icon as typeof Video;
                  return <div key={step as string} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><StepIcon size={19} /></span>
                    <span className="text-sm font-semibold">{title as string}</span>
                    <span className="ml-auto text-xs font-bold text-white/40">{step as string}</span>
                  </div>;
                })}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-white/55">Treatment decisions and clinical care are provided only by the chosen hospital and its qualified medical team.</p>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl bg-white px-5 py-3 text-navy shadow-lift sm:block">
              <p className="text-[10px] font-bold uppercase tracking-wider text-royal">One point of coordination</p>
              <p className="mt-0.5 font-display font-semibold">Before · During · After</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <SectionHead eyebrow="Your patient journey" title={t.journeyTitle} desc={t.journeyDescription} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportSteps.map((step, index) => (
            <article key={step.title} className="card h-full p-6">
              <span className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal-light text-royal"><step.icon size={22} /></span>
                <span className="font-display text-3xl font-semibold text-navy/15">0{index + 1}</span>
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate2/75">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cost-plan" className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Illustrative planning example" title={t.costTitle} desc={t.costDescription} />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
            <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-light text-royal"><CircleDollarSign size={22} /></span>
                <div><h3 className="font-display text-xl font-semibold text-navy">Example treatment scenario</h3><p className="text-xs text-slate2/60">All figures are illustrative estimates in INR</p></div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-navy/10">
                <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-navy/10 p-4 sm:grid-cols-[1.2fr_1fr_1fr]">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate2/55">Cost component</span>
                  <span className="hidden text-xs font-bold uppercase tracking-wider text-slate2/55 sm:block">Treatment abroad</span>
                  <span className="text-right text-xs font-bold uppercase tracking-wider text-slate2/55 sm:text-left">India plan</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-navy/5 p-4 sm:grid-cols-[1.2fr_1fr_1fr]">
                  <span className="text-sm font-semibold text-navy">Illustrative hospital treatment estimate</span>
                  <span className="hidden text-sm text-slate2/60 sm:block">₹20 lakh</span>
                  <span className="text-right text-sm font-bold text-navy sm:text-left">₹5–6 lakh</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-navy/5 p-4 sm:grid-cols-[1.2fr_1fr_1fr]">
                  <span className="text-sm font-semibold text-navy">Travel, stay &amp; local care</span>
                  <span className="hidden text-sm text-slate2/60 sm:block">Not included</span>
                  <span className="text-right text-sm font-bold text-navy sm:text-left">₹2–3 lakh</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-navy/5 p-4 sm:grid-cols-[1.2fr_1fr_1fr]">
                  <span className="text-sm font-semibold text-navy">Coordination service fee</span>
                  <span className="hidden text-sm text-slate2/60 sm:block">—</span>
                  <span className="text-right text-sm font-bold text-navy sm:text-left">₹0.5–1 lakh</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] items-center gap-3 bg-royal-light/60 p-4 sm:grid-cols-[1.2fr_1fr_1fr]">
                  <span className="text-sm font-bold text-navy">Illustrative India total, including coordination</span>
                  <span className="hidden text-sm text-slate2/60 sm:block">Treatment only</span>
                  <span className="text-right text-sm font-bold text-royal sm:text-left">₹7.5–10 lakh</span>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate2/60">Actual totals depend on diagnosis, clinician recommendations, hospital, length of stay, travel dates and individual care needs. Ask hospitals for current, written estimates.</p>
            </div>
            <div className="flex flex-col rounded-3xl bg-navy p-7 text-white shadow-soft sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-accent"><HeartHandshake size={22} /></span>
              <p className="mt-6 text-xs font-bold uppercase tracking-[.18em] text-accent">Coordination service fee</p>
              <p className="mt-2 font-display text-3xl font-semibold">₹50,000–₹1,00,000</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">A proposed end-to-end coordination fee, scoped to the patient's needs and confirmed in writing before engagement.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/85">
                {['Online consultation coordination', 'Estimate comparison & appointment support', 'Medical-visa documentation guidance', 'Accommodation & airport transfer planning', 'Discharge and follow-up coordination'].map((item) => <li key={item} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{item}</li>)}
              </ul>
              <p className="mt-auto border-t border-white/15 pt-5 text-xs leading-relaxed text-white/55">Hospital bills, flights, accommodation, visa charges, medicines and other third-party expenses are separate and paid to the relevant providers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Eyebrow>Explore hospital options</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">{t.providersTitle}</h2>
            <p className="mt-4 leading-relaxed text-slate2/75">These are examples of well-known Indian hospital groups you may ask about. We are not claiming an affiliation, partnership or confirmed availability. Your chosen hospital must confirm the appropriate specialist, treatment plan and estimate.</p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
              <ShieldCheck size={19} className="mt-0.5 shrink-0" />
              <p>We coordinate enquiries; we do not diagnose, recommend a specific procedure or replace independent medical advice.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {providerExamples.map((provider) => (
              <article key={provider.name} className="card p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-accent"><Building2 size={21} /></div>
                <span className="mt-5 inline-block rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate2/60">{provider.tag}</span>
                <h3 className="mt-3 font-display text-lg font-semibold leading-tight text-navy">{provider.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate2/65">{provider.detail}</p>
                <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-royal"><Stethoscope size={14} /> Request specialist options</p>
              </article>
            ))}
            <div className="rounded-3xl border border-dashed border-royal/30 bg-royal-light/50 p-5 sm:col-span-3">
              <p className="text-xs font-bold uppercase tracking-wider text-royal">Doctor comparison</p>
              <p className="mt-2 text-sm leading-relaxed text-navy">We can request matched profiles—such as cardiac, orthopaedic or oncology specialists—after understanding your needs. The treating hospital confirms the doctor's name, credentials, availability and consultation fee; no individual clinician is endorsed on this sample page.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="consultation" className="bg-mist py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="max-w-lg">
            <Eyebrow>Start with a conversation</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">{t.consultationTitle}</h2>
            <p className="mt-4 leading-relaxed text-slate2/75">{t.consultationDescription}</p>
            <div className="mt-6 space-y-3 text-sm text-slate2/80">
              <p className="flex gap-2"><CalendarDays size={18} className="shrink-0 text-royal" /> Online consultation coordination before travel</p>
              <p className="flex gap-2"><Languages size={18} className="shrink-0 text-royal" /> Choose multiple preferred languages for follow-up</p>
              <p className="flex gap-2"><MapPin size={18} className="shrink-0 text-royal" /> International travel and care coordination in India</p>
            </div>
            <a href={whatsappLink('Hello VidyaHelp, I am enquiring about international patient support in India.')} target="_blank" rel="noreferrer" className="btn-ghost mt-7">Message our team on WhatsApp <ArrowRight size={15} /></a>
          </div>

          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-soft sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-navy">{t.formTitle}</h3>
            <p className="mt-1 text-sm text-slate2/65">{t.formDescription}</p>
            <p className="mt-2 text-xs text-slate2/65">We support international patients travelling to India. Sharing your country of residence is optional.</p>
            {status === 'success' ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900" role="status">
                <p className="font-semibold">Thank you—your request has been sent.</p>
                <p className="mt-1">Our coordination team will follow up.</p>
              </div>
            ) : status === 'demo' ? (
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950" role="status">
                <p className="font-semibold">Your request has not been sent yet.</p>
                <p className="mt-1">No submission endpoint is configured, so your details have not left this device. Continue in WhatsApp and press Send to contact our team.</p>
                <a href={whatsappDraft} target="_blank" rel="noreferrer" className="btn-primary mt-4">Continue in WhatsApp <ArrowRight size={16} /></a>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={submitConsultation}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className="label">{t.name}</span><input className="input" name="name" autoComplete="name" required minLength={2} placeholder="Full name" /></label>
                  <label><span className="label">{t.email}</span><input className="input" type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label>
                  <label><span className="label">{t.phone}</span><input className="input" type="tel" name="phone" autoComplete="tel" required minLength={8} placeholder="+ country code ..." /></label>
                  <label><span className="label">{t.country}</span><input className="input" name="country" autoComplete="country-name" placeholder="Enter your country" /></label>
                  <label><span className="label">{t.treatment}</span>
                    <select className="input" name="treatment">
                      <option value="">Choose if known</option><option>Cardiac care</option><option>Orthopaedics</option><option>Oncology</option><option>Fertility care</option><option>Other / not sure yet</option>
                    </select>
                  </label>
                </div>
                <fieldset>
                  <legend className="label">{t.preferredLanguage}</legend>
                  <div className="flex flex-wrap gap-2">
                    {communicationLanguages.map((item) => (
                      <label key={item} className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${preferredLanguages.includes(item) ? 'border-royal bg-royal-light text-royal' : 'border-navy/10 bg-white text-slate2/70 hover:border-royal/40'}`}>
                        <input
                          className="sr-only"
                          type="checkbox"
                          name="languages"
                          value={item}
                          checked={preferredLanguages.includes(item)}
                          onChange={() => togglePreferredLanguage(item)}
                        />
                        {preferredLanguages.includes(item) && <Check size={13} aria-hidden="true" />}
                        {item}
                      </label>
                    ))}
                  </div>
                  {languageError && <p className="mt-2 text-xs font-medium text-red-600" role="alert">{languageError}</p>}
                </fieldset>
                <label className="block"><span className="label">{t.message}</span><textarea className="input min-h-28 resize-y" name="message" required minLength={10} placeholder={t.messagePlaceholder} /></label>
                {status === 'error' && <p className="text-sm text-red-700" role="alert">We couldn't send your request. Please try again or contact us on WhatsApp.</p>}
                <button className="btn-primary w-full sm:w-auto" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending request…' : t.submit} <ArrowRight size={16} /></button>
                <p className="text-xs leading-relaxed text-slate2/55">Submitting this form asks us to contact you about coordination. It does not create a doctor-patient relationship or confirm a booking.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="container-x relative py-14 text-center sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-accent">A first conversation, without pressure</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">Get clear on your options before planning your journey.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">Ask about virtual consultations, hospital estimates and practical care coordination for treatment in India.</p>
          <a href="#consultation" className="btn-accent mt-7">{t.consult} <ArrowRight size={16} /></a>
        </div>
      </section>
    </>
  );
}
