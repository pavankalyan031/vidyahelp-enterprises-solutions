import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { X, Loader2, CheckCircle2, Send } from 'lucide-react';
import { serviceCategories, siteConfig, whatsappLink } from '../data/site';

const Ctx = createContext<{ openQuote: (preset?: string) => void }>({ openQuote: () => {} });
export const useQuote = () => useContext(Ctx);

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => /^[+\d][\d\s-]{7,15}$/.test(v.trim());

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState('');
  const openQuote = useCallback((p = '') => { setPreset(p); setOpen(true); }, []);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', fn);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { window.removeEventListener('keydown', fn); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <Ctx.Provider value={{ openQuote }}>
      {children}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Get a quote" onClick={() => setOpen(false)}>
          <div className="max-h-[calc(100dvh-2rem)] w-full max-w-[520px] overflow-hidden rounded-3xl bg-white p-5 shadow-lift sm:p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[22px] font-semibold leading-tight text-navy">Get a Quote</h3>
                <p className="mt-0.5 text-xs text-slate2/70">Tell us what you need — we reply with next steps. No payment on this website.</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="shrink-0 rounded-full bg-mist p-1.5 text-navy hover:bg-navy hover:text-white"><X size={16} /></button>
            </div>
            <_enquiry_service key={preset} presetSubject={preset} compact onDone={() => setTimeout(() => setOpen(false), 2600)} />
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

interface Fields { name: string; email: string; phone: string; company: string; category: string; subject: string; message: string; }

