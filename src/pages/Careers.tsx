import { useState } from 'react';
import { Briefcase, GraduationCap, Headset, Printer, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { Seo, Reveal, PageHero, SectionHead } from '../components/ui';
import { FinalCTA } from '../components/Footer';

const roles = [
  { icon: GraduationCap, t: 'Trainer / Faculty', d: 'Deliver technical & professional training programs (online / centre-based).', tag: 'Education & Academy' },
  { icon: Briefcase, t: 'Web / Software Developer', d: 'Build websites and business applications with React & modern stacks.', tag: 'Digital & IT' },
  { icon: Headset, t: 'Customer Support Executive', d: 'Inbound/outbound support, email & chat for business clients.', tag: 'BPO & BPS' },
  { icon: Printer, t: 'Digital Service Centre Associate', d: 'Printing, documentation & online application assistance at our centre.', tag: 'Service Centre' },
  { icon: Briefcase, t: 'Digital Marketing Executive', d: 'Social media, SEO basics and campaign support for clients.', tag: 'Digital & IT' },
];
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export default function Careers() {
  const [f, setF] = useState({ name: '', email: '', phone: '', role: '', msg: '' });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const er: Record<string, string> = {};
    if (f.name.trim().length < 2) er.name = 'Enter your name.'; if (!emailOk(f.email)) er.email = 'Enter a valid email.';
    if (f.phone.replace(/\D/g, '').length < 10) er.phone = 'Enter a valid phone.'; if (!f.role) er.role = 'Select a role.';
    setErrs(er); if (Object.keys(er).length) return;
    setStatus('loading'); setTimeout(() => setStatus('done'), 900);
  };
  return (
    <>
      <Seo title="Careers" description="Join VidyaHelp Enterprises Solutions — trainer, developer, BPO support and digital service centre roles. Apply online." />
      <PageHero eyebrow="Careers" title="Grow your career with VidyaHelp" desc="We are building a multi-service organisation across India. If you are helpful, skilled and dependable, we would like to hear from you." crumbs="Home / Careers" />
      <section className="container-x py-16 sm:py-20">
        <SectionHead eyebrow="Open interests" title="Roles we regularly welcome" desc="No fabricated openings — these are role families we hire for as divisions grow. Apply and we will contact you when a match opens." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((r, i) => <Reveal key={r.t} delay={(i % 3) * 80}><div className="card h-full p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-light text-royal"><r.icon size={20} /></span><h3 className="mt-3 font-display text-xl font-semibold text-navy">{r.t}</h3><p className="mt-1 text-sm leading-relaxed text-slate2/80">{r.d}</p><span className="mt-4 inline-block rounded-full bg-mist px-3 py-1 text-xs font-bold text-navy">{r.tag}</span></div></Reveal>)}
        </div>
      </section>
      <section className="bg-mist py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal><h2 className="font-display text-3xl font-semibold text-navy">Apply now</h2><p className="mt-3 leading-relaxed text-slate2/80">Tell us the role family and your background. Shortlisted candidates are contacted for a conversation — we never charge candidates any fee.</p></Reveal>
          <Reveal delay={100}>
            {status === 'done' ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-soft"><CheckCircle2 className="mx-auto text-emerald-600" size={36} /><h3 className="mt-3 font-display text-xl font-semibold text-navy">Application received</h3><p className="mt-1 text-sm text-slate2/75">Thank you, {f.name.split(' ')[0]}. We will reach out if your profile matches an opening.</p></div>
            ) : (
              <form onSubmit={submit} noValidate className="card space-y-4 p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="label" htmlFor="c-name">Full Name *</label><input id="c-name" className="input" value={f.name} onChange={set('name')} placeholder="Your name" />{errs.name && <p className="err">{errs.name}</p>}</div>
                  <div><label className="label" htmlFor="c-phone">Phone *</label><input id="c-phone" className="input" value={f.phone} onChange={set('phone')} placeholder="+91 ..." />{errs.phone && <p className="err">{errs.phone}</p>}</div>
                </div>
                <div><label className="label" htmlFor="c-email">Email *</label><input id="c-email" type="email" className="input" value={f.email} onChange={set('email')} placeholder="you@example.com" />{errs.email && <p className="err">{errs.email}</p>}</div>
                <div><label className="label" htmlFor="c-role">Role of Interest *</label><select id="c-role" className="input" value={f.role} onChange={set('role')}><option value="">Select…</option>{roles.map((r) => <option key={r.t}>{r.t}</option>)}<option>Other / General Application</option></select>{errs.role && <p className="err">{errs.role}</p>}</div>
                <div><label className="label" htmlFor="c-msg">Experience / Notes</label><textarea id="c-msg" className="input min-h-24" value={f.msg} onChange={set('msg')} placeholder="Skills, experience, location…" /></div>
                <button className="btn-primary w-full sm:w-auto" disabled={status === 'loading'}>{status === 'loading' ? <><Loader2 className="animate-spin" size={16} /> Submitting…</> : <><Send size={16} /> Submit Application</>}</button>
                <style>{`.err{margin-top:4px;font-size:12px;font-weight:500;color:#dc2626}`}</style>
              </form>
            )}
          </Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
