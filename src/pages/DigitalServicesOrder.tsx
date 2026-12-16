import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BadgeCheck, BookOpen, Briefcase, CheckCircle2, Clock, FileText,
  GraduationCap, MapPin, MessageCircle, Printer, Scan, Send, ShieldCheck,
  Sparkles, Store, Trash2, UploadCloud, type LucideIcon,
} from 'lucide-react';
import { Seo, Reveal, SectionHead } from '../components/ui';
import { FinalCTA } from '../components/Footer';
import { siteConfig, whatsappLink } from '../data/site';

type ServiceId =
  | 'printing'
  | 'scanning'
  | 'lamination'
  | 'stationery'
  | 'spiral-binding'
  | 'thermal-binding'
  | 'passport'
  | 'job-applications'
  | 'epfo';

interface OrderService {
  id: ServiceId;
  title: string;
  description: string;
  rateLabel: string;
  quantityLabel?: string;
  icon: LucideIcon;
  tag: string;
}

const orderServices: OrderService[] = [
  { id: 'printing', title: 'Print & photocopy', description: 'Black-and-white or colour pages, with A4 and A3 options.', rateLabel: 'From ₹2 / page', quantityLabel: 'Pages', icon: Printer, tag: 'Popular' },
  { id: 'scanning', title: 'Document scanning', description: 'Create clear digital copies of forms, notes and records.', rateLabel: 'From ₹5 / page', quantityLabel: 'Pages', icon: Scan, tag: 'Digital' },
  { id: 'lamination', title: 'Lamination', description: 'Protect identity cards, certificates and frequently used sheets.', rateLabel: 'From ₹40 / item', quantityLabel: 'Items', icon: ShieldCheck, tag: 'Protection' },
  { id: 'spiral-binding', title: 'Spiral binding', description: 'A practical finish for class notes, project reports and manuals.', rateLabel: 'From ₹20 / set', quantityLabel: 'Sets', icon: BookOpen, tag: 'Student favourite' },
  { id: 'thermal-binding', title: 'Thermal binding', description: 'A neat, book-style presentation for reports and final submissions.', rateLabel: 'Request a quote', quantityLabel: 'Sets', icon: FileText, tag: 'Presentation' },
  { id: 'stationery', title: 'Stationery', description: 'Ask about everyday study and office essentials available locally.', rateLabel: 'Prices vary by item', quantityLabel: 'Items', icon: Store, tag: 'In-store' },
  { id: 'passport', title: 'Passport assistance', description: 'Guidance with application details, document checklists and appointments.', rateLabel: 'Assisted service', icon: MapPin, tag: 'Guidance' },
  { id: 'job-applications', title: 'Online job applications', description: 'Support with recruitment portals, document uploads and printouts.', rateLabel: 'Assisted service', icon: Briefcase, tag: 'Applications' },
  { id: 'epfo', title: 'EPFO & UAN support', description: 'Help navigating common UAN, KYC, passbook and claim steps.', rateLabel: 'Assisted service', icon: BadgeCheck, tag: 'Employment' },
];

