import { GraduationCap, Code2, Headset, Printer, Briefcase, HeartPulse } from 'lucide-react';
export interface ServiceCategory { title: string; items: string[]; }
export interface Division {
  id: string; path: string; name: string; short: string; tagline: string; description: string;
  icon: typeof GraduationCap; accent: string; highlights: string[]; categories: ServiceCategory[];
}

export const divisions: Division[] = [
  {
    id: 'education', path: '/education', name: 'Education & Academy', short: 'Education',
    tagline: 'Education, Training & Professional Development',
    description: 'We help students, professionals and educational institutions access the support, knowledge and services they need to grow.',
    icon: GraduationCap, accent: '#2563EB',
    highlights: ['Student Services', 'Technical Training', 'Professional Training', 'Institution Services'],
    categories: [
      { title: 'A. Student Services', items: ['School and college admission assistance', 'University application assistance', 'Course and career guidance', 'Entrance examination registration assistance', 'Scholarship application and renewal assistance', 'Student documentation support', 'Resume and career preparation'] },
      { title: 'B. Technical Training', items: ['Programming and Software Development', 'Python and Java', 'Web Development', 'Full Stack Development', 'Data Analytics', 'Artificial Intelligence and Machine Learning', 'Cloud Computing', 'DevOps', 'Database Management', 'Cybersecurity fundamentals'] },
      { title: 'C. Professional Training', items: ['Microsoft Excel', 'Power BI', 'Communication Skills', 'Interview Preparation', 'Resume Building', 'Workplace Productivity', 'Soft Skills and Professional Development'] },
      { title: 'D. Educational Institution Services', items: ['Admission enquiry management', 'Student registration support', 'Student database management', 'Website and portal development', 'Learning Management System (LMS) solutions', 'Attendance and academic record management', 'Training and placement coordination', 'Digital transformation for institutions'] },
    ],
  },
  {
    id: 'digital-it', path: '/digital-it', name: 'Digital & IT Solutions', short: 'Digital & IT',
    tagline: 'Digital & IT Solutions',
    description: 'We help businesses establish, improve and scale their digital presence through technology and innovative solutions.',
    icon: Code2, accent: '#06B6D4',
    highlights: ['Websites & Apps', 'Software & CRM/ERP', 'Digital Marketing', 'AI & Automation'],
    categories: [
      { title: 'A. Website Development', items: ['Business websites', 'Corporate websites', 'Portfolio websites', 'Landing pages', 'E-commerce websites', 'Educational websites', 'Custom web applications'] },
      { title: 'B. Application Development', items: ['Android applications', 'iOS applications', 'Cross-platform applications', 'Custom business applications', 'Management applications'] },
      { title: 'C. Software Development', items: ['CRM systems', 'ERP solutions', 'Inventory management systems', 'School and college management systems', 'Booking platforms', 'Customer management portals', 'Custom software solutions'] },
      { title: 'D. Digital Marketing', items: ['Social media management', 'Search Engine Optimization (SEO)', 'Google Business Profile management', 'Google Ads', 'Meta Ads', 'Lead generation', 'Online brand promotion'] },
      { title: 'E. Creative & Content Services', items: ['Logo and brand identity', 'Graphic design', 'Social media creatives', 'Reels and video editing', 'Business profile design', 'Website content', 'Digital brochures'] },
      { title: 'F. AI & Automation', items: ['AI chatbots', 'WhatsApp automation', 'Customer support automation', 'Business workflow automation', 'AI-powered business tools', 'Document processing automation', 'CRM and API integrations'] },
      { title: 'G. IT & Cloud Services', items: ['Hosting and deployment', 'Domain and business email setup', 'Cloud infrastructure support', 'Website maintenance', 'Backup and monitoring', 'Technical support'] },
    ],
  },
  {
    id: 'bpo', path: '/bpo-bps', name: 'BPO & BPS Services', short: 'BPO & BPS',
    tagline: 'Business Process Outsourcing & Business Support Services',
    description: 'Helping organizations improve efficiency by managing essential business operations through reliable, structured and technology-enabled services.',
    icon: Headset, accent: '#2563EB',
    highlights: ['Customer Support', 'Back Office', 'HR Support', 'Education BPO'],
    categories: [
      { title: 'A. Customer Support', items: ['Inbound customer support', 'Outbound calling', 'Email support', 'Chat support', 'Customer enquiry management', 'Complaint and ticket management'] },
      { title: 'B. Back Office Operations', items: ['Data entry', 'Data processing', 'Data validation', 'Document management', 'Data digitization', 'Record management'] },
      { title: 'C. Business Support', items: ['Virtual assistance', 'Administrative support', 'Appointment scheduling', 'Lead generation', 'CRM management', 'Sales coordination', 'Follow-up management'] },
      { title: 'D. HR & Recruitment Support', items: ['Recruitment coordination', 'Resume screening assistance', 'Interview scheduling', 'Candidate database management', 'Onboarding administration'] },
      { title: 'E. Education Process Outsourcing', items: ['Admission enquiry management', 'Student application processing', 'Student helpdesk', 'Fee reminder coordination', 'Student database management', 'Placement coordination'] },
      { title: 'F. E-commerce Operations', items: ['Product listing', 'Order processing', 'Customer coordination', 'Return and refund coordination'] },
      { title: 'G. Reporting & Data Services', items: ['Excel reporting', 'MIS reports', 'Dashboard preparation', 'Data cleaning', 'Business documentation'] },
    ],
  },
  {
    id: 'service-centre', path: '/digital-service-centre', name: 'Digital Service Centres', short: 'Service Centre',
    tagline: 'Your One-Stop Destination for Digital, Documentation & Professional Assistance.',
    description: 'Customer-friendly printing, documentation, application assistance and professional support for students, job seekers, individuals, local businesses and working professionals.',
    icon: Printer, accent: '#06B6D4',
    highlights: ['Printing & Xerox', 'PDF & Documents', 'Online Applications', 'EPFO Assistance'],
    categories: [
      { title: 'A. Printing & Xerox', items: ['Black and white printing', 'Colour printing', 'Photocopying', 'A4 and A3 printing', 'Bulk printing', 'Document scanning'] },
      { title: 'B. Document Services', items: ['PDF editing', 'PDF merging and splitting', 'Image-to-PDF conversion', 'Word-to-PDF conversion', 'Document formatting', 'Digital document preparation'] },
      { title: 'C. Binding & Lamination', items: ['Spiral binding', 'Thermal binding', 'Project binding', 'Document lamination', 'ID card lamination'] },
      { title: 'D. Stationery', items: ['Academic stationery', 'Office stationery', 'Notebooks', 'Files and folders', 'Project materials'] },
      { title: 'E. Government & Online Application Assistance', items: ['Passport application assistance', 'Government examination application assistance', 'UPSC, SSC and Railway application assistance', 'Banking and state government examination applications', 'Job application assistance', 'Hall ticket download assistance', 'Application document preparation'] },
      { title: 'F. Education & Scholarship Assistance', items: ['College admission application assistance', 'Scholarship application assistance', 'NSP scholarship renewal assistance', 'Education-related documentation', 'Online registration assistance'] },
      { title: 'G. EPFO & Employment Services', items: ['UAN assistance', 'EPFO KYC guidance', 'PF passbook assistance', 'PF withdrawal and transfer application support'] },
      { title: 'H. Individual & Professional Services', items: ['Resume creation', 'Resume formatting', 'Job application preparation', 'Professional document formatting', 'Online form filling assistance'] },
      { title: 'I. Business Support', items: ['Business document preparation', 'Business profile creation', 'Digital presence assistance', 'Website enquiry assistance', 'Online business registration guidance'] },
    ],
  },
  {
    id: 'professional', path: '/professional-services', name: 'Professional Services', short: 'Professional',
    tagline: 'Professional Documentation & Business Support',
    description: 'Focused professional services for individuals and businesses — documents, profiles, presentations and administrative support, delivered to a polished standard.',
    icon: Briefcase, accent: '#2563EB',
    highlights: ['CV & Resumes', 'Business Profiles', 'Presentations', 'Reports'],
    categories: [
      { title: 'Services', items: ['Resume and CV creation', 'Professional documentation', 'Business profile preparation', 'Company presentation design', 'Project reports and documentation', 'Digital document management', 'Administrative support', 'Business consultation coordination', 'Online application support'] },
    ],
  },
  {
    id: 'medical-tourism', path: '/medical-tourism', name: 'Medical Tourism Agency', short: 'Medical Tourism',
    tagline: 'India Healthcare for International Patients',
    description: 'We help international patients come to India for surgery and treatment — from online doctor consultations and treatment-quote comparisons to medical visas, hospital admission, stay, airport transfers and post-surgery care.',
    icon: HeartPulse, accent: '#0EA5E9',
    highlights: ['Cost Comparison', 'Top Hospitals', 'Medical Visa', 'Doctor Consults', 'Stay & Transfers', 'Post-Surgery Care'],
    categories: [
      { title: 'A. Treatment & Surgery Options', items: ['Cardiac surgery & bypass', 'Knee & hip replacement', 'Cosmetic & plastic surgery', 'Cancer treatment & oncology', 'Organ transplant coordination', 'IVF & fertility treatment', 'Dental treatments', 'Orthopedic & spine surgery', 'Neurology & brain surgery', 'Executive health checkups'] },
      { title: 'B. Patient Coordination', items: ['Online doctor consultations', 'Treatment quote comparison', 'Hospital appointment booking', 'Medical visa invitation letters', 'Treatment cost estimation', 'Second-opinion coordination'] },
      { title: 'C. Travel & Stay', items: ['Flight booking assistance', 'Airport pickup and drop', 'Accommodation near hospital', 'Local transport & transfers', 'Attendant stay arrangements', 'Travel insurance guidance'] },
      { title: 'D. Post-Surgery Care', items: ['Follow-up doctor consultations', 'Recovery & rehabilitation planning', 'Medicines & reports coordination', 'Virtual aftercare from home country', 'Discharge planning', '24/7 patient support'] },
    ],
  },
];

