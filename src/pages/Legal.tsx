import { Seo, PageHero } from '../components/ui';
import { FinalCTA } from '../components/Footer';

function LegalDoc({ title, updated, sections, seoTitle, seoDesc }: { title: string; updated: string; sections: [string, string][]; seoTitle: string; seoDesc: string }) {
  return (
    <>
      <Seo title={seoTitle} description={seoDesc} />
      <PageHero eyebrow="Legal" title={title} desc={`Last updated: ${updated}. This is a website policy template — have it reviewed by a qualified professional before commercial launch.`} crumbs={`Home / ${title}`} />
      <section className="container-x max-w-4xl py-14 sm:py-20">
        <div className="space-y-10">
          {sections.map(([h, b]) => (
            <div key={h}><h2 className="font-display text-2xl font-semibold text-navy">{h}</h2><p className="mt-3 leading-relaxed text-slate2/85">{b}</p></div>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function Privacy() {
  return <LegalDoc seoTitle="Privacy Policy" seoDesc="How VidyaHelp Enterprises Solutions collects, uses, protects and deletes personal data and uploaded documents." title="Privacy Policy" updated="December 2026" sections={[
    ['1. Who we are', 'VidyaHelp Enterprises Solutions ("VidyaHelp", "we") operates this website and its education, digital, BPO and digital service centre divisions. Contact details are listed on the Contact page and in src/data/site.ts.'],
    ['2. Information we collect', 'Enquiry forms: name, email, phone, organisation, service category, subject and message. Document uploads (Digital Service Centre): files you provide for a specific request, with your explicit consent. We collect only what is needed to respond and fulfil your request.'],
    ['3. How we use it', 'To respond to enquiries, prepare quotes, deliver requested services, keep you updated, improve our services and meet legal obligations. We never sell personal data.'],
    ['4. Document handling & retention', 'Uploaded documents are validated (type/size), stored privately with restricted access (never public), processed only for your request, and deleted after fulfilment or within a defined retention window communicated at upload. Do not upload documents you are not authorised to share.'],
    ['5. Sharing', 'Data is shared only with team members / processors needed for delivery (e.g. form/email provider, private file storage) under confidentiality. Government submissions are made only as instructed by you, through the respective official channels.'],
    ['6. Your rights', 'You may request access, correction or deletion of your data, and withdraw consent for document processing, by contacting us. We will respond within a reasonable period.'],
    ['7. Security', 'TLS in transit, access controls, environment-based secrets (never in frontend code) and least-privilege handling. No system is perfectly secure — please avoid sending highly sensitive identifiers unless required for your service.'],
    ['8. Changes', 'We may update this policy; the date above denotes the current version. Significant changes will be highlighted on this page.'],
  ]} />;
}
export function Terms() {
  return <LegalDoc seoTitle="Terms & Conditions" seoDesc="Terms governing use of the VidyaHelp Enterprises Solutions website and enquiry services." title="Terms & Conditions" updated="December 2026" sections={[
    ['1. Website use', 'This website presents VidyaHelp services and accepts enquiries. Submitting a form does not create a contract — services begin only after scope, price and timeline are confirmed by both sides. No online payment is taken on this website unless explicitly stated.'],
    ['2. Service descriptions', 'Descriptions are general information. Final deliverables, timelines and pricing are confirmed per enquiry/project. Training programs do not award accredited degrees or certificates unless authorised for that specific program.'],
    ['3. Application assistance disclaimer', 'Digital Service Centre assistance covers preparation and guidance only. Approvals and outcomes are decided solely by the respective authority/institution. Regulated services require appropriately qualified or authorised professionals.'],
    ['4. Acceptable use', 'You agree not to misuse forms/uploads, submit unlawful or infringing material, or attempt to disrupt the service. We may refuse enquiries that appear unlawful or abusive.'],
    ['5. Intellectual property', 'VidyaHelp branding, content and design on this site belong to VidyaHelp unless stated. Demo portfolio items are concepts, not client work.'],
    ['6. Liability', 'To the maximum extent permitted by law, VidyaHelp is not liable for indirect losses arising from reliance on website content or third-party authority decisions.'],
    ['7. Governing law & contact', 'These terms are governed by the laws of India. Questions: use the Contact page.'],
  ]} />;
}
export function Refund() {
  return <LegalDoc seoTitle="Refund / Cancellation Policy" seoDesc="Refund and cancellation principles for VidyaHelp services — confirmed per project before work begins." title="Refund / Cancellation Policy" updated="December 2026" sections={[
    ['1. General principle', 'Because services are scoped and priced per request, refund/cancellation terms are confirmed in writing (quote/proposal) before work begins and prevail for that engagement.'],
    ['2. Before work begins', 'If you cancel before delivery starts, any advance paid for that specific service is refundable, minus only third-party amounts already irrevocably incurred on your behalf (disclosed to you).'],
    ['3. After work begins', 'Completed / delivered portions are non-refundable. For milestone projects, refunds (if any) apply to undelivered milestones as per the agreed proposal.'],
    ['4. Service-centre requests', 'Printing/binding/document services confirmed and produced to specification are not refundable; errors caused by us will be re-done or adjusted. Government fees paid to authorities are governed by those authorities.'],
    ['5. How to request', 'Contact us with your request/reference. Approved refunds are processed to the original payment method within a reasonable timeline stated in your confirmation.'],
  ]} />;
}