const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const allowedTypes = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export default function DigitalServicesOrder() {
  const [serviceId, setServiceId] = useState<ServiceId>('printing');
  const [printColour, setPrintColour] = useState<'bw' | 'colour'>('bw');
  const [paperSize, setPaperSize] = useState<'A4' | 'A3'>('A4');
  const [quantity, setQuantity] = useState('10');
  const [urgent, setUrgent] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [consent, setConsent] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [collection, setCollection] = useState('Please confirm with me');
  const [notes, setNotes] = useState('');
  const [handoffReady, setHandoffReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const selectedService = orderServices.find((service) => service.id === serviceId) ?? orderServices[0];
  const count = Math.max(1, Math.min(10000, Number.parseInt(quantity, 10) || 1));
  let unitRate: number | null = null;
  if (serviceId === 'printing') unitRate = (printColour === 'colour' ? 5 : 2) * (paperSize === 'A3' ? 5 : 1);
  if (serviceId === 'scanning') unitRate = 5;
  if (serviceId === 'lamination') unitRate = 40;
  if (serviceId === 'spiral-binding') unitRate = 20;

  const subtotal = unitRate === null ? null : unitRate * count;
  const bulkDiscount = serviceId === 'printing' && subtotal !== null && count >= 100 ? Math.round(subtotal * 0.1) : 0;
  const rushFee = urgent && subtotal !== null ? 20 : 0;
  const estimate = subtotal === null ? null : subtotal - bulkDiscount + rushFee;

  const orderMessage = [
    'Hello VidyaHelp, I would like to request a digital service.',
    `Service: ${selectedService.title}`,
    selectedService.quantityLabel ? `${selectedService.quantityLabel}: ${count}` : '',
    serviceId === 'printing' ? `Print options: ${printColour === 'bw' ? 'Black & white' : 'Colour'}, ${paperSize}` : '',
    estimate === null ? 'Estimate: Please confirm the price.' : `Indicative estimate: ${formatPrice(estimate)}`,
    `Name: ${customerName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Collection: ${collection}`,
    notes.trim() ? `Notes: ${notes.trim()}` : '',
    files.length ? `I have ${files.length} file(s) to attach in this chat.` : '',
  ].filter(Boolean).join('\n');

  const chooseService = (id: ServiceId, scroll = false) => {
    setServiceId(id);
    setQuantity('1');
    setUrgent(false);
    setHandoffReady(false);
    setSubmitError('');
    if (scroll) document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  };

  const pickFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    setFileError('');
    setHandoffReady(false);
    setConsent(false);
    if (selected.length > 5) {
      setFiles([]);
      event.target.value = '';
      setFileError('Choose up to five files per request.');
      return;
    }

    const invalid = selected.find((file) => {
      const hasAllowedExtension = /\.(pdf|jpe?g|png|docx?)$/i.test(file.name);
      return (!allowedTypes.has(file.type) && !hasAllowedExtension) || file.size > 10 * 1024 * 1024;
    });
    if (invalid) {
      setFiles([]);
      event.target.value = '';
      setFileError(invalid.size > 10 * 1024 * 1024
        ? `${invalid.name} is larger than the 10 MB per-file limit.`
        : `${invalid.name} is not a supported file type. Use PDF, JPG, PNG, DOC or DOCX.`);
      return;
    }
    setFiles(selected);
  };

  const submitOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');
    setFileError('');
    setHandoffReady(false);
    setSubmitted(false);
    if (files.length > 0 && !consent) {
      setFileError(siteConfig.formsEndpoint
        ? 'Please consent before sending your files for this request.'
        : 'Please confirm that you will attach your selected files in WhatsApp.');
      return;
    }

    if (!siteConfig.formsEndpoint) {
      setHandoffReady(true);
      return;
    }

    setSending(true);
    try {
      const payload = new FormData();
      payload.append('name', customerName.trim());
      payload.append('phone', phone.trim());
      payload.append('category', 'Digital Service Centres');
      payload.append('subject', `Online service order: ${selectedService.title}`);
      payload.append('message', orderMessage);
      payload.append('serviceId', serviceId);
      payload.append('quantity', String(count));
      payload.append('estimate', estimate === null ? 'Quote required' : String(estimate));
      files.forEach((file) => payload.append('documents', file));

      const response = await fetch(siteConfig.formsEndpoint, { method: 'POST', body: payload });
      if (!response.ok) throw new Error(`The order endpoint returned HTTP ${response.status}.`);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'The order could not be sent. Please try WhatsApp instead.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Seo
        title="Digital Service Centre — Online Services & Orders"
        description="Request printing, scanning, binding, lamination, stationery and document-assistance services online from VidyaHelp Digital Service Centre."
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hero-grid-bg" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-royal/35 blur-3xl" />
        <div className="container-x relative py-10 sm:py-14 lg:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60 sm:text-sm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-accent">Home</Link><span>/</span>
            <Link to="/digital-service-centre" className="hover:text-accent">Digital Service Centre</Link><span>/</span>
            <span className="text-white">Online services</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                <Sparkles size={14} /> VidyaHelp service desk
              </span>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
                Document services, made simple to order.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                Choose what you need, add your instructions, and review an indicative estimate before sending your request. Our team confirms availability and the final price before work begins.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#order" className="btn-accent">Build an order <ArrowRight size={16} /></a>
                <Link to="/digital-service-centre" className="btn-ghost !border-white/25 !bg-transparent !text-white hover:!border-accent hover:!text-accent">About the service centre</Link>
              </div>
              <p className="mt-5 text-xs text-white/55">No payment is taken on this website. Government charges, if any, are separate.</p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-lift backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">A clearer way to request</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">From file to finished service</h2>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent"><UploadCloud size={24} /></span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  ['01', 'Choose a service'],
                  ['02', 'Set your options'],
                  ['03', 'Review an estimate'],
                  ['04', 'Send your request'],
                ].map(([number, label]) => (
                  <div key={number} className="rounded-2xl border border-white/10 bg-navy/35 p-4">
                    <span className="text-xs font-bold tracking-widest text-accent">{number}</span>
                    <p className="mt-2 text-sm font-semibold text-white/90">{label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-white/70">
                <ShieldCheck className="mt-0.5 shrink-0 text-accent" size={18} />
                <p>Files stay on your device unless you submit through the configured form endpoint or attach them yourself in WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHead
            eyebrow="Services"
            title={<>Useful support for your <span className="italic text-royal">next task</span></>}
            desc="Pick a service to add it to your request. Final scope, timing and price are confirmed by the team before processing."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {orderServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.id} delay={(index % 3) * 50} className="h-full min-w-0">
                  <article className={`card flex h-full flex-col p-6 ${serviceId === service.id ? 'border-royal/40 shadow-lift' : ''}`}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-royal/10 text-royal"><Icon size={22} /></span>
                      <span className="rounded-full bg-mist px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate2/65">{service.tag}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-navy">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate2/75">{service.description}</p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy/10 pt-4">
                      <span className="text-sm font-semibold text-royal">{service.rateLabel}</span>
                      <button type="button" onClick={() => chooseService(service.id, true)} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-royal">
                        Select <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Simple process" title="A few details. A clear next step." desc="Create a request on your phone or computer; we'll confirm the practical details with you." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { number: '01', icon: FileText, title: 'Choose your service', copy: 'Select printing, scanning, binding, stationery or assisted support.' },
              { number: '02', icon: UploadCloud, title: 'Share instructions', copy: 'Add quantities, print preferences and supporting files if needed.' },
              { number: '03', icon: CheckCircle2, title: 'Review the estimate', copy: 'See the indicative calculation; our team confirms the final price first.' },
              { number: '04', icon: Send, title: 'Send your request', copy: 'Continue by secure form when configured, or send the order details on WhatsApp.' },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number}>
                  <div className="card h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-accent"><Icon size={20} /></span>
                      <span className="font-display text-3xl font-semibold text-navy/15">{step.number}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-navy">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate2/75">{step.copy}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHead align="left" eyebrow="Indicative pricing" title={<>Know the likely cost <span className="italic text-royal">before you send</span></>} desc="Starting estimates for common document work. Confirm the final amount with our team before proceeding." />
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
              <Sparkles className="mt-0.5 shrink-0 text-amber-600" size={18} />
              <p>Rates are estimates, not a payment request. Special sizes, materials, government fees and service availability can change the final quote.</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft">
            {[
              ['Black & white printing / photocopy', 'From ₹2 per A4 page'],
              ['Colour printing', 'From ₹5 per A4 page'],
              ['A3 printing', 'Estimated at 5× A4 rate'],
              ['Document scanning', 'From ₹5 per page'],
              ['Lamination', 'From ₹40 per item'],
              ['Spiral binding', 'From ₹20 per set'],
              ['100+ print pages', '10% bulk discount estimate'],
              ['Urgent handling', 'Add ₹20 estimate'],
            ].map(([label, price], index) => (
              <div key={label} className={`flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 ${index > 0 ? 'border-t border-navy/5' : ''}`}>
                <span className="text-sm font-medium text-slate2/80">{label}</span>
                <span className="text-sm font-semibold text-navy sm:text-right">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="order" className="scroll-mt-24 bg-gradient-to-b from-mist to-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHead
            eyebrow="Start an order"
            title={<>Build your request <span className="italic text-royal">in one place</span></>}
            desc="Add the service and contact details. If online file submission is not configured, your files remain on your device and must be attached in WhatsApp."
          />

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.15fr_.85fr]">
            <form onSubmit={submitOrder} className="card space-y-6 p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-service" className="label">Service</label>
                  <select id="order-service" className="input" value={serviceId} onChange={(event) => chooseService(event.target.value as ServiceId)}>
                    {orderServices.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
                  </select>
                </div>
                {selectedService.quantityLabel && (
                  <div>
                    <label htmlFor="order-quantity" className="label">{selectedService.quantityLabel}</label>
                    <input id="order-quantity" type="number" min="1" max="10000" step="1" required className="input" value={quantity} onChange={(event) => { setQuantity(event.target.value); setHandoffReady(false); }} />
                  </div>
                )}
              </div>

              {serviceId === 'printing' && (
                <div className="grid gap-4 rounded-2xl border border-navy/10 bg-mist/60 p-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="print-colour" className="label">Print colour</label>
                    <select id="print-colour" className="input" value={printColour} onChange={(event) => setPrintColour(event.target.value as 'bw' | 'colour')}>
                      <option value="bw">Black &amp; white — ₹2 / A4 page</option>
                      <option value="colour">Colour — ₹5 / A4 page</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="paper-size" className="label">Paper size</label>
                    <select id="paper-size" className="input" value={paperSize} onChange={(event) => setPaperSize(event.target.value as 'A4' | 'A3')}>
                      <option value="A4">A4 standard</option>
                      <option value="A3">A3 (estimated at 5× A4)</option>
                    </select>
                  </div>
                  <p className="text-xs leading-relaxed text-slate2/65 sm:col-span-2">Enter the number of printed page sides. Add duplex or finishing preferences in the notes; the team will confirm any price changes.</p>
                </div>
              )}

              {unitRate !== null && (
                <label className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-4">
                  <input type="checkbox" checked={urgent} onChange={(event) => setUrgent(event.target.checked)} className="mt-1 accent-royal" />
                  <span>
                    <span className="block text-sm font-semibold text-navy">Request urgent handling</span>
                    <span className="mt-1 block text-xs text-slate2/65">Adds an indicative ₹20; timing and availability are confirmed by the team.</span>
                  </span>
                </label>
              )}

              <div>
                <label htmlFor="order-files" className="label">Files (optional)</label>
                <div className="rounded-2xl border border-dashed border-royal/35 bg-royal/[0.04] p-4 sm:p-5">
                  <input
                    id="order-files"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={pickFiles}
                    className="block w-full min-w-0 text-sm text-slate2 file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-royal"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-slate2/60">
                    PDF, JPG, PNG, DOC or DOCX · up to 5 files · 10 MB each. Read our <Link to="/privacy-policy" className="font-semibold text-royal underline">Privacy Policy</Link> before sharing sensitive documents.
                  </p>
                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((file) => (
                        <li key={`${file.name}-${file.lastModified}`} className="flex min-w-0 items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-xs">
                          <span className="min-w-0 break-all text-slate2/75">{file.name} <span className="text-slate2/50">({(file.size / 1024).toFixed(0)} KB)</span></span>
                          <button type="button" aria-label={`Remove ${file.name}`} onClick={() => { setFiles((current) => current.filter((entry) => entry !== file)); setConsent(false); setHandoffReady(false); }} className="shrink-0 rounded-full p-1.5 text-slate2/50 hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {fileError && <p className="mt-2 text-xs font-medium text-red-600" role="alert">{fileError}</p>}
                  {files.length > 0 && (
                    <label className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate2/70">
                      <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 shrink-0 accent-royal" />
                      {siteConfig.formsEndpoint
                        ? 'I consent to sending these documents to VidyaHelp for this request.'
                        : 'I understand these files are not uploaded from this page; I will attach them myself in the WhatsApp chat.'}
                    </label>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-name" className="label">Your name</label>
                  <input id="order-name" required minLength={2} className="input" autoComplete="name" value={customerName} onChange={(event) => { setCustomerName(event.target.value); setHandoffReady(false); }} placeholder="Full name" />
                </div>
                <div>
                  <label htmlFor="order-phone" className="label">Phone number</label>
                  <input id="order-phone" required type="tel" autoComplete="tel" className="input" value={phone} onChange={(event) => { setPhone(event.target.value); setHandoffReady(false); }} placeholder="+91 ..." />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-collection" className="label">Collection preference</label>
                  <select id="order-collection" className="input" value={collection} onChange={(event) => setCollection(event.target.value)}>
                    <option>Please confirm with me</option>
                    <option>Collect from the service centre</option>
                    <option>Discuss another option</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="order-notes" className="label">Extra instructions</label>
                  <input id="order-notes" className="input" maxLength={500} value={notes} onChange={(event) => { setNotes(event.target.value); setHandoffReady(false); }} placeholder="Sides, binding, deadline..." />
                </div>
              </div>

              {submitError && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{submitError}</p>}
              {submitted && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" role="status">
                  <p className="font-semibold">Your request was sent.</p>
                  <p className="mt-1">The team will confirm availability, final pricing and collection details. No payment was taken here.</p>
                </div>
              )}
              {handoffReady && (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                  <p className="text-sm font-semibold text-green-900">Your order details are ready.</p>
                  <p className="mt-1 text-xs leading-relaxed text-green-800">WhatsApp does not receive files selected on this page. Attach your documents in the chat before sending your request.</p>
                  <a href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer" className="btn-primary mt-4 w-full bg-[#128C4A] hover:bg-[#0D713B] sm:w-auto"><MessageCircle size={16} /> Open WhatsApp order</a>
                </div>
              )}

              {!submitted && (
                <button type="submit" disabled={sending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                  {sending ? 'Sending request…' : siteConfig.formsEndpoint ? <><Send size={16} /> Send service request</> : <><MessageCircle size={16} /> Prepare WhatsApp order</>}
                </button>
              )}
              <p className="text-[11px] leading-relaxed text-slate2/55">
                {siteConfig.formsEndpoint
                  ? 'Your request and selected files are sent to the configured form endpoint. The team confirms the final price before starting work.'
                  : 'Online file upload is not configured on this site yet. Files stay on your device until you attach them in WhatsApp. No order is sent until you choose Open WhatsApp order.'}
              </p>
            </form>

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-lift sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Order estimate</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">{selectedService.title}</h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-accent"><Sparkles size={20} /></span>
                </div>
                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex justify-between gap-3 text-white/70"><span>{selectedService.quantityLabel ?? 'Request'}</span><span className="font-semibold text-white">{selectedService.quantityLabel ? count : 'Quote'}</span></div>
                  {serviceId === 'printing' && <div className="flex justify-between gap-3 text-white/70"><span>Print preference</span><span className="text-right font-semibold text-white">{printColour === 'bw' ? 'B&W' : 'Colour'} · {paperSize}</span></div>}
                  {subtotal !== null && <div className="flex justify-between gap-3 text-white/70"><span>Starting subtotal</span><span className="font-semibold text-white">{formatPrice(subtotal)}</span></div>}
                  {bulkDiscount > 0 && <div className="flex justify-between gap-3 text-emerald-300"><span>Bulk estimate</span><span>-{formatPrice(bulkDiscount)}</span></div>}
                  {rushFee > 0 && <div className="flex justify-between gap-3 text-white/70"><span>Urgent handling estimate</span><span className="font-semibold text-white">+{formatPrice(rushFee)}</span></div>}
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xs text-white/55">Indicative total</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-accent">{estimate === null ? 'Quote required' : formatPrice(estimate)}</p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/55">Final price depends on file review, materials and availability. We confirm it with you before proceeding.</p>
              </div>

              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-soft">
                <h3 className="font-display text-lg font-semibold text-navy">Good to know</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate2/75">
                  <li className="flex items-start gap-2"><BadgeCheck className="mt-0.5 shrink-0 text-royal" size={17} />No payment is collected on this page.</li>
                  <li className="flex items-start gap-2"><Clock className="mt-0.5 shrink-0 text-royal" size={17} />Timing is confirmed after the request is reviewed.</li>
                  <li className="flex items-start gap-2"><GraduationCap className="mt-0.5 shrink-0 text-royal" size={17} />Application help does not guarantee official approval.</li>
                </ul>
              </div>
              <div className="rounded-3xl border border-royal/15 bg-royal/[0.04] p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-navy"><MapPin size={16} className="text-royal" /> Service centre</p>
                <p className="mt-2 text-sm leading-relaxed text-slate2/70">{siteConfig.address}</p>
                <p className="mt-2 text-xs text-slate2/55">{siteConfig.hours} · confirm collection details with our team.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-white pb-16">
        <div className="container-x">
          <div className="rounded-3xl border border-navy/10 bg-gradient-to-r from-navy to-royal p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Need a person to help?</p>
                <h2 className="mt-2 font-display text-2xl font-semibold">Ask our service team before you order.</h2>
                <p className="mt-2 text-sm text-white/70">We can clarify a file format, an application step or a finishing option.</p>
              </div>
              <a href={whatsappLink('Hello VidyaHelp, I have a question about Digital Service Centre services.')} target="_blank" rel="noreferrer" className="btn-ghost shrink-0 !border-white/25 !bg-transparent !text-white hover:!border-accent hover:!text-accent"><MessageCircle size={16} /> Message us</a>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