export const industries = [
  { name: 'Education', desc: 'Admissions support, student services, LMS, portals and training for schools, colleges and institutes.', points: ['Admission & student ops', 'LMS & portals', 'Training programs'] },
  { name: 'Healthcare', desc: 'Appointment coordination, patient enquiry handling, documentation and digital presence for clinics.', points: ['Appointment support', 'Patient coordination', 'Web & marketing'] },
  { name: 'Retail', desc: 'Billing operations support, customer management, catalogue digitisation and local marketing.', points: ['Customer support', 'Digital catalogue', 'CRM'] },
  { name: 'E-commerce', desc: 'Product listing, order coordination, customer support and returns handling.', points: ['Listing & orders', 'Customer care', 'Reporting'] },
  { name: 'Manufacturing', desc: 'Documentation, MIS reporting, HR coordination and back-office operations.', points: ['MIS & data', 'HR support', 'Digitisation'] },
  { name: 'Real Estate', desc: 'Lead management, enquiry handling, site-visit scheduling and digital marketing.', points: ['Lead generation', 'Follow-ups', 'Campaigns'] },
  { name: 'Hospitality', desc: 'Guest enquiry handling, booking coordination and online reputation support.', points: ['Guest support', 'Bookings', 'Reviews mgmt'] },
  { name: 'Startups', desc: 'MVP websites and apps, branding, marketing and flexible back-office support teams.', points: ['Product build', 'Branding', 'BPS support'] },
  { name: 'Professional Services', desc: 'Documentation, client coordination, proposals and administrative assistance.', points: ['Documents', 'Client ops', 'Reports'] },
  { name: 'Corporate Businesses', desc: 'Structured BPO/BPS engagements, automation and digital transformation programs.', points: ['Dedicated teams', 'Automation', 'SLA reporting'] },
];

