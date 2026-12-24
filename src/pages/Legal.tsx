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
  return <LegalDoc seoTitle="Privacy Policy" seoDesc="How VidyaHelp Enterprises Solutions handles enquiry information, optional attachments and WhatsApp requests." title="Privacy Policy" updated="December 2026" sections={[
    ['1. Who we are', 'VidyaHelp Enterprises Solutions ("VidyaHelp", "we") operates this website and its education, digital, BPO and digital service centre divisions. Contact details are listed on the Contact page and in src/data/site.ts.'],
    ['2. Information we collect', 'Enquiry forms may collect your name, email, phone, organisation, service category, subject, message and optional attachments. If no submission endpoint is configured, these forms run in demo mode and do not deliver submissions. The Digital Service Centre order builder prepares a WhatsApp message in your browser; the message is sent only if you choose to send it in WhatsApp. Files selected in the order builder are not uploaded by this website.'],
    ['3. How we use it', 'To respond to enquiries, prepare quotes, deliver requested services, keep you updated, improve our services and meet legal obligations. We never sell personal data.'],
    ['4. Document handling & retention', 'The Digital Service Centre order builder does not upload or store selected files. You may attach files yourself in WhatsApp; WhatsApp then handles them under its own terms and privacy practices. For enquiry forms, optional attachments are sent to the configured endpoint only when one is set. The endpoint provider controls its own storage, access and retention; check its terms before sending sensitive files. Do not share documents you are not authorised to disclose.'],
    ['5. Sharing', 'If you send a request through WhatsApp, the information and any files you attach are processed by WhatsApp under its terms. Enquiry form submissions are sent to the configured endpoint when present. Government submissions are made only as instructed by you, through the respective official channels.'],
    ['6. Your rights', 'You may request access, correction or deletion of your data, and withdraw consent for document processing, by contacting us. We will respond within a reasonable period.'],
    ['7. Security', 'The order builder does not transmit files until you choose to attach them in WhatsApp. Other form submissions depend on the configured endpoint and your chosen third-party service. No system is perfectly secure — please avoid sharing highly sensitive identifiers unless required for your service.'],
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
