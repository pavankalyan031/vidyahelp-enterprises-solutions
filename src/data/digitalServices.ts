import {
  BadgeCheck, BookOpen, Briefcase, FileText, MapPin, Printer, Scan, ShieldCheck, Store,
  type LucideIcon,
} from 'lucide-react';

export type ServiceId =
  | 'printing'
  | 'scanning'
  | 'lamination'
  | 'stationery'
  | 'spiral-binding'
  | 'thermal-binding'
  | 'passport'
  | 'job-applications'
  | 'epfo';

export interface OrderService {
  id: ServiceId;
  title: string;
  description: string;
  rateLabel: string;
  quantityLabel?: string;
  icon: LucideIcon;
  tag: string;
}

export const orderServices: OrderService[] = [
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