export function EnquiryForm({ presetCategory = '', presetSubject = '', compact = false, submitLabel = 'Submit Enquiry', showUpload = false, onDone }: {
  presetCategory?: string; presetSubject?: string; compact?: boolean; submitLabel?: string; showUpload?: boolean; onDone?: () => void;
}) {
  const [f, setF] = useState<Fields>({ name: '', email: '', phone: '', company: '', category: presetCategory, subject: presetSubject, message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'demo' | 'error'>('idle');
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [consent, setConsent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  const pickFiles = (list: FileList | null) => {
    setFileError(''); if (!list) return;
    const arr = Array.from(list); const okTypes = ['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    for (const file of arr) {
      if (!okTypes.includes(file.type)) { setFileError(`"${file.name}" — only PDF, JPG, PNG or DOC/DOCX allowed.`); return; }
      if (file.size > 10 * 1024 * 1024) { setFileError(`"${file.name}" exceeds 10 MB limit.`); return; }
    }
    setFiles(arr.slice(0, 5));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof Fields, string>> = {};
    if (f.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!emailOk(f.email)) errs.email = 'Please enter a valid email address.';
    if (!phoneOk(f.phone)) errs.phone = 'Please enter a valid phone number.';
    if (!f.category) errs.category = 'Please select a service category.';
    if (f.subject.trim().length < 3) errs.subject = 'Please add a short subject.';
    if (f.message.trim().length < 10) errs.message = 'Please describe your requirement (min. 10 characters).';
    setErrors(errs);
    if (showUpload && files.length && !consent) { setFileError('Please confirm consent before we process your documents.'); return; }
    if (Object.keys(errs).length) return;
    setStatus('loading');
    try {
      if (siteConfig.formsEndpoint) {
        const fd = new FormData();
        Object.entries(f).forEach(([k, v]) => fd.append(k, v));
        files.forEach((file) => fd.append('documents', file));
        const res = await fetch(siteConfig.formsEndpoint, { method: 'POST', body: fd });
        if (!res.ok) throw new Error('submit failed');
        setStatus('success');
        onDone?.();
      } else {
        setStatus('demo');
      }
    } catch { setStatus('error'); }
  };

  if (status === 'demo') {
    const message = [
      'Hello VidyaHelp, I would like to make an enquiry.',
      `Name: ${f.name.trim()}`,
      `Email: ${f.email.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Service: ${f.category}`,
      `Subject: ${f.subject.trim()}`,
      `Message: ${f.message.trim()}`,
      files.length ? 'I will attach my files manually in WhatsApp.' : '',
    ].filter(Boolean).join('\n');
    return (
      <div className={`rounded-2xl border border-amber-200 bg-amber-50 text-center ${compact ? 'px-4 py-5' : 'p-6'}`} role="status">
        <h4 className="font-display text-lg font-semibold text-navy">This form did not send your enquiry</h4>
        <p className="mt-2 text-sm text-slate2/80">No submission endpoint is configured, so your details and files have not left this device. Continue in WhatsApp to send your message; attach any files there yourself.</p>
        <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn-primary mt-4">Continue in WhatsApp</a>
        <button type="button" onClick={() => setStatus('idle')} className="mt-4 block w-full text-sm font-semibold text-royal hover:underline">Back to the form</button>
      </div>
    );
  }

  if (status === 'success') return (
    <div className={`rounded-2xl border border-emerald-200 bg-emerald-50 text-center ${compact ? 'px-4 py-5' : 'p-6'}`} role="status">
      <CheckCircle2 className="mx-auto text-emerald-600" size={compact ? 28 : 36} />
      <h4 className={`${compact ? 'mt-2 text-lg' : 'mt-3 text-xl'} font-display font-semibold text-navy`}>Enquiry received — thank you{f.name ? `, ${f.name.split(' ')[0]}` : ''}!</h4>
      <p className="mt-1 text-sm text-slate2/80">Your enquiry has been sent to our team. We will get in touch shortly.</p>
    </div>
  );

  const err = (k: keyof Fields) => errors[k] ? <p className="mt-0.5 text-[11px] font-medium leading-tight text-red-600">{errors[k]}</p> : null;
  const inp = compact ? 'input !px-3 !py-2.5 text-[13px]' : 'input';
  const lbl = compact ? 'label !mb-1 !text-[10px]' : 'label';
  const rowCls = compact ? 'grid grid-cols-2 gap-3' : 'grid gap-4 min-[480px]:grid-cols-2';
  return (
    <form onSubmit={submit} noValidate className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className={rowCls}>
        <div><label className={lbl} htmlFor="f-name">Full Name *</label><input id="f-name" className={inp} placeholder="Your name" value={f.name} onChange={set('name')} />{err('name')}</div>
        <div><label className={lbl} htmlFor="f-phone">Phone Number *</label><input id="f-phone" className={inp} type="tel" placeholder="+91 ..." value={f.phone} onChange={set('phone')} />{err('phone')}</div>
      </div>
      <div className={rowCls}>
        <div><label className={lbl} htmlFor="f-email">Email Address *</label><input id="f-email" className={inp} type="email" placeholder="you@example.com" value={f.email} onChange={set('email')} />{err('email')}</div>
        <div><label className={lbl} htmlFor="f-cat">Service Category *</label>
          <select id="f-cat" className={inp} value={f.category} onChange={set('category')}>
            <option value="">Select a service…</option>{serviceCategories.map((c) => <option key={c}>{c}</option>)}
          </select>{err('category')}</div>
      </div>
      {!compact && <div><label className={lbl} htmlFor="f-co">Company / Institution (optional)</label><input id="f-co" className={inp} placeholder="Organisation name" value={f.company} onChange={set('company')} /></div>}
      <div><label className={lbl} htmlFor="f-sub">Subject *</label><input id="f-sub" className={inp} placeholder="e.g. Website for my business" value={f.subject} onChange={set('subject')} />{err('subject')}</div>
      <div><label className={lbl} htmlFor="f-msg">Message *</label><textarea id="f-msg" rows={compact ? 3 : undefined} className={`${inp} ${compact ? 'min-h-[68px] resize-none' : 'min-h-28 resize-y'}`} placeholder="Describe your requirement, timeline and any details…" value={f.message} onChange={set('message')} />{err('message')}</div>

      {showUpload && (
        <div className="rounded-2xl border border-dashed border-royal/40 bg-royal-light/60 p-5">
          <label className="label" htmlFor="f-files">Upload Documents (PDF, JPG, PNG, DOC · max 10 MB each, up to 5)</label>
          <input id="f-files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={(e) => pickFiles(e.target.files)} className="block w-full text-sm text-slate2 file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-royal" />
          {files.length > 0 && <ul className="mt-3 space-y-1 text-xs text-slate2/80">{files.map((x) => <li key={x.name}>✓ {x.name} ({(x.size / 1024).toFixed(0)} KB)</li>)}</ul>}
          {fileError && <p className="mt-2 text-xs font-medium text-red-600">{fileError}</p>}
          <label className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate2/80">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
            I agree to share these files for this enquiry. They are sent only if a submission endpoint is configured; otherwise the form runs in demo mode and does not deliver them. The endpoint provider's privacy and retention terms apply.
          </label>
          <p className="mt-2 text-[11px] text-slate2/60">Do not attach sensitive documents unless necessary. Digital Service Centre order files are not uploaded here; attach them manually in WhatsApp if you choose.</p>
        </div>
      )}

      {status === 'error' && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">Something went wrong sending your enquiry. Please try again or WhatsApp us.</p>}
      <button type="submit" disabled={status === 'loading'} className={`btn-primary disabled:opacity-60 ${compact ? 'w-full !py-2.5' : 'w-full sm:w-auto'}`}>
        {status === 'loading' ? <><Loader2 className="animate-spin" size={16} /> Sending…</> : <><Send size={15} /> {submitLabel}</>}
      </button>
      <p className="text-[10px] leading-tight text-slate2/55">By submitting, you agree to our <a className="underline" href="/privacy-policy">Privacy Policy</a>. We never sell your data.</p>
    </form>
  );
}
// alias keeps modal usage readable
const _enquiry_service = EnquiryForm;