export type PortfolioCategory = 'Websites' | 'Mobile Applications' | 'Software Solutions' | 'Branding & Design' | 'Digital Marketing' | 'Automation' | 'Educational Projects';
export const portfolioCategories: PortfolioCategory[] = ['Websites', 'Mobile Applications', 'Software Solutions', 'Branding & Design', 'Digital Marketing', 'Automation', 'Educational Projects'];
export interface DemoProject { title: string; category: PortfolioCategory; demo: string; desc: string; tech: string[]; gradient: string; }
export const demoProjects: DemoProject[] = [
  { title: 'Corporate Website — Demo Concept', category: 'Websites', demo: 'Demo', desc: 'A premium multi-page corporate website concept with services, enquiries and quote flow.', tech: ['React', 'Tailwind CSS'], gradient: 'from-[#102A43] to-[#2563EB]' },
  { title: 'E-commerce Storefront — Demo Concept', category: 'Websites', demo: 'Demo', desc: 'Product catalogue, cart-ready layout and enquiry-first checkout concept for retailers.', tech: ['React', 'E-commerce UX'], gradient: 'from-[#0891B2] to-[#2563EB]' },
  { title: 'Field Service App — Demo Concept', category: 'Mobile Applications', demo: 'Demo', desc: 'Mobile app concept for scheduling, checklists and status updates on the move.', tech: ['React Native concept', 'API-first'], gradient: 'from-[#102A43] to-[#06B6D4]' },
  { title: 'School Management System — Demo Concept', category: 'Software Solutions', demo: 'Demo', desc: 'Admissions, attendance, fees and student records in one admin dashboard concept.', tech: ['Web app', 'Dashboard UX'], gradient: 'from-[#1B3A5C] to-[#2563EB]' },
  { title: 'Brand Identity Kit — Demo Concept', category: 'Branding & Design', demo: 'Demo', desc: 'Logo directions, colour system and social media templates for a local business.', tech: ['Branding', 'Print-ready'], gradient: 'from-[#2563EB] to-[#06B6D4]' },
  { title: 'Local Growth Campaign — Demo Concept', category: 'Digital Marketing', demo: 'Demo', desc: 'Google Business Profile + Meta Ads campaign structure for lead generation.', tech: ['SEO', 'Meta Ads', 'GBP'], gradient: 'from-[#102A43] to-[#0891B2]' },
  { title: 'WhatsApp Enquiry Automation — Demo Concept', category: 'Automation', demo: 'Demo', desc: 'Auto-replies, lead capture and CRM sync for customer enquiries.', tech: ['WhatsApp API concept', 'CRM'], gradient: 'from-[#0891B2] to-[#102A43]' },
  { title: 'Training & LMS Portal — Demo Concept', category: 'Educational Projects', demo: 'Demo', desc: 'Course catalogue, enrolment enquiry and student resource portal concept.', tech: ['LMS UX', 'React'], gradient: 'from-[#2563EB] to-[#102A43]' },
  { title: 'CRM & Ticketing — Demo Concept', category: 'Software Solutions', demo: 'Demo', desc: 'Customer records, ticket queues and follow-up reminders in one workspace.', tech: ['CRM', 'Support ops'], gradient: 'from-[#06B6D4] to-[#2563EB]' },
];

export const faqs = [
  { q: 'How do I request a service?', a: 'Choose a service, submit the enquiry form (or use Get a Quote / WhatsApp), and our team will confirm requirements, timeline and pricing before work begins. No payment is taken on this website.' },
  { q: 'Do you guarantee government application outcomes?', a: 'No. VidyaHelp Digital Service Centre provides application and documentation assistance only. Approvals are decisions of the respective authority, and regulated services must be handled through appropriately qualified or authorised professionals.' },
  { q: 'What file formats can I upload for document services?', a: 'PDF, JPG, PNG, DOC/DOCX up to 10 MB per file. Files are validated in your browser and are not publicly exposed. Consent is required before processing — see our Privacy Policy for retention.' },
  { q: 'Can BPO services be engaged monthly or per project?', a: 'Yes — monthly contracts, project-based engagements and dedicated support teams are all available. Tell us your volumes and we will propose a structure.' },
  { q: 'Do your training programs award degrees or accredited certificates?', a: 'We do not claim to award accredited degrees or certificates unless authorised for a specific program. Please ask our team which programs include certification.' },
  { q: 'How quickly will you respond to an enquiry?', a: 'We aim to respond within one working day. For urgent service-centre requests, WhatsApp or walk in during business hours.' },
];
