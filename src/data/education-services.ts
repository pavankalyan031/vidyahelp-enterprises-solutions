export interface StudyAbroadDestination {
  id: string;
  name: string;
  slug: string;
  flag: string;
  description: string;
  topUniversities: string[];
  popularCourses: string[];
  avgTuition: string;
  livingCost: string;
  visaSuccessRate: string;
  postStudyWork: string;
  scholarships: string[];
  whyChoose: string[];
  image: string;
  stats: {
    universities: number;
    indianStudents: string;
    avgSalary: string;
    visaRate: number;
  };
}

export const studyAbroadDestinations: StudyAbroadDestination[] = [
  {
    id: 'usa',
    name: 'United States',
    slug: 'usa',
    flag: '🇺🇸',
    description: 'The world\'s most popular destination for international students, offering unparalleled academic flexibility, cutting-edge research opportunities, and diverse cultural experiences across 4,000+ institutions.',
    topUniversities: ['MIT', 'Stanford', 'Harvard', 'Caltech', 'University of Chicago', 'Princeton', 'Yale', 'Columbia', 'University of Pennsylvania', 'Johns Hopkins'],
    popularCourses: ['Computer Science & AI', 'Business Administration (MBA)', 'Data Science & Analytics', 'Electrical Engineering', 'Biotechnology', 'Finance & FinTech', 'Mechanical Engineering', 'Public Health'],
    avgTuition: '$25,000 - $55,000/year',
    livingCost: '$12,000 - $20,000/year',
    visaSuccessRate: '85-90% (F-1 Visa)',
    postStudyWork: 'OPT: 12 months (36 months for STEM)',
    scholarships: ['Fulbright-Nehru Fellowship', 'Inlaks Shivdasani Scholarship', 'AAUW International Fellowships', 'University-specific merit awards', 'STEM-specific grants'],
    whyChoose: [
      'World\'s top-ranked universities (8 of top 10 globally)',
      'STEM OPT extension up to 3 years work authorization',
      'Flexible curriculum with major/minor combinations',
      'Massive research funding ($75B+ annually)',
      'Diverse campus culture with 1M+ international students',
      'Highest ROI on education investment globally',
      'Pathway to H-1B visa and Green Card',
      'Silicon Valley, Wall Street, Biotech hubs access'
    ],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=800&fit=crop',
    stats: {
      universities: 4000,
      indianStudents: '268,000+',
      avgSalary: '$75,000 - $120,000',
      visaRate: 88
    }
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    slug: 'uk',
    flag: '🇬🇧',
    description: 'Home to centuries-old academic excellence with 1-year master\'s programs, the Graduate Route visa, and proximity to Europe\'s financial and tech hubs.',
    topUniversities: ['Oxford', 'Cambridge', 'Imperial College London', 'UCL', 'LSE', 'Edinburgh', 'King\'s College London', 'Manchester', 'Bristol', 'Warwick'],
    popularCourses: ['Business & Management', 'Computer Science', 'Finance & Economics', 'Law (LLM)', 'Data Science', 'Engineering', 'Medicine & Healthcare', 'Creative Arts & Design'],
    avgTuition: '£20,000 - £35,000/year',
    livingCost: '£12,000 - £18,000/year',
    visaSuccessRate: '95%+ (Student Route)',
    postStudyWork: 'Graduate Route: 2 years (3 years for PhD)',
    scholarships: ['Chevening Scholarship', 'Commonwealth Scholarship', 'GREAT Scholarships', 'Rhodes Scholarship', 'University-specific awards', 'Charles Wallace India Trust'],
    whyChoose: [
      '1-year Master\'s degrees save time & money',
      'Graduate Route: 2-year post-study work visa',
      '4 of world\'s top 10 universities',
      'London: Global finance & tech capital',
      'Rich academic heritage (Oxford, Cambridge 800+ years)',
      'Scholarships covering full tuition + stipend',
      'NHS healthcare access for students',
      'Gateway to Europe (Schengen access)'
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop',
    stats: {
      universities: 160,
      indianStudents: '120,000+',
      avgSalary: '£35,000 - £65,000',
      visaRate: 96
    }
  },
  {
    id: 'canada',
    name: 'Canada',
    slug: 'canada',
    flag: '🇨🇦',
    description: 'Welcoming immigration policies, affordable education, high quality of life, and direct pathways to permanent residency make Canada a top choice for Indian students.',
    topUniversities: ['University of Toronto', 'UBC', 'McGill', 'University of Alberta', 'McMaster', 'University of Waterloo', 'Western University', 'University of Ottawa', 'Calgary', 'Queen\'s'],
    popularCourses: ['Computer Science & IT', 'Business Analytics', 'Engineering (All streams)', 'Health Sciences', 'Finance & Accounting', 'Project Management', 'Artificial Intelligence', 'Environmental Science'],
    avgTuition: 'CAD 20,000 - 35,000/year',
    livingCost: 'CAD 12,000 - 18,000/year',
    visaSuccessRate: '85-90% (Study Permit)',
    postStudyWork: 'PGWP: Up to 3 years (any field)',
    scholarships: ['Vanier CGS', 'Ontario Trillium Scholarship', 'University of Toronto Scholars', 'UBC International Leader', 'Shastri Indo-Canadian Institute', 'Mitacs Globalink'],
    whyChoose: [
      'Post-Graduation Work Permit up to 3 years',
      'Direct PR pathway (Express Entry + PNP)',
      'Affordable tuition vs US/UK',
      'Multicultural, safe, high quality of life',
      'Co-op programs with paid work terms',
      'Tech hubs: Toronto, Vancouver, Montreal',
      'Spouse open work permit + free kids education',
      '300,000+ PR invitations annually'
    ],
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&h=800&fit=crop',
    stats: {
      universities: 100,
      indianStudents: '320,000+',
      avgSalary: 'CAD 55,000 - 95,000',
      visaRate: 87
    }
  },
  {
    id: 'australia',
    name: 'Australia',
    slug: 'australia',
    flag: '🇦🇺',
    description: 'Group of Eight universities, generous post-study work rights, stunning lifestyle, and strong Indian diaspora make Australia a preferred destination.',
    topUniversities: ['ANU', 'Melbourne', 'Sydney', 'UNSW', 'UQ', 'Monash', 'UWA', 'Adelaide', 'UTS', 'Macquarie'],
    popularCourses: ['Nursing & Healthcare', 'Engineering', 'IT & Computer Science', 'Business & Accounting', 'Education', 'Social Work', 'Hospitality & Tourism', 'Environmental Science'],
    avgTuition: 'AUD 25,000 - 45,000/year',
    livingCost: 'AUD 22,000 - 28,000/year',
    visaSuccessRate: '90%+ (Subclass 500)',
    postStudyWork: '485 Visa: 2-4 years (4-6 years regional)',
    scholarships: ['Australia Awards', 'Destination Australia', 'University-specific (Vice-Chancellor)', 'Research Training Program', 'Endeavour Leadership', 'Sydney Scholars India'],
    whyChoose: [
      'Group of Eight (Go8) world-class research unis',
      'Post-study work visa 2-6 years',
      'Regional study = extra 1-2 years work rights',
      'High minimum wage (AUD 23+/hr part-time)',
      'Beautiful climate, beaches, outdoor lifestyle',
      'Strong Indian community (700,000+)',
      'PR pathways via skilled migration',
      'TSS visa employer sponsorship common'
    ],
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200&h=800&fit=crop',
    stats: {
      universities: 43,
      indianStudents: '100,000+',
      avgSalary: 'AUD 65,000 - 100,000',
      visaRate: 92
    }
  },
  {
    id: 'germany',
    name: 'Germany',
    slug: 'germany',
    flag: '🇩🇪',
    description: 'Tuition-free education at public universities, world-class engineering, strong economy, and 18-month job seeker visa make Germany the smart choice for STEM students.',
    topUniversities: ['TU Munich', 'LMU Munich', 'Heidelberg', 'TU Berlin', 'RWTH Aachen', 'University of Freiburg', 'Humboldt Berlin', 'KIT', 'University of Hamburg', 'University of Stuttgart'],
    popularCourses: ['Mechanical Engineering', 'Computer Science', 'Electrical Engineering', 'Automotive Engineering', 'Chemical Engineering', 'Data Science', 'Business Informatics', 'Renewable Energy'],
    avgTuition: '€0 - €3,000/year (public unis)',
    livingCost: '€11,000 - €14,000/year',
    visaSuccessRate: '95%+ (Student Visa)',
    postStudyWork: '18-month Job Seeker Visa + EU Blue Card',
    scholarships: ['DAAD Scholarships', 'Deutschlandstipendium', 'Heinrich Böll Foundation', 'Konrad-Adenauer-Stiftung', 'Friedrich Ebert Stiftung', 'Erasmus+'],
    whyChoose: [
      'Tuition-free at 300+ public universities',
      'World leader in Engineering & Manufacturing',
      '18-month job seeker visa after graduation',
      'EU Blue Card: Fast-track PR in 21 months',
      'Strong economy (largest in Europe)',
      'Industry partnerships: BMW, Siemens, Bosch, SAP',
      'English-taught programs (1,500+ master\'s)',
      'Central Europe location for travel'
    ],
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&h=800&fit=crop',
    stats: {
      universities: 400,
      indianStudents: '42,000+',
      avgSalary: '€50,000 - €80,000',
      visaRate: 96
    }
  },
  {
    id: 'ireland',
    name: 'Ireland',
    slug: 'ireland',
    flag: '🇮🇪',
    description: 'Europe\'s Silicon Valley with 1,000+ MNCs, 2-year stay-back visa, English-speaking, and fast-growing economy - the emerging star for tech and pharma careers.',
    topUniversities: ['Trinity College Dublin', 'UCD', 'UCC', 'NUI Galway', 'DCU', 'University of Limerick', 'Maynooth', 'TU Dublin', 'RCSI', 'Shannon College'],
    popularCourses: ['Data Science & Analytics', 'Computer Science', 'Pharmaceutical Sciences', 'Business Analytics', 'FinTech', 'Cybersecurity', 'Biotechnology', 'Cloud Computing'],
    avgTuition: '€12,000 - €25,000/year',
    livingCost: '€12,000 - €16,000/year',
    visaSuccessRate: '90%+ (Stamp 2)',
    postStudyWork: 'Third Level Graduate Scheme: 2 years',
    scholarships: ['Government of Ireland Scholarship', 'Claddagh Scholarship', 'University-specific merit awards', 'Enterprise Ireland', 'Science Foundation Ireland', 'Fulbright Ireland'],
    whyChoose: [
      'European HQ of Google, Meta, Apple, Microsoft, Pfizer',
      '2-year stay-back visa (Level 9/10 awards)',
      'Only English-speaking EU country post-Brexit',
      'Fastest growing economy in Eurozone',
      'Critical skills occupation list = fast PR',
      'Pharma & MedTech global hub',
      'Small class sizes, personalized attention',
      'Gateway to EU job market'
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop',
    stats: {
      universities: 22,
      indianStudents: '7,000+',
      avgSalary: '€40,000 - €70,000',
      visaRate: 93
    }
  }
];

export interface EducationLoanProvider {
  id: string;
  name: string;
  slug: string;
  logo: string;
  type: 'Public Bank' | 'Private Bank' | 'NBFC' | 'International';
  description: string;
  interestRate: string;
  maxAmount: string;
  processingFee: string;
  moratoriumPeriod: string;
  repaymentTenure: string;
  collateralRequired: boolean;
  coApplicantRequired: boolean;
  features: string[];
  eligibility: string[];
  documents: string[];
  pros: string[];
  cons: string[];
  applyLink: string;
  stats: {
    disbursed: string;
    customers: string;
    rating: number;
  };
}

export const educationLoanProviders: EducationLoanProvider[] = [
  {
    id: 'sbi',
    name: 'State Bank of India',
    slug: 'sbi',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    type: 'Public Bank',
    description: 'India\'s largest public sector bank offering the most trusted education loan scheme with competitive rates and wide branch network.',
    interestRate: '8.50% - 10.50% p.a. (floating)',
    maxAmount: 'Up to ₹1.5 Cr (abroad), ₹50 L (India)',
    processingFee: 'Nil (up to ₹4L), 0.5% above ₹4L',
    moratoriumPeriod: 'Course duration + 6-12 months',
    repaymentTenure: 'Up to 15 years',
    collateralRequired: false,
    coApplicantRequired: true,
    features: [
      'SBI Scholar Loan for premier institutes',
      'No collateral up to ₹7.5L',
      'Interest subsidy for economically weaker sections (CSIS)',
      'Female student concession 0.50%',
      'Online application & tracking',
      'Pre-visa disbursement for abroad studies'
    ],
    eligibility: [
      'Indian national',
      'Secured admission in recognized institute',
      'Age 18-35 years',
      'Co-applicant with stable income',
      'CIBIL score 650+ preferred'
    ],
    documents: [
      'Admission letter & fee structure',
      'KYC (Aadhaar, PAN, Passport)',
      'Academic certificates (10th, 12th, Graduation)',
      'Entrance exam scores (GRE, GMAT, IELTS, etc.)',
      'Co-applicant income proof (ITR, salary slips)',
      'Collateral documents (if applicable)',
      'Passport & visa copy (for abroad)'
    ],
    pros: [
      'Lowest interest rates in market',
      'Government backing & trust',
      'Wide branch network across India',
      'CSIS interest subsidy available',
      'No prepayment charges',
      'Flexible repayment options'
    ],
    cons: [
      'Slower processing (15-30 days)',
      'Strict documentation',
      'Collateral required for >₹7.5L',
      'Branch visit often required',
      'Limited digital experience'
    ],
    applyLink: 'https://www.sbi.co.in/web/personal-banking/loans/education-loans',
    stats: {
      disbursed: '₹25,000+ Cr',
      customers: '5 Lakh+',
      rating: 4.2
    }
  },
  {
    id: 'hdfc',
    name: 'HDFC Credila',
    slug: 'hdfc-credila',
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    type: 'Private Bank',
    description: 'India\'s first dedicated education loan NBFC from HDFC group, specializing in abroad education with customized solutions.',
    interestRate: '9.50% - 12.50% p.a. (floating)',
    maxAmount: 'Up to ₹2 Cr (no upper limit for merit)',
    processingFee: '1% + GST (max ₹10,000)',
    moratoriumPeriod: 'Course duration + 6 months',
    repaymentTenure: 'Up to 15 years',
    collateralRequired: false,
    coApplicantRequired: true,
    features: [
      'Doorstep service & dedicated relationship manager',
      'No margin money requirement',
      'Pre-admission sanction letter for visa',
      'Covers 100% expenses (tuition + living + travel)',
      'Top-up loan for subsequent years',
      'Online portal for document upload & tracking'
    ],
    eligibility: [
      'Indian national, age 18-35',
      'Confirmed admission (or conditional)',
      'Co-applicant (parent/guardian/spouse)',
      'Good academic record',
      'Co-applicant CIBIL 700+'
    ],
    documents: [
      'Application form with photographs',
      'Admission letter / conditional offer',
      'Fee schedule from university',
      'KYC of applicant & co-applicant',
      'Academic transcripts & certificates',
      'Entrance exam scores',
      'Co-applicant income documents',
      'Collateral papers (if any)'
    ],
    pros: [
      'Specialized in abroad education loans',
      'Fast processing (7-10 days)',
      'High loan amounts without collateral',
      'Dedicated support team',
      'Pre-visa disbursement facility',
      'Flexible co-applicant options'
    ],
    cons: [
      'Higher interest rates than public banks',
      'Processing fee applicable',
      'Strict co-applicant income criteria',
      'Limited to select countries/universities'
    ],
    applyLink: 'https://www.hdfccredila.com',
    stats: {
      disbursed: '₹12,000+ Cr',
      customers: '75,000+',
      rating: 4.4
    }
  },
  {
    id: 'icici',
    name: 'ICICI Bank',
    slug: 'icici-bank',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    type: 'Private Bank',
    description: 'Leading private sector bank with digital-first education loan process, instant sanctions, and comprehensive coverage for domestic and international studies.',
    interestRate: '9.10% - 11.50% p.a.',
    maxAmount: 'Up to ₹1 Cr (India), ₹2 Cr (Abroad)',
    processingFee: 'Up to 1% + GST',
    moratoriumPeriod: 'Course period + 6 months',
    repaymentTenure: 'Up to 15 years',
    collateralRequired: false,
    coApplicantRequired: true,
    features: [
      'Instant digital sanction via iMobile app',
      'No collateral up to ₹20L (select courses)',
      'Covers tuition, living, travel, insurance, laptop',
      'Interest rate concession for women borrowers',
      'Top-up facility for subsequent years',
      'Forex card & remittance services included'
    ],
    eligibility: [
      'Indian citizen, 18-35 years',
      'Admission in approved institute/course',
      'Co-applicant with regular income',
      'Good academic track record',
      'Co-applicant age < 60 years'
    ],
    documents: [
      'Filled application form',
      'Admission confirmation letter',
      'Detailed fee breakdown',
      'KYC documents (both)',
      'Academic certificates',
      'Entrance exam scores',
      'Income proof of co-applicant',
      'Bank statements (6 months)',
      'Collateral docs (if applicable)'
    ],
    pros: [
      'Fully digital application process',
      'Quick sanction (48-72 hours)',
      'Competitive interest rates',
      'Good customer service',
      'Bundled forex & insurance services',
      'Wide network for disbursement'
    ],
    cons: [
      'Processing fee non-refundable',
      'Collateral for higher amounts',
      'Co-applicant mandatory',
      'Prepayment charges may apply'
    ],
    applyLink: 'https://www.icicibank.com/personal-banking/loans/education-loan',
    stats: {
      disbursed: '₹8,000+ Cr',
      customers: '1 Lakh+',
      rating: 4.3
    }
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    slug: 'axis-bank',
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    type: 'Private Bank',
    description: 'Progressive private bank with student-friendly education loans, quick processing, and special schemes for premier institutions.',
    interestRate: '9.70% - 12.00% p.a.',
    maxAmount: 'Up to ₹75 L (India), ₹1.5 Cr (Abroad)',
    processingFee: '0.5% - 1% + GST',
    moratoriumPeriod: 'Course duration + 6-12 months',
    repaymentTenure: 'Up to 15 years',
    collateralRequired: false,
    coApplicantRequired: true,
    features: [
      'Axis Bank Education Loan for premier institutes',
      'No collateral up to ₹20L',
      'Special rates for IIT/IIM/AIIMS admits',
      'Quick online approval',
      'Covers all expenses including travel',
      'Insurance cover for loan amount'
    ],
    eligibility: [
      'Indian national, 18-35 years',
      'Secured admission in recognized course',
      'Co-applicant (parent/guardian)',
      'Minimum 60% in qualifying exam',
      'Co-applicant CIBIL 700+'
    ],
    documents: [
      'Loan application form',
      'Admission letter & fee structure',
      'KYC of student & co-applicant',
      'Academic mark sheets & certificates',
      'Entrance exam scorecards',
      'Income proof of co-applicant',
      'Bank statements',
      'Collateral documents (if any)'
    ],
    pros: [
      'Competitive rates for premier institutes',
      'Fast digital processing',
      'No collateral up to ₹20L',
      'Insurance coverage included',
      'Good branch network'
    ],
    cons: [
      'Higher rates for non-premier institutes',
      'Co-applicant mandatory',
      'Processing fee applicable',
      'Limited abroad university list'
    ],
    applyLink: 'https://www.axisbank.com/retail/loans/education-loan',
    stats: {
      disbursed: '₹5,000+ Cr',
      customers: '50,000+',
      rating: 4.1
    }
  },
  {
    id: 'auxilo',
    name: 'Auxilo Finserve',
    slug: 'auxilo',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    type: 'NBFC',
    description: 'Specialized education finance NBFC backed by global investors, focusing on innovative credit assessment beyond traditional collateral.',
    interestRate: '10.50% - 14.00% p.a.',
    maxAmount: 'Up to ₹1.5 Cr (flexible based on profile)',
    processingFee: '1.5% - 2% + GST',
    moratoriumPeriod: 'Course duration + 6 months',
    repaymentTenure: 'Up to 15 years',
    collateralRequired: false,
    coApplicantRequired: false,
    features: [
      'No co-applicant required (merit-based)',
      'No collateral for most courses',
      'Income-based assessment for working professionals',
      'Covers alternative courses (coding bootcamps, certifications)',
      'Digital-first, paperless process',
      'Flexible repayment (step-up EMI options)'
    ],
    eligibility: [
      'Indian citizen, age 18-40',
      'Admission in recognized program',
      'Good academic/professional profile',
      'Creditworthy profile (self or co-applicant)',
      'Course with employment potential'
    ],
    documents: [
      'Digital application form',
      'Admission offer letter',
      'Fee structure',
      'KYC documents',
      'Academic certificates',
      'Income proof (if working)',
      'Bank statements',
      'Course brochure/curriculum'
    ],
    pros: [
      'No co-applicant needed',
      'No collateral for most loans',
      'Covers non-traditional courses',
      'Fully digital, 48-hour approval',
      'Flexible eligibility criteria',
      'Step-up EMI for fresh graduates'
    ],
    cons: [
      'Higher interest rates',
      'Processing fee 1.5-2%',
      'Newer player, limited track record',
      'Not available for all universities'
    ],
    applyLink: 'https://auxilo.com',
    stats: {
      disbursed: '₹1,500+ Cr',
      customers: '15,000+',
      rating: 4.0
    }
  },
  {
    id: 'm-power',
    name: 'MPOWER Financing',
    slug: 'mpower',
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    type: 'International',
    description: 'US-based international student lender offering loans without cosigner or collateral for Indian students studying in USA/Canada - based on future earning potential.',
    interestRate: '11.99% - 13.99% p.a. (fixed)',
    maxAmount: 'Up to $100,000 (₹83L+)',
    processingFee: '2% - 5% (deducted from disbursement)',
    moratoriumPeriod: 'During study + 6 months grace',
    repaymentTenure: '10 years',
    collateralRequired: false,
    coApplicantRequired: false,
    features: [
      'No cosigner, no collateral ever',
      'Based on future earning potential',
      'Fixed interest rate (no fluctuation)',
      'US credit history building',
      'Scholarships & career support included',
      'Disbursement directly to university',
      'Supports 350+ US/Canadian universities'
    ],
    eligibility: [
      'Indian citizen admitted to supported US/Canada university',
      'Enrolled in eligible degree program',
      'Age 18+',
      'No credit history required',
      'No co-signer needed'
    ],
    documents: [
      'Passport & visa (or I-20)',
      'University admission letter',
      'Fee invoice from university',
      'Academic transcripts',
      'Standardized test scores',
      'Resume/CV',
      'Statement of purpose',
      'Digital application (15 mins)'
    ],
    pros: [
      'Truly no cosigner, no collateral',
      'Fixed rate protects from rupee depreciation',
      'Builds US credit score',
      'Career services & job placement help',
      'Scholarships worth $50,000+ annually',
      'Simple digital application'
    ],
    cons: [
      'Higher fixed interest rate',
      'Only for US/Canada universities',
      'Processing fee 2-5%',
      'Limited to 350 partner schools',
      'Origination fee deducted upfront'
    ],
    applyLink: 'https://www.mpowerfinancing.com',
    stats: {
      disbursed: '$500M+',
      customers: '10,000+',
      rating: 4.5
    }
  }
];

export interface HostelListing {
  id: string;
  name: string;
  slug: string;
  type: 'University' | 'Private' | 'Co-living' | 'PG';
  gender: 'Boys' | 'Girls' | 'Co-ed';
  city: string;
  state: string;
  area: string;
  address: string;
  images: string[];
  rentRange: { min: number; max: number }; // per month
  securityDeposit: number;
  amenities: string[];
  roomTypes: { type: string; rent: number; occupancy: string; features: string[] }[];
  nearbyColleges: string[];
  distanceFromColleges: string;
  managedBy: string;
  contactPhone: string;
  contactEmail: string;
  verified: boolean;
  rating: number;
  reviewsCount: number;
  highlights: string[];
  rules: string[];
  availability: 'Available' | 'Limited' | 'Waitlist';
  features: {
    wifi: boolean;
    ac: boolean;
    meals: boolean;
    laundry: boolean;
    gym: boolean;
    studyRoom: boolean;
    security: boolean;
    parking: boolean;
  };
}

export const hostelListings: HostelListing[] = [
  {
    id: 'cu-hostel-mohali',
    name: 'Chandigarh University Official Hostels',
    slug: 'chandigarh-university-hostels',
    type: 'University',
    gender: 'Co-ed',
    city: 'Mohali',
    state: 'Punjab',
    area: 'CU Campus, Gharuan',
    address: 'Chandigarh University, NH-05, Gharuan, Mohali, Punjab 140413',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop'
    ],
    rentRange: { min: 55000, max: 120000 },
    securityDeposit: 10000,
    amenities: ['WiFi', 'AC Rooms', 'Mess (Veg/Non-Veg)', 'Laundry', 'Gym', 'Study Halls', '24/7 Security', 'Medical Room', 'Indoor Sports', 'ATM', 'Salon', 'Convenience Store'],
    roomTypes: [
      { type: '4-Seater Non-AC', rent: 55000, occupancy: '4 sharing', features: ['Attached washroom', 'Study table', 'Wardrobe', 'Ceiling fan', 'Common TV lounge'] },
      { type: '3-Seater Non-AC', rent: 70000, occupancy: '3 sharing', features: ['Attached washroom', 'Study table', 'Wardrobe', 'Better ventilation', 'Common TV lounge'] },
      { type: '2-Seater AC', rent: 100000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Premium furnishing'] },
      { type: '1-Seater AC (Premium)', rent: 120000, occupancy: 'Single', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Mini fridge', 'Premium furnishing', 'Balcony'] }
    ],
    nearbyColleges: ['Chandigarh University', 'Chitkara University (15km)', 'Punjab University (20km)'],
    distanceFromColleges: 'Inside campus (0 km)',
    managedBy: 'Chandigarh University Hostel Administration',
    contactPhone: '+91-160-3010000',
    contactEmail: 'hostel@cumail.in',
    verified: true,
    rating: 4.3,
    reviewsCount: 1250,
    highlights: ['On-campus convenience', 'Multiple mess options', 'Sports complex access', 'Library 24/7', 'Industry visits organized'],
    rules: ['Curfew 10:30 PM (girls), 11:00 PM (boys)', 'No overnight guests without permission', 'Mess timings strictly followed', 'Ragging strictly prohibited', 'ID card mandatory at entry'],
    availability: 'Limited',
    features: { wifi: true, ac: true, meals: true, laundry: true, gym: true, studyRoom: true, security: true, parking: true }
  },
  {
    id: 'lpu-hostel-phagwara',
    name: 'LPU Official Hostels',
    slug: 'lpu-hostels',
    type: 'University',
    gender: 'Co-ed',
    city: 'Phagwara',
    state: 'Punjab',
    area: 'LPU Campus, Jalandhar-Delhi GT Road',
    address: 'Lovely Professional University, Phagwara, Punjab 144411',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop'
    ],
    rentRange: { min: 60000, max: 150000 },
    securityDeposit: 15000,
    amenities: ['High-speed WiFi', 'AC/Non-AC', 'Multi-cuisine Mess', 'Laundry', 'Gym & Pool', 'Study Lounges', '24/7 Security + Biometric', 'Hospital', 'Sports Complex', 'Shopping Mall', 'Bank & ATM', 'Metro Connectivity'],
    roomTypes: [
      { type: '4-Seater Non-AC', rent: 60000, occupancy: '4 sharing', features: ['Common washroom', 'Study table', 'Locker', 'Fan', 'Common room with TV'] },
      { type: '3-Seater AC', rent: 95000, occupancy: '3 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Common lounge'] },
      { type: '2-Seater AC Deluxe', rent: 125000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Mini fridge', 'Balcony'] },
      { type: '1-Seater AC Suite', rent: 150000, occupancy: 'Single', features: ['AC', 'Attached washroom', 'Study area', 'Wardrobe', 'Mini fridge', 'Balcony', 'Sofa', 'Premium furnishing'] }
    ],
    nearbyColleges: ['LPU', 'DAV University (10km)', 'GNA University (15km)'],
    distanceFromColleges: 'Inside campus (0 km)',
    managedBy: 'LPU Hostel Office',
    contactPhone: '+91-1824-517000',
    contactEmail: 'hostel@lpu.co.in',
    verified: true,
    rating: 4.4,
    reviewsCount: 2100,
    highlights: ['Largest residential campus in India', '30,000+ capacity', 'Multi-cuisine food courts', 'Olympic-size pool', 'Metro station at gate'],
    rules: ['Biometric entry/exit', 'Curfew 11:00 PM', 'Mess card mandatory', 'Decent dress code in common areas', 'Zero tolerance for ragging'],
    availability: 'Available',
    features: { wifi: true, ac: true, meals: true, laundry: true, gym: true, studyRoom: true, security: true, parking: true }
  },
  {
    id: 'stanza-living-bangalore',
    name: 'Stanza Living - Whitefield',
    slug: 'stanza-living-whitefield',
    type: 'Co-living',
    gender: 'Co-ed',
    city: 'Bangalore',
    state: 'Karnataka',
    area: 'Whitefield, Near ITPL',
    address: 'Stanza Living, EPIP Zone, Whitefield, Bangalore 560066',
    images: [
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&h=600&fit=crop'
    ],
    rentRange: { min: 12000, max: 28000 },
    securityDeposit: 20000,
    amenities: ['High-speed WiFi (100 Mbps)', 'AC Rooms', 'Daily Housekeeping', 'Chef-prepared Meals', 'Laundry Service', 'Gym', 'Work/Study Pods', 'Community Events', '24/7 Security', 'App-based Management', 'Bike Parking', 'RO Water'],
    roomTypes: [
      { type: 'Premium Twin Sharing', rent: 14000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'High-speed WiFi', 'Daily cleaning'] },
      { type: 'Premium Triple Sharing', rent: 12000, occupancy: '3 sharing', features: ['AC', 'Common washroom', 'Study table', 'Wardrobe', 'High-speed WiFi'] },
      { type: 'Select Twin Sharing', rent: 18000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Premium furnishing', 'Study table', 'Wardrobe', 'Balcony'] },
      { type: 'Select Single Occupancy', rent: 28000, occupancy: 'Single', features: ['AC', 'Attached washroom', 'Premium furnishing', 'Study area', 'Wardrobe', 'Balcony', 'Mini fridge'] }
    ],
    nearbyColleges: ['Christ University (8km)', 'Jain University (10km)', 'PES University (12km)', 'RV College (15km)', 'IIM Bangalore (18km)'],
    distanceFromColleges: '8-18 km to major colleges',
    managedBy: 'Stanza Living Operations Team',
    contactPhone: '+91-80-4710-2222',
    contactEmail: 'whitefield@stanzaliving.com',
    verified: true,
    rating: 4.5,
    reviewsCount: 890,
    highlights: ['Tech-park location', 'App-based everything', 'Community events weekly', 'Corporate tie-ups', 'Flexible stay options'],
    rules: ['No smoking/alcohol', 'Guests allowed till 10 PM', 'Quiet hours 11 PM - 7 AM', 'App check-in for guests', 'Damage charges apply'],
    availability: 'Available',
    features: { wifi: true, ac: true, meals: true, laundry: true, gym: true, studyRoom: true, security: true, parking: true }
  },
  {
    id: 'your-space-mumbai',
    name: 'Your-Space - Andheri East',
    slug: 'your-space-andheri',
    type: 'Co-living',
    gender: 'Girls',
    city: 'Mumbai',
    state: 'Maharashtra',
    area: 'Andheri East, Near SEEPZ',
    address: 'Your-Space, MIDC, Andheri East, Mumbai 400093',
    images: [
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&h=600&fit=crop'
    ],
    rentRange: { min: 18000, max: 35000 },
    securityDeposit: 30000,
    amenities: ['High-speed WiFi', 'AC Rooms', 'Nutritious Meals (3+2)', 'Daily Housekeeping', 'Laundry', 'Gym/Yoga Studio', 'Study Zones', 'Recreation Room', '24/7 Lady Guards + CCTV', 'Biometric Entry', 'Metro Access', 'RO/UV Water'],
    roomTypes: [
      { type: 'Triple Sharing (Standard)', rent: 18000, occupancy: '3 sharing', features: ['AC', 'Common washroom', 'Study table', 'Wardrobe', 'Daily meals', 'Housekeeping'] },
      { type: 'Twin Sharing (Premium)', rent: 25000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Premium meals', 'Balcony'] },
      { type: 'Single Occupancy (Deluxe)', rent: 35000, occupancy: 'Single', features: ['AC', 'Attached washroom', 'Study area', 'Wardrobe', 'Mini fridge', 'Balcony', 'Premium furnishing'] }
    ],
    nearbyColleges: ['NMIMS (3km)', 'Mithibai College (5km)', 'KC College (8km)', 'IIT Bombay (15km)', 'TISS (12km)'],
    distanceFromColleges: '3-15 km to major colleges',
    managedBy: 'Your-Space Management',
    contactPhone: '+91-22-6789-1111',
    contactEmail: 'andheri@your-space.com',
    verified: true,
    rating: 4.6,
    reviewsCount: 650,
    highlights: ['Girls-only safety focus', 'Metro station walkable', 'Corporate area - internship access', 'Nutritionist-planned meals', 'Wellness programs'],
    rules: ['Strictly girls only', 'Curfew 10:00 PM', 'Female guests only till 9 PM', 'Biometric + OTP entry', 'Monthly parent updates'],
    availability: 'Limited',
    features: { wifi: true, ac: true, meals: true, laundry: true, gym: true, studyRoom: true, security: true, parking: false }
  },
  {
    id: 'zolo-pune',
    name: 'Zolo Stays - Viman Nagar',
    slug: 'zolo-viman-nagar',
    type: 'Co-living',
    gender: 'Co-ed',
    city: 'Pune',
    state: 'Maharashtra',
    area: 'Viman Nagar, Near Symbiosis',
    address: 'Zolo Stays, Viman Nagar, Pune 411014',
    images: [
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&h=600&fit=crop'
    ],
    rentRange: { min: 10000, max: 22000 },
    securityDeposit: 15000,
    amenities: ['WiFi (50 Mbps)', 'AC/Non-AC Options', 'Home-style Meals', 'Weekly Housekeeping', 'Laundry', 'Common Gym', 'Study Tables', 'Community Area', 'Security Guard + CCTV', 'App-based Requests', 'Two-wheeler Parking', 'Water Purifier'],
    roomTypes: [
      { type: '4-Sharing Non-AC', rent: 10000, occupancy: '4 sharing', features: ['Fan', 'Common washroom', 'Study table', 'Locker', 'Meals included'] },
      { type: '3-Sharing AC', rent: 13000, occupancy: '3 sharing', features: ['AC', 'Common washroom', 'Study table', 'Wardrobe', 'Meals included'] },
      { type: 'Twin Sharing AC', rent: 17000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Balcony'] },
      { type: 'Single AC', rent: 22000, occupancy: 'Single', features: ['AC', 'Attached washroom', 'Study area', 'Wardrobe', 'Balcony', 'Mini fridge'] }
    ],
    nearbyColleges: ['Symbiosis (1km)', 'MIT Pune (3km)', 'Fergusson College (8km)', 'COEP (10km)', 'DY Patil (12km)'],
    distanceFromColleges: '1-12 km to major colleges',
    managedBy: 'Zolo Operations',
    contactPhone: '+91-20-6789-3333',
    contactEmail: 'vimannagar@zolostays.com',
    verified: true,
    rating: 4.2,
    reviewsCount: 1100,
    highlights: ['Walking distance to Symbiosis', 'Student-friendly pricing', 'Vibrant community', 'Weekend activities', 'Flexible notice period'],
    rules: ['Curfew 11:00 PM', 'Guests with prior approval', 'No smoking indoors', 'Mess timings fixed', 'ID verification mandatory'],
    availability: 'Available',
    features: { wifi: true, ac: true, meals: true, laundry: true, gym: true, studyRoom: true, security: true, parking: true }
  },
  {
    id: 'amity-hostel-noida',
    name: 'Amity University Official Hostels',
    slug: 'amity-university-hostels',
    type: 'University',
    gender: 'Co-ed',
    city: 'Noida',
    state: 'Uttar Pradesh',
    area: 'Amity Campus, Sector 125',
    address: 'Amity University, Sector 125, Noida, Uttar Pradesh 201313',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop'
    ],
    rentRange: { min: 70000, max: 140000 },
    securityDeposit: 20000,
    amenities: ['High-speed WiFi', 'AC/Non-AC', 'Multi-cuisine Mess', 'Laundry', 'Gym & Pool', 'Study Halls', '24/7 Security', 'Medical Center', 'Sports Complex', 'Shopping Complex', 'Bank/ATM', 'Metro (Botanical Garden)'],
    roomTypes: [
      { type: 'Triple Non-AC', rent: 70000, occupancy: '3 sharing', features: ['Common washroom', 'Study table', 'Wardrobe', 'Fan', 'Common lounge'] },
      { type: 'Double AC', rent: 105000, occupancy: '2 sharing', features: ['AC', 'Attached washroom', 'Study table', 'Wardrobe', 'Common lounge'] },
      { type: 'Single AC Deluxe', rent: 140000, occupancy: 'Single', features: ['AC', 'Attached washroom', 'Study area', 'Wardrobe', 'Mini fridge', 'Balcony', 'Sofa'] }
    ],
    nearbyColleges: ['Amity University', 'Jaypee Institute (5km)', 'IIIT Delhi (15km)', 'DTU (20km)'],
    distanceFromColleges: 'Inside campus (0 km)',
    managedBy: 'Amity Hostel Administration',
    contactPhone: '+91-120-4392000',
    contactEmail: 'hostel@amity.edu',
    verified: true,
    rating: 4.1,
    reviewsCount: 980,
    highlights: ['Metro connectivity', 'World-class sports infra', 'Industry interface', 'Global alumni network', 'Incubation center access'],
    rules: ['Biometric attendance', 'Curfew 10:30 PM', 'Uniform in academic blocks', 'Mess card system', 'Zero ragging policy'],
    availability: 'Limited',
    features: { wifi: true, ac: true, meals: true, laundry: true, gym: true, studyRoom: true, security: true, parking: true }
  }
];

export function getStudyAbroadBySlug(slug: string): StudyAbroadDestination | undefined {
  return studyAbroadDestinations.find(d => d.slug === slug);
}

export function getLoanProviderBySlug(slug: string): EducationLoanProvider | undefined {
  return educationLoanProviders.find(p => p.slug === slug);
}

export function getHostelBySlug(slug: string): HostelListing | undefined {
  return hostelListings.find(h => h.slug === slug);
}

export function getHostelsByCity(city: string): HostelListing[] {
  return hostelListings.filter(h => h.city.toLowerCase() === city.toLowerCase());
}

export function getHostelsByType(type: string): HostelListing[] {
  return hostelListings.filter(h => h.type.toLowerCase() === type.toLowerCase());
}

export const allCities = [...new Set(hostelListings.map(h => h.city))];
export const allHostelTypes = [...new Set(hostelListings.map(h => h.type))];