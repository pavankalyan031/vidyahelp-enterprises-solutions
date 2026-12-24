import { Mail, Phone, MapPin, Clock, MessageCircle, Map } from 'lucide-react';
import { Seo, Reveal, PageHero } from '../components/ui';
import { EnquiryForm } from '../components/Quote';
import { siteConfig, whatsappLink } from '../data/site';

const cards = [
  { icon: Mail, label: 'Email Us', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: 'Call Us', value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/[^+\d]/g, '')}` },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with our team', href: whatsappLink() },
  { icon: Clock, label: 'Business Hours', value: siteConfig.hours },
];
export default function Contact() {
  return (
    <>
      <Seo title="Contact Us" description="Contact VidyaHelp Enterprises Solutions for education, digital & IT, BPO/BPS, digital service centre and professional services enquiries." />
      <PageHero eyebrow="Contact Us" title="Tell Us What You Need. Our Team Will Get in Touch." desc="Send an enquiry below, call, email or WhatsApp — we aim to respond within one working day." crumbs="Home / Contact Us" />
      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 70}>
              {c.href ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card block h-full p-6"><c.icon className="text-royal" size={22} /><p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate2/60">{c.label}</p><p className="mt-1 font-semibold text-navy">{c.value}</p></a>
                : <div className="card h-full p-6"><c.icon className="text-royal" size={22} /><p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate2/60">{c.label}</p><p className="mt-1 font-semibold text-navy">{c.value}</p></div>}
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal><div className="card p-7 sm:p-8"><h2 className="font-display text-2xl font-semibold text-navy">Send an enquiry</h2><p className="mb-6 mt-1 text-sm text-slate2/70">All fields marked * are required. If no form endpoint is configured, you can continue by sending a WhatsApp draft yourself.</p><EnquiryForm submitLabel="Send Message" /></div></Reveal>
          <div className="space-y-5">
            <Reveal><div className="card p-7"><MapPin className="text-royal" size={22} /><h3 className="mt-3 font-display text-lg font-semibold text-navy">Visit / Address</h3><p className="mt-1 text-sm leading-relaxed text-slate2/80">{siteConfig.address}</p><p className="text-sm text-slate2/60">Configure your real address in <code className="rounded bg-mist px-1">src/data/site.ts</code>.</p></div></Reveal>
            <Reveal delay={90}>
              <div className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white">
                <div className="absolute inset-0 hero-grid-bg" />
                <div className="relative">
                  <Map className="text-accent" size={26} />
                  <h3 className="mt-3 font-display text-xl font-semibold">Find us on the map</h3>
                  <p className="mt-1 text-sm text-white/75">Sirpur-Kaghaznagar, Komaram Bheem Asifabad district, Telangana, India — PIN 504296.</p>
                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/15">
                    <iframe
                      title="VidyaHelp location — Sirpur-Kaghaznagar"
                      src="https://www.google.com/maps?q=Sirpur-Kaghaznagar,+Komaram+Bheem+Asifabad,+Telangana+504296&output=embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-56 w-full border-0"
                    />
                  </div>
                  <a href="https://www.google.com/maps/search/?api=1&query=Sirpur-Kaghaznagar,+Komaram+Bheem+Asifabad,+Telangana+504296" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">Open in Google Maps ↗</a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
