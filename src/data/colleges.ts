export interface College {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  location: string;
  state: string;
  established: number;
  type: 'Private' | 'Public' | 'Deemed';
  approvals: string[];
  tagline: string;
  description: string;
  about: string;
  highlights: {
    foundedIn: number;
    type: string;
    campusArea: string;
    library: string;
    eBooks: string;
    eJournals: string;
    industryPartnerships: string;
    departments: number;
    hostelCapacity: string;
    distanceFromCity: string;
  };
  stats: {
    courses: number;
    minFee: number; // per semester
    established: number;
    companiesVisited: number;
    placementsOffered: number;
    highestPackage: string;
  };
  courses: CollegeCourse[];
  placements: {
    companiesVisited: number;
    placementsOffered: number;
    highestPackage: string;
    avgPackage: string;
    topRecruiters: string[];
    highlights: string[];
  };
  rankings: { body: string; rank: string; year: number }[];
  scholarships: { name: string; description: string }[];
  whyChoose: string[];
  contact: {
    address: string;
    phone: string;
    email: string;
    website: string;
  };
  hostelFees: { type: string; nonAC: string; ac?: string }[];
  gallery: string[];
}

export interface CollegeCourse {
  name: string;
  specialization: string;
  level: 'UG' | 'PG' | 'Doctorate';
  duration: string;
  feePerSemester: number;
  eligibility: string;
}

export const colleges: College[] = [
  {
    id: 'chandigarh-university',
    slug: 'chandigarh-university',
    name: 'Chandigarh University',
    shortName: 'CU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Mohali',
    state: 'Punjab',
    established: 2012,
    type: 'Private',
    approvals: ['AICTE', 'UGC', 'AIU', 'NAAC A+', 'NBA'],
    tagline: 'Discover. Learn. Empower.',
    description: 'A premier private university offering 52+ programs across Engineering, Management, Computing, Sciences, and Humanities with world-class infrastructure and global collaborations.',
    about: `Chandigarh University (CU) is a Private University located in Mohali, Punjab, established in 2012 by the Punjab State Legislature. The University is approved by University Grants Commission (UGC) and All India Council of Technical Education (AICTE). The Institution has received memberships from reputed International Organisations like International Association of Universities, The American Society of Mechanical Engineers, American Chemical Society and so on. CU offers various UG, Integrated, PG, PG Diploma, Certificate, and Ph.D. research programs.`,
    highlights: {
      foundedIn: 2012,
      type: 'Private University',
      campusArea: '200+ Acres',
      library: '1,00,000+ Books',
      eBooks: '8,50,000+ E-Books',
      eJournals: '28,000+ E-Journals',
      industryPartnerships: '30+ Centers of Excellence',
      departments: 16,
      hostelCapacity: '10,000+ Intake Capacity',
      distanceFromCity: '24.2 KM from Chandigarh Sector 17',
    },
    stats: {
      courses: 52,
      minFee: 25000,
      established: 2012,
      companiesVisited: 757,
      placementsOffered: 8000,
      highestPackage: '52.11 LPA',
    },
    courses: [
      { name: 'BBA', specialization: 'Entrepreneurship', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'Human Resource Management', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'Marketing', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'International Business', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'Digital Marketing', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'Fin-Tech', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'Retail and E-Commerce', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'Artificial Intelligence', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'BBA', specialization: 'HealthCare Management', level: 'UG', duration: '3 Years', feePerSemester: 28000, eligibility: '10+2 or equivalent in any stream' },
      { name: 'B.Tech', specialization: 'Computer Science Engineering', level: 'UG', duration: '4 Years', feePerSemester: 65000, eligibility: '10+2 with PCM, JEE Main/CUCET qualified' },
      { name: 'B.Tech', specialization: 'Artificial Intelligence & ML', level: 'UG', duration: '4 Years', feePerSemester: 72000, eligibility: '10+2 with PCM, JEE Main/CUCET qualified' },
      { name: 'B.Tech', specialization: 'Data Science', level: 'UG', duration: '4 Years', feePerSemester: 70000, eligibility: '10+2 with PCM, JEE Main/CUCET qualified' },
      { name: 'MBA', specialization: 'Business Analytics', level: 'PG', duration: '2 Years', feePerSemester: 85000, eligibility: 'Bachelor\'s degree with 50%, CAT/MAT/CUCET qualified' },
      { name: 'MBA', specialization: 'Marketing', level: 'PG', duration: '2 Years', feePerSemester: 80000, eligibility: 'Bachelor\'s degree with 50%, CAT/MAT/CUCET qualified' },
      { name: 'M.Tech', specialization: 'Computer Science', level: 'PG', duration: '2 Years', feePerSemester: 55000, eligibility: 'B.Tech/B.E. in relevant field with 55%' },
      { name: 'MCA', specialization: 'Software Development', level: 'PG', duration: '2 Years', feePerSemester: 45000, eligibility: 'BCA/B.Sc IT/CS with 50%, Mathematics at 10+2' },
      { name: 'Ph.D.', specialization: 'Engineering', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 35000, eligibility: 'Master\'s degree in relevant field with 55%' },
    ],
    placements: {
      companiesVisited: 757,
      placementsOffered: 8000,
      highestPackage: '52.11 LPA',
      avgPackage: '7.2 LPA',
      topRecruiters: ['Microsoft', 'Amazon', 'Google', 'HP', 'Deloitte', 'Samsung', 'Wipro', 'IBM', 'Adobe', 'Cognizant'],
      highlights: [
        '100% placement assistance',
        'Cloud Computing student secured ₹52.11 LPA',
        '492+ companies signed MoU',
        'Industry-academic interface programs',
        'Dedicated Central Placement Cell',
      ],
    },
    rankings: [
      { body: 'QS World University Rankings', rank: '4th Among Private Institutions in India', year: 2024 },
      { body: 'NIRF Govt. of India', rank: '61st Engineering, 45th Management, 51st Pharmacy, 16th Architecture', year: 2024 },
      { body: 'India Today', rank: 'Top 3rd Private University', year: 2023 },
      { body: 'Limca Book of Records', rank: 'Highest Companies for Campus Placements', year: 2022 },
    ],
    scholarships: [
      { name: 'CU-SAT Scholarship', description: 'Scholarship cum Admission Test based merit scholarship up to 100% fee waiver' },
      { name: 'Merit Scholarship Scheme', description: 'Based on academic performance in qualifying examination' },
      { name: 'Wards of Defence Personnel', description: 'Special scholarship for children of defence personnel' },
      { name: 'Sports Scholarship', description: 'For national/state level sportspersons' },
      { name: 'JEE Rank Based', description: 'Up to 100% fee waiver based on JEE Main rank' },
    ],
    whyChoose: [
      'Industry Oriented Curriculum comparable with World\'s Top Universities',
      'Flexible Choice Based Credit System (FCBCS)',
      'Project-Based Experiential Learning',
      '70+ Open Electives to Pursue Inner Delight',
      'Advanced Technologies & Subject Integration For Premium Placements',
      'Scientific & Transparent Evaluation System',
      '1000+ International Students diverse community',
      '300+ International Visitors - Faculty, Nobel Laureate & Experts',
      '25 Internships for Walt Disney, Florida (Highest In North India)',
      '6.5 times ROI, highest in the region',
    ],
    contact: {
      address: 'NH-95, Ludhiana Highway, Gharuan, Mohali, Punjab – 140413',
      phone: '0160-3051003, 1800-2000025 (Toll-free)',
      email: 'info@cumail.in',
      website: 'www.cuchd.in',
    },
    hostelFees: [
      { type: '5 Seater', nonAC: '₹89,000 / annum' },
      { type: '4 Seater', nonAC: '₹1,00,000 / annum' },
      { type: '3 Seater', nonAC: '₹1,10,500 / annum', ac: '₹1,26,500 / annum' },
      { type: '2 Seater', nonAC: '₹1,40,000 / annum', ac: '₹1,65,000 / annum' },
      { type: '1 Seater', nonAC: '₹1,51,000 / annum', ac: '₹1,75,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'shoolini-university',
    slug: 'shoolini-university',
    name: 'Shoolini University',
    shortName: 'SU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Solan',
    state: 'Himachal Pradesh',
    established: 2009,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A+', 'NBA'],
    tagline: 'Innovation. Research. Excellence.',
    description: 'Himachal Pradesh\'s top-ranked private university known for research excellence, biotechnology, pharmaceutical sciences, and management programs with global partnerships.',
    about: `Shoolini University of Biotechnology and Management Sciences is a leading private university located in the picturesque Solan district of Himachal Pradesh. Established in 2009, it has quickly risen to prominence with its focus on research, innovation, and industry-aligned curriculum. The university is NAAC A+ accredited and ranked among India's top private universities.`,
    highlights: {
      foundedIn: 2009,
      type: 'Private University',
      campusArea: '150+ Acres',
      library: '50,000+ Books',
      eBooks: '5,00,000+ E-Books',
      eJournals: '15,000+ E-Journals',
      industryPartnerships: '250+ Industry Partners',
      departments: 12,
      hostelCapacity: '3,000+ Students',
      distanceFromCity: '15 KM from Solan, 45 KM from Chandigarh',
    },
    stats: {
      courses: 45,
      minFee: 22000,
      established: 2009,
      companiesVisited: 350,
      placementsOffered: 2800,
      highestPackage: '35 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'Biotechnology', level: 'UG', duration: '4 Years', feePerSemester: 55000, eligibility: '10+2 with PCB/PCM' },
      { name: 'B.Tech', specialization: 'Food Technology', level: 'UG', duration: '4 Years', feePerSemester: 50000, eligibility: '10+2 with PCB/PCM' },
      { name: 'B.Pharma', specialization: 'Pharmacy', level: 'UG', duration: '4 Years', feePerSemester: 48000, eligibility: '10+2 with PCB/PCM' },
      { name: 'BBA', specialization: 'General', level: 'UG', duration: '3 Years', feePerSemester: 25000, eligibility: '10+2 in any stream' },
      { name: 'MBA', specialization: 'Pharma & Healthcare', level: 'PG', duration: '2 Years', feePerSemester: 75000, eligibility: 'Graduation with 50%' },
      { name: 'M.Sc', specialization: 'Biotechnology', level: 'PG', duration: '2 Years', feePerSemester: 40000, eligibility: 'B.Sc with 55%' },
      { name: 'Ph.D.', specialization: 'Life Sciences', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 30000, eligibility: 'Master\'s with 55%' },
    ],
    placements: {
      companiesVisited: 350,
      placementsOffered: 2800,
      highestPackage: '35 LPA',
      avgPackage: '6.5 LPA',
      topRecruiters: ['Nestle', 'Cipla', 'Dr. Reddy\'s', 'Biocon', 'Patanjali', 'Himalaya', 'Zydus', 'Sun Pharma'],
      highlights: ['Research-focused placements', 'Biotech & Pharma industry leaders', 'International internship opportunities'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 100 Universities', year: 2024 },
      { body: 'Outlook-ICARE', rank: 'Top 10 Private Universities North', year: 2023 },
    ],
    scholarships: [
      { name: 'Merit Scholarship', description: 'Up to 50% tuition fee waiver for meritorious students' },
      { name: 'Research Fellowship', description: 'Monthly stipend for Ph.D. scholars' },
    ],
    whyChoose: [
      'Research-intensive curriculum with 100+ patents filed',
      'Himalayan biodiversity advantage for life sciences',
      'International collaborations with 50+ global universities',
      'Incubation center for student startups',
      '100% placement support with industry mentorship',
    ],
    contact: {
      address: 'Bajhol, Solan, Himachal Pradesh – 173229',
      phone: '+91-1792-350000',
      email: 'admissions@shooliniuniversity.com',
      website: 'www.shooliniuniversity.com',
    },
    hostelFees: [
      { type: 'Triple Sharing', nonAC: '₹75,000 / annum', ac: '₹1,05,000 / annum' },
      { type: 'Double Sharing', nonAC: '₹95,000 / annum', ac: '₹1,35,000 / annum' },
      { type: 'Single', nonAC: '₹1,25,000 / annum', ac: '₹1,65,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'gla-university',
    slug: 'gla-university',
    name: 'GLA University',
    shortName: 'GLA',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Mathura',
    state: 'Uttar Pradesh',
    established: 2010,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A+', 'NBA', 'PCI', 'COA'],
    tagline: 'Education for Life.',
    description: 'A leading private university in North India offering diverse programs in Engineering, Management, Pharmacy, Agriculture, Education, and Applied Sciences with strong industry connections.',
    about: `GLA University, Mathura is a premier private university established under Uttar Pradesh Act. With a sprawling 110-acre campus, it offers 80+ programs across 10+ schools. The university is known for its excellent placement record, research output, and industry-aligned curriculum. NAAC A+ accredited with multiple NBA accredited programs.`,
    highlights: {
      foundedIn: 2010,
      type: 'Private University',
      campusArea: '110+ Acres',
      library: '80,000+ Books',
      eBooks: '6,00,000+ E-Books',
      eJournals: '20,000+ E-Journals',
      industryPartnerships: '400+ Industry Tie-ups',
      departments: 15,
      hostelCapacity: '5,000+ Students',
      distanceFromCity: '5 KM from Mathura Junction, 50 KM from Agra',
    },
    stats: {
      courses: 80,
      minFee: 20000,
      established: 2010,
      companiesVisited: 450,
      placementsOffered: 4200,
      highestPackage: '42 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'Computer Science', level: 'UG', duration: '4 Years', feePerSemester: 55000, eligibility: '10+2 PCM, JEE Main' },
      { name: 'B.Tech', specialization: 'Mechanical Engineering', level: 'UG', duration: '4 Years', feePerSemester: 50000, eligibility: '10+2 PCM, JEE Main' },
      { name: 'B.Tech', specialization: 'Civil Engineering', level: 'UG', duration: '4 Years', feePerSemester: 50000, eligibility: '10+2 PCM, JEE Main' },
      { name: 'B.Pharma', specialization: 'Pharmacy', level: 'UG', duration: '4 Years', feePerSemester: 45000, eligibility: '10+2 PCB/PCM' },
      { name: 'BBA', specialization: 'General', level: 'UG', duration: '3 Years', feePerSemester: 22000, eligibility: '10+2 any stream' },
      { name: 'MBA', specialization: 'Marketing/Finance/HR', level: 'PG', duration: '2 Years', feePerSemester: 65000, eligibility: 'Graduation 50%, CAT/MAT' },
      { name: 'M.Tech', specialization: 'Structural Engineering', level: 'PG', duration: '2 Years', feePerSemester: 48000, eligibility: 'B.Tech Civil 55%' },
      { name: 'B.Ed', specialization: 'Education', level: 'UG', duration: '2 Years', feePerSemester: 20000, eligibility: 'Graduation 50%' },
    ],
    placements: {
      companiesVisited: 450,
      placementsOffered: 4200,
      highestPackage: '42 LPA',
      avgPackage: '5.8 LPA',
      topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Capgemini', 'HCL', 'Tech Mahindra', 'L&T', 'Maruti Suzuki', 'Hero MotoCorp', 'Asian Paints'],
      highlights: ['Consistent 90%+ placement rate', 'Strong core engineering placements', 'Pre-placement training from 1st year'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 150 Engineering', year: 2024 },
      { body: 'Times Engineering', rank: 'Top 50 Private', year: 2023 },
    ],
    scholarships: [
      { name: 'GLA Merit Scholarship', description: 'Up to 100% tuition fee waiver based on entrance/merit' },
      { name: 'Sports Scholarship', description: 'For state/national level athletes' },
    ],
    whyChoose: [
      '110-acre green campus with modern infrastructure',
      '400+ industry partnerships for live projects',
      'Incubation center funded by MSME',
      'Strong alumni network in Fortune 500 companies',
      'Affordable fee structure with high ROI',
    ],
    contact: {
      address: '17 Km Stone, NH-2, Mathura-Delhi Road, Mathura, Uttar Pradesh – 281406',
      phone: '+91-565-2471100',
      email: 'admissions@gla.ac.in',
      website: 'www.gla.ac.in',
    },
    hostelFees: [
      { type: '4 Seater', nonAC: '₹70,000 / annum', ac: '₹1,00,000 / annum' },
      { type: '3 Seater', nonAC: '₹85,000 / annum', ac: '₹1,20,000 / annum' },
      { type: '2 Seater', nonAC: '₹1,10,000 / annum', ac: '₹1,50,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'galgotias-university',
    slug: 'galgotias-university',
    name: 'Galgotias University',
    shortName: 'GU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Greater Noida',
    state: 'Uttar Pradesh',
    established: 2011,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A+', 'NBA', 'BAR COUNCIL', 'PCI', 'INC'],
    tagline: 'Empowering Through Knowledge.',
    description: 'NCR\'s premier private university with 100+ programs, world-class infrastructure, and exceptional placement record. Known for Engineering, Law, Management, and Medical Sciences.',
    about: `Galgotias University is a leading private university in Greater Noida, established under Uttar Pradesh Act. With a 52-acre hi-tech campus, it offers 100+ programs across 15 schools. The university boasts 95%+ placement record, 500+ industry partnerships, and is ranked among top private universities in North India. NAAC A+ accredited with multiple NBA accredited programs.`,
    highlights: {
      foundedIn: 2011,
      type: 'Private University',
      campusArea: '52+ Acres',
      library: '60,000+ Books',
      eBooks: '4,00,000+ E-Books',
      eJournals: '18,000+ E-Journals',
      industryPartnerships: '500+ Industry Partners',
      departments: 18,
      hostelCapacity: '4,000+ Students',
      distanceFromCity: '25 KM from Delhi, 5 KM from Pari Chowk Metro',
    },
    stats: {
      courses: 100,
      minFee: 24000,
      established: 2011,
      companiesVisited: 550,
      placementsOffered: 5500,
      highestPackage: '45 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE (AI & ML)', level: 'UG', duration: '4 Years', feePerSemester: 85000, eligibility: '10+2 PCM, JEE Main 90+ percentile' },
      { name: 'B.Tech', specialization: 'CSE (Data Science)', level: 'UG', duration: '4 Years', feePerSemester: 82000, eligibility: '10+2 PCM, JEE Main' },
      { name: 'B.Tech', specialization: 'Electronics & Communication', level: 'UG', duration: '4 Years', feePerSemester: 70000, eligibility: '10+2 PCM, JEE Main' },
      { name: 'BA LLB', specialization: 'Integrated Law', level: 'UG', duration: '5 Years', feePerSemester: 45000, eligibility: '10+2 any stream, CLAT/LSAT' },
      { name: 'BBA', specialization: 'Business Analytics', level: 'UG', duration: '3 Years', feePerSemester: 35000, eligibility: '10+2 any stream' },
      { name: 'MBA', specialization: 'Finance/Marketing/HR', level: 'PG', duration: '2 Years', feePerSemester: 85000, eligibility: 'Graduation 50%, CAT/MAT/XAT' },
      { name: 'M.Tech', specialization: 'VLSI Design', level: 'PG', duration: '2 Years', feePerSemester: 60000, eligibility: 'B.Tech ECE/EE 55%' },
      { name: 'B.Pharma', specialization: 'Pharmacy', level: 'UG', duration: '4 Years', feePerSemester: 55000, eligibility: '10+2 PCB/PCM' },
    ],
    placements: {
      companiesVisited: 550,
      placementsOffered: 5500,
      highestPackage: '45 LPA',
      avgPackage: '6.8 LPA',
      topRecruiters: ['Microsoft', 'Amazon', 'Adobe', 'Goldman Sachs', 'Morgan Stanley', 'Deloitte', 'KPMG', 'EY', 'TCS', 'Wipro', 'Infosys'],
      highlights: ['95%+ placement record', 'Highest package 45 LPA', '500+ companies visit annually', 'Pre-placement offers from Day 1'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 100 Overall', year: 2024 },
      { body: 'Outlook', rank: 'Top 10 Law Colleges', year: 2023 },
      { body: 'Times B-School', rank: 'Top 20 Private', year: 2023 },
    ],
    scholarships: [
      { name: 'Galgotias Entrance Scholarship', description: 'Up to 100% fee waiver based on GU-SET score' },
      { name: 'JEE Merit Scholarship', description: 'Fee waiver based on JEE Main percentile' },
      { name: 'Sports Excellence', description: 'Full fee waiver for national medalists' },
    ],
    whyChoose: [
      '52-acre Wi-Fi enabled smart campus in NCR',
      'Industry-designed curriculum with 500+ partners',
      'Centers of Excellence: AI, IoT, Blockchain, Cybersecurity',
      'International student exchange with 30+ universities',
      'Incubation center with ₹10 Cr funding support',
    ],
    contact: {
      address: 'Plot No. 2, Sector 17A, Yamuna Expressway, Greater Noida, Uttar Pradesh – 201310',
      phone: '+91-120-4800000',
      email: 'admissions@galgotiasuniversity.edu.in',
      website: 'www.galgotiasuniversity.edu.in',
    },
    hostelFees: [
      { type: '3 Seater AC', nonAC: 'NA', ac: '₹1,40,000 / annum' },
      { type: '2 Seater AC', nonAC: 'NA', ac: '₹1,75,000 / annum' },
      { type: '1 Seater AC', nonAC: 'NA', ac: '₹2,10,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'mangalayatan-university',
    slug: 'mangalayatan-university',
    name: 'Mangalayatan University',
    shortName: 'MU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Aligarh',
    state: 'Uttar Pradesh',
    established: 2006,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A', 'PCI', 'NCTE', 'BCI'],
    tagline: 'Knowledge. Values. Success.',
    description: 'Established in 2006, Mangalayatan University offers quality education in Engineering, Management, Pharmacy, Law, Education, and Humanities with a focus on holistic development.',
    about: `Mangalayatan University, Aligarh is a well-established private university spread across 70 acres. It offers 60+ programs with a focus on value-based education, research, and employability. The university has strong industry connections and a dedicated placement cell ensuring good career opportunities for students.`,
    highlights: {
      foundedIn: 2006,
      type: 'Private University',
      campusArea: '70+ Acres',
      library: '45,000+ Books',
      eBooks: '3,00,000+ E-Books',
      eJournals: '12,000+ E-Journals',
      industryPartnerships: '200+ Companies',
      departments: 14,
      hostelCapacity: '2,500+ Students',
      distanceFromCity: '12 KM from Aligarh Junction',
    },
    stats: {
      courses: 60,
      minFee: 18000,
      established: 2006,
      companiesVisited: 280,
      placementsOffered: 1800,
      highestPackage: '28 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'Computer Science', level: 'UG', duration: '4 Years', feePerSemester: 40000, eligibility: '10+2 PCM' },
      { name: 'B.Tech', specialization: 'Mechanical Engineering', level: 'UG', duration: '4 Years', feePerSemester: 38000, eligibility: '10+2 PCM' },
      { name: 'B.Pharma', specialization: 'Pharmacy', level: 'UG', duration: '4 Years', feePerSemester: 35000, eligibility: '10+2 PCB/PCM' },
      { name: 'BBA', specialization: 'General', level: 'UG', duration: '3 Years', feePerSemester: 18000, eligibility: '10+2 any stream' },
      { name: 'MBA', specialization: 'Marketing/HR', level: 'PG', duration: '2 Years', feePerSemester: 45000, eligibility: 'Graduation 50%' },
      { name: 'B.Ed', specialization: 'Education', level: 'UG', duration: '2 Years', feePerSemester: 15000, eligibility: 'Graduation 50%' },
      { name: 'LLB', specialization: 'Law', level: 'UG', duration: '3 Years', feePerSemester: 22000, eligibility: 'Graduation 45%' },
    ],
    placements: {
      companiesVisited: 280,
      placementsOffered: 1800,
      highestPackage: '28 LPA',
      avgPackage: '4.5 LPA',
      topRecruiters: ['TCS', 'HCL', 'Tech Mahindra', 'Concentrix', 'Genpact', 'ICICI Bank', 'HDFC Bank', 'Byju\'s'],
      highlights: ['Consistent placement record', 'Banking & IT sector focus', 'Personality development programs'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Participated', year: 2024 },
    ],
    scholarships: [
      { name: 'Merit Scholarship', description: 'Up to 50% fee waiver for academic excellence' },
    ],
    whyChoose: [
      'Established 2006 - 18+ years of excellence',
      'Value-based education with modern curriculum',
      'Affordable fees with scholarship options',
      'Peaceful campus environment for focused learning',
    ],
    contact: {
      address: 'Aligarh-Mathura Highway, Beswan, Aligarh, Uttar Pradesh – 202145',
      phone: '+91-571-2409600',
      email: 'info@mangalayatan.in',
      website: 'www.mangalayatan.in',
    },
    hostelFees: [
      { type: '4 Seater', nonAC: '₹55,000 / annum', ac: '₹80,000 / annum' },
      { type: '3 Seater', nonAC: '₹70,000 / annum', ac: '₹1,00,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'lp-university',
    slug: 'lp-university',
    name: 'LPU - Lovely Professional University',
    shortName: 'LPU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Phagwara',
    state: 'Punjab',
    established: 2005,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A++', 'NBA', 'PCI', 'COA', 'NCTE', 'BCI', 'INC'],
    tagline: 'Transforming Education. Transforming Lives.',
    description: 'India\'s largest private university in a single campus with 200+ programs, 30,000+ students, 50+ countries represented, and world-record placements. A global education destination.',
    about: `Lovely Professional University (LPU) is India's largest single-campus private university, spread across 600+ acres in Phagwara, Punjab. With 200+ programs, 30,000+ students from 50+ countries, and 4,000+ faculty, LPU is a global education powerhouse. It holds NAAC A++ grade (highest), 50+ NBA accredited programs, and record-breaking placements with 2100+ companies visiting annually.`,
    highlights: {
      foundedIn: 2005,
      type: 'Private University',
      campusArea: '600+ Acres',
      library: '2,00,000+ Books',
      eBooks: '10,00,000+ E-Books',
      eJournals: '50,000+ E-Journals',
      industryPartnerships: '1000+ Industry Partners',
      departments: 35,
      hostelCapacity: '30,000+ Students',
      distanceFromCity: '15 KM from Jalandhar, 60 KM from Amritsar Airport',
    },
    stats: {
      courses: 200,
      minFee: 25000,
      established: 2005,
      companiesVisited: 2100,
      placementsOffered: 15000,
      highestPackage: '64 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE (All Specializations)', level: 'UG', duration: '4 Years', feePerSemester: 120000, eligibility: '10+2 PCM, LPUNEST/JEE' },
      { name: 'B.Tech', specialization: 'Mechanical/Civil/ECE/EE', level: 'UG', duration: '4 Years', feePerSemester: 95000, eligibility: '10+2 PCM, LPUNEST/JEE' },
      { name: 'B.Des', specialization: 'Fashion/Interior/Product', level: 'UG', duration: '4 Years', feePerSemester: 75000, eligibility: '10+2 any stream, LPUNEST' },
      { name: 'BBA', specialization: 'All Specializations', level: 'UG', duration: '3 Years', feePerSemester: 45000, eligibility: '10+2 any stream' },
      { name: 'MBA', specialization: 'All Specializations', level: 'PG', duration: '2 Years', feePerSemester: 95000, eligibility: 'Graduation 50%, CAT/MAT/LPUNEST' },
      { name: 'M.Tech', specialization: 'All Branches', level: 'PG', duration: '2 Years', feePerSemester: 65000, eligibility: 'B.Tech 55%, LPUNEST/GATE' },
      { name: 'B.Pharma', specialization: 'Pharmacy', level: 'UG', duration: '4 Years', feePerSemester: 65000, eligibility: '10+2 PCB/PCM' },
      { name: 'LLB/BA LLB/BBA LLB', specialization: 'Law', level: 'UG', duration: '3-5 Years', feePerSemester: 55000, eligibility: 'As per BCI norms' },
      { name: 'Ph.D.', specialization: 'All Disciplines', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 45000, eligibility: 'Master\'s 55%, LPUNEST' },
    ],
    placements: {
      companiesVisited: 2100,
      placementsOffered: 15000,
      highestPackage: '64 LPA',
      avgPackage: '7.5 LPA',
      topRecruiters: ['Microsoft', 'Google', 'Amazon', 'Adobe', 'Goldman Sachs', 'Microsoft', 'Cognizant', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'Deloitte', 'KPMG', 'EY', 'PwC'],
      highlights: ['World record: 2100+ companies in a year', 'Highest package 64 LPA', '15000+ offers annually', 'Fortune 500 companies regular recruiters', 'International placements in 15+ countries'],
    },
    rankings: [
      { body: 'NIRF', rank: '38th Overall, 51st Engineering, 32nd Management', year: 2024 },
      { body: 'QS Asia', rank: 'Top 250', year: 2024 },
      { body: 'Times Higher Education', rank: 'Top 500 World', year: 2024 },
      { body: 'India Today', rank: 'Top 5 Private University', year: 2023 },
    ],
    scholarships: [
      { name: 'LPUNEST Scholarship', description: 'Up to 100% fee waiver based on LPUNEST rank' },
      { name: 'JEE/NEET Merit', description: 'Fee waiver based on national entrance rank' },
      { name: 'Sports/Cultural', description: 'Full fee waiver for national/international achievers' },
      { name: 'International Student', description: 'Special scholarships for foreign nationals' },
    ],
    whyChoose: [
      'India\'s largest single-campus university (600+ acres)',
      'NAAC A++ (highest grade) with 50+ NBA programs',
      '30,000+ students from 50+ countries',
      'World-record 2100+ companies for placements',
      '64 LPA highest package - industry benchmark',
      'MIT, Harvard, Stanford collaborations',
      'Incubation center with ₹50 Cr funding',
      'Olympic-standard sports infrastructure',
    ],
    contact: {
      address: 'Jalandhar-Delhi GT Road, Phagwara, Punjab – 144411',
      phone: '+91-1824-404404, 1800-102-1012',
      email: 'admission@lpu.in',
      website: 'www.lpu.in',
    },
    hostelFees: [
      { type: '4 Seater AC', nonAC: 'NA', ac: '₹1,35,000 / annum' },
      { type: '3 Seater AC', nonAC: 'NA', ac: '₹1,65,000 / annum' },
      { type: '2 Seater AC', nonAC: 'NA', ac: '₹2,00,000 / annum' },
      { type: '1 Seater AC', nonAC: 'NA', ac: '₹2,50,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'amity-university',
    slug: 'amity-university',
    name: 'Amity University',
    shortName: 'AU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Noida',
    state: 'Uttar Pradesh',
    established: 2005,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A+', 'NBA', 'COA', 'BCI', 'PCI', 'INC', 'NCTE'],
    tagline: 'Where Dreams Get Wings.',
    description: 'India\'s leading private education group with 11 campuses in India and 17 global campuses. Known for academic excellence, industry integration, and global exposure across 300+ programs.',
    about: `Amity University, Noida is the flagship campus of the Amity Education Group - India's leading private education group. Established in 2005, it offers 300+ programs across 150+ acres of hi-tech campus. With 1,50,000+ students globally, 17 overseas campuses, and 1,000+ industry partnerships, Amity is a global education brand. NAAC A+ accredited with multiple NBA programs.`,
    highlights: {
      foundedIn: 2005,
      type: 'Private University',
      campusArea: '150+ Acres',
      library: '2,50,000+ Books',
      eBooks: '12,00,000+ E-Books',
      eJournals: '60,000+ E-Journals',
      industryPartnerships: '1000+ Global Partners',
      departments: 40,
      hostelCapacity: '10,000+ Students',
      distanceFromCity: '5 KM from Noida Sector 15 Metro, 20 KM from Delhi',
    },
    stats: {
      courses: 300,
      minFee: 35000,
      established: 2005,
      companiesVisited: 1200,
      placementsOffered: 12000,
      highestPackage: '55 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE/AI/ML/Data Science', level: 'UG', duration: '4 Years', feePerSemester: 140000, eligibility: '10+2 PCM, JEE/Amity JEE' },
      { name: 'B.Tech', specialization: 'Biotech/Bioinformatics', level: 'UG', duration: '4 Years', feePerSemester: 110000, eligibility: '10+2 PCB/PCM' },
      { name: 'BBA', specialization: 'All Specializations', level: 'UG', duration: '3 Years', feePerSemester: 65000, eligibility: '10+2 any stream' },
      { name: 'MBA', specialization: 'All Specializations', level: 'PG', duration: '2 Years', feePerSemester: 165000, eligibility: 'Graduation 50%, CAT/MAT/Amity Test' },
      { name: 'B.Des', specialization: 'Fashion/Communication/Animation', level: 'UG', duration: '4 Years', feePerSemester: 85000, eligibility: '10+2 any stream' },
      { name: 'B.Arch', specialization: 'Architecture', level: 'UG', duration: '5 Years', feePerSemester: 95000, eligibility: '10+2 PCM, NATA/JEE' },
      { name: 'LLB/BA LLB', specialization: 'Law', level: 'UG', duration: '3-5 Years', feePerSemester: 75000, eligibility: 'As per BCI' },
      { name: 'M.Tech', specialization: 'All Branches', level: 'PG', duration: '2 Years', feePerSemester: 75000, eligibility: 'B.Tech 60%, GATE' },
      { name: 'Ph.D.', specialization: 'All Disciplines', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 55000, eligibility: 'Master\'s 55%' },
    ],
    placements: {
      companiesVisited: 1200,
      placementsOffered: 12000,
      highestPackage: '55 LPA',
      avgPackage: '6.2 LPA',
      topRecruiters: ['Microsoft', 'Amazon', 'Google', 'Samsung', 'Adobe', 'Deloitte', 'KPMG', 'EY', 'PwC', 'TCS', 'Accenture', 'IBM', 'HCL', 'Wipro'],
      highlights: ['1200+ companies annually', 'Global campus placement support', 'Entrepreneurship incubator', 'International internships in 25+ countries'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 30 Overall', year: 2024 },
      { body: 'QS Asia', rank: 'Top 300', year: 2024 },
      { body: 'India Today', rank: 'Top 5 Private', year: 2023 },
    ],
    scholarships: [
      { name: 'Amity Scholarship Test', description: 'Up to 100% fee waiver based on entrance test' },
      { name: 'Merit Scholarship', description: 'Based on 12th/Graduation percentage' },
      { name: 'Sports/Arts', description: 'Full support for national/international achievers' },
    ],
    whyChoose: [
      '11 campuses in India, 17 global campuses',
      '1,50,000+ students worldwide',
      '1,000+ industry & academic partnerships',
      'NAAC A+ with multiple NBA programs',
      'Strong global alumni network',
      'Incubation center & entrepreneurship support',
    ],
    contact: {
      address: 'Sector 125, Noida, Uttar Pradesh – 201313',
      phone: '+91-120-2445252',
      email: 'admissions@amity.edu',
      website: 'www.amity.edu',
    },
    hostelFees: [
      { type: '3 Seater AC', nonAC: 'NA', ac: '₹1,80,000 / annum' },
      { type: '2 Seater AC', nonAC: 'NA', ac: '₹2,20,000 / annum' },
      { type: '1 Seater AC', nonAC: 'NA', ac: '₹2,80,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'manipal-university-jaipur',
    slug: 'manipal-university-jaipur',
    name: 'Manipal University Jaipur',
    shortName: 'MUJ',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Jaipur',
    state: 'Rajasthan',
    established: 2011,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A+', 'NBA', 'COA', 'PCI', 'BCI'],
    tagline: 'Inspiring Excellence.',
    description: 'Part of the prestigious Manipal Education Group, MUJ offers world-class education in Engineering, Architecture, Design, Management, Sciences, and Humanities on a 122-acre campus.',
    about: `Manipal University Jaipur (MUJ) is a multi-disciplinary private university established by the Manipal Education Group - a legacy of 65+ years in education. Spread across 122 acres, it offers 80+ programs with NAAC A+ accreditation. Known for its interdisciplinary approach, industry collaborations, and vibrant campus life.`,
    highlights: {
      foundedIn: 2011,
      type: 'Private University',
      campusArea: '122 Acres',
      library: '60,000+ Books',
      eBooks: '4,50,000+ E-Books',
      eJournals: '20,000+ E-Journals',
      industryPartnerships: '300+ Industry Tie-ups',
      departments: 16,
      hostelCapacity: '5,000+ Students',
      distanceFromCity: '25 KM from Jaipur Airport, 15 KM from Jaipur Junction',
    },
    stats: {
      courses: 80,
      minFee: 40000,
      established: 2011,
      companiesVisited: 400,
      placementsOffered: 3500,
      highestPackage: '40 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE/AI/ML/Cybersecurity', level: 'UG', duration: '4 Years', feePerSemester: 115000, eligibility: '10+2 PCM, MET/JEE' },
      { name: 'B.Tech', specialization: 'ECE/EEE/Mechanical/Civil', level: 'UG', duration: '4 Years', feePerSemester: 95000, eligibility: '10+2 PCM, MET/JEE' },
      { name: 'B.Des', specialization: 'Fashion/Communication/Interior', level: 'UG', duration: '4 Years', feePerSemester: 85000, eligibility: '10+2 any stream, MET' },
      { name: 'BBA', specialization: 'Business Analytics/Finance/Marketing', level: 'UG', duration: '3 Years', feePerSemester: 55000, eligibility: '10+2 any stream' },
      { name: 'B.Arch', specialization: 'Architecture', level: 'UG', duration: '5 Years', feePerSemester: 90000, eligibility: '10+2 PCM, NATA/JEE' },
      { name: 'MBA', specialization: 'All Specializations', level: 'PG', duration: '2 Years', feePerSemester: 120000, eligibility: 'Graduation 50%, CAT/MAT/MET' },
      { name: 'M.Tech', specialization: 'All Branches', level: 'PG', duration: '2 Years', feePerSemester: 70000, eligibility: 'B.Tech 55%, GATE' },
      { name: 'Ph.D.', specialization: 'All Disciplines', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 50000, eligibility: 'Master\'s 55%' },
    ],
    placements: {
      companiesVisited: 400,
      placementsOffered: 3500,
      highestPackage: '40 LPA',
      avgPackage: '7.2 LPA',
      topRecruiters: ['Microsoft', 'Amazon', 'Samsung', 'L&T', 'Mahindra', 'Tata Motors', 'Deloitte', 'PwC', 'EY', 'KPMG', 'TCS', 'Wipro'],
      highlights: ['Manipal Group legacy of 65+ years', 'Strong core engineering placements', 'Design & Architecture excellence', 'International exchange programs'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 100 Engineering', year: 2024 },
      { body: 'Outlook', rank: 'Top 20 Private Universities', year: 2023 },
    ],
    scholarships: [
      { name: 'MET Scholarship', description: 'Up to 100% fee waiver based on MET rank' },
      { name: 'Merit Scholarship', description: 'Based on 12th/Graduation marks' },
    ],
    whyChoose: [
      'Manipal Group - 65+ years of education excellence',
      '122-acre campus with world-class infrastructure',
      'International collaborations with 200+ universities',
      'Strong alumni network in 50+ countries',
      'Interdisciplinary learning approach',
    ],
    contact: {
      address: 'Dehmi Kalan, Near GVK Toll Plaza, Jaipur-Ajmer Expressway, Jaipur, Rajasthan – 303007',
      phone: '+91-141-3999100',
      email: 'admissions@jaipur.manipal.edu',
      website: 'www.jaipur.manipal.edu',
    },
    hostelFees: [
      { type: '3 Seater AC', nonAC: 'NA', ac: '₹1,50,000 / annum' },
      { type: '2 Seater AC', nonAC: 'NA', ac: '₹1,85,000 / annum' },
      { type: '1 Seater AC', nonAC: 'NA', ac: '₹2,20,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'bennett-university',
    slug: 'bennett-university',
    name: 'Bennett University',
    shortName: 'BU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Greater Noida',
    state: 'Uttar Pradesh',
    established: 2016,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NBA', 'NAAC'],
    tagline: 'Times of Knowledge.',
    description: 'Established by the Times Group, Bennett University offers cutting-edge programs in Engineering, Management, Law, and Media with strong industry integration and media exposure.',
    about: `Bennett University, Greater Noida is established by the Times of India Group - India's largest media conglomerate. With a 68-acre campus, it offers programs in Engineering, Management, Law, and Media with curriculum designed by industry leaders. The university leverages the Times Group's media network for unparalleled industry exposure.`,
    highlights: {
      foundedIn: 2016,
      type: 'Private University',
      campusArea: '68 Acres',
      library: '40,000+ Books',
      eBooks: '3,00,000+ E-Books',
      eJournals: '15,000+ E-Journals',
      industryPartnerships: '200+ Media & Industry Partners',
      departments: 12,
      hostelCapacity: '3,000+ Students',
      distanceFromCity: '30 KM from Delhi, 8 KM from Pari Chowk',
    },
    stats: {
      courses: 45,
      minFee: 55000,
      established: 2016,
      companiesVisited: 250,
      placementsOffered: 1800,
      highestPackage: '50 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE (AI/ML/Data Science)', level: 'UG', duration: '4 Years', feePerSemester: 135000, eligibility: '10+2 PCM, JEE/SAT/BUET' },
      { name: 'B.Tech', specialization: 'ECE/Mechanical', level: 'UG', duration: '4 Years', feePerSemester: 110000, eligibility: '10+2 PCM, JEE/SAT/BUET' },
      { name: 'BBA', specialization: 'Media/Finance/Marketing', level: 'UG', duration: '3 Years', feePerSemester: 75000, eligibility: '10+2 any stream' },
      { name: 'BA (Hons)', specialization: 'Journalism & Mass Communication', level: 'UG', duration: '3 Years', feePerSemester: 65000, eligibility: '10+2 any stream' },
      { name: 'MBA', specialization: 'Media/Finance/Marketing', level: 'PG', duration: '2 Years', feePerSemester: 150000, eligibility: 'Graduation 50%, CAT/MAT' },
      { name: 'LLB/BA LLB', specialization: 'Law', level: 'UG', duration: '3-5 Years', feePerSemester: 85000, eligibility: 'As per BCI' },
      { name: 'M.Tech', specialization: 'AI/ML', level: 'PG', duration: '2 Years', feePerSemester: 85000, eligibility: 'B.Tech 55%, GATE' },
    ],
    placements: {
      companiesVisited: 250,
      placementsOffered: 1800,
      highestPackage: '50 LPA',
      avgPackage: '8.5 LPA',
      topRecruiters: ['Times Group', 'Microsoft', 'Amazon', 'Google', 'Samsung', 'Deloitte', 'KPMG', 'EY', 'TCS', 'Wipro', 'Zee Media', 'Network18'],
      highlights: ['Times Group media network advantage', 'Highest average package in region', 'Media & entertainment industry focus', 'Entrepreneurship center by Times Group'],
    },
    rankings: [
      { body: 'Outlook', rank: 'Top 30 Emerging Universities', year: 2023 },
    ],
    scholarships: [
      { name: 'BUET Scholarship', description: 'Up to 100% fee waiver based on entrance test' },
      { name: 'Merit Scholarship', description: 'Based on academic excellence' },
    ],
    whyChoose: [
      'Times Group - India\'s largest media house backing',
      'Curriculum designed by industry CEOs & editors',
      'Media labs with professional-grade equipment',
      'Strong focus on entrepreneurship & innovation',
      'Prime location in NCR knowledge corridor',
    ],
    contact: {
      address: 'Plot No. 8-11, Techzone II, Greater Noida, Uttar Pradesh – 201310',
      phone: '+91-120-7197000',
      email: 'admissions@bennett.edu.in',
      website: 'www.bennett.edu.in',
    },
    hostelFees: [
      { type: '3 Seater AC', nonAC: 'NA', ac: '₹1,60,000 / annum' },
      { type: '2 Seater AC', nonAC: 'NA', ac: '₹2,00,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'srm-university-ap',
    slug: 'srm-university-ap',
    name: 'SRM University-AP',
    shortName: 'SRM-AP',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Amaravati',
    state: 'Andhra Pradesh',
    established: 2017,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NBA', 'NAAC'],
    tagline: 'Learn. Leap. Lead.',
    description: 'SRM University-AP, Amaravati is a research-intensive university established by the SRM Group with focus on interdisciplinary learning, entrepreneurship, and global collaborations with MIT, UC Berkeley, and more.',
    about: `SRM University-AP, Amaravati is the latest campus of the prestigious SRM Group (est. 1985). Located in the new capital region of Andhra Pradesh, it offers interdisciplinary programs with focus on research, innovation, and entrepreneurship. The university has collaborations with MIT, UC Berkeley, Northeastern University, and 100+ global universities.`,
    highlights: {
      foundedIn: 2017,
      type: 'Private University',
      campusArea: '200+ Acres',
      library: '50,000+ Books',
      eBooks: '4,00,000+ E-Books',
      eJournals: '18,000+ E-Journals',
      industryPartnerships: '150+ Global Collaborations',
      departments: 10,
      hostelCapacity: '4,000+ Students',
      distanceFromCity: '20 KM from Vijayawada, 12 KM from Amaravati',
    },
    stats: {
      courses: 35,
      minFee: 60000,
      established: 2017,
      companiesVisited: 200,
      placementsOffered: 1200,
      highestPackage: '48 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE (AI/ML/Cybersecurity)', level: 'UG', duration: '4 Years', feePerSemester: 125000, eligibility: '10+2 PCM, JEE/SRMJEEE' },
      { name: 'B.Tech', specialization: 'ECE/EEE/Mechanical', level: 'UG', duration: '4 Years', feePerSemester: 100000, eligibility: '10+2 PCM, JEE/SRMJEEE' },
      { name: 'BBA', specialization: 'Business Analytics/Finance', level: 'UG', duration: '3 Years', feePerSemester: 65000, eligibility: '10+2 any stream' },
      { name: 'BA', specialization: 'Liberal Arts/Economics/Psychology', level: 'UG', duration: '3 Years', feePerSemester: 55000, eligibility: '10+2 any stream' },
      { name: 'M.Tech', specialization: 'AI/ML/Robotics', level: 'PG', duration: '2 Years', feePerSemester: 85000, eligibility: 'B.Tech 55%, GATE' },
      { name: 'MBA', specialization: 'Business Analytics/Finance', level: 'PG', duration: '2 Years', feePerSemester: 95000, eligibility: 'Graduation 50%, CAT/MAT' },
      { name: 'Ph.D.', specialization: 'Engineering/Sciences/Liberal Arts', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 50000, eligibility: 'Master\'s 55%' },
    ],
    placements: {
      companiesVisited: 200,
      placementsOffered: 1200,
      highestPackage: '48 LPA',
      avgPackage: '9.2 LPA',
      topRecruiters: ['Microsoft', 'Amazon', 'Google', 'Samsung', 'Adobe', 'Goldman Sachs', 'Morgan Stanley', 'TCS', 'Wipro', 'L&T'],
      highlights: ['Highest avg package in South India', 'MIT/UC Berkeley research collaborations', 'Interdisciplinary curriculum', 'Entrepreneurship mandatory for all'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 100 Engineering (New)', year: 2024 },
    ],
    scholarships: [
      { name: 'SRMJEEE Scholarship', description: 'Up to 100% fee waiver based on entrance rank' },
      { name: 'Merit Scholarship', description: 'Based on academic performance' },
    ],
    whyChoose: [
      'SRM Group legacy - 35+ years, 50,000+ students',
      'MIT, UC Berkeley, Northeastern collaborations',
      'Interdisciplinary, research-focused curriculum',
      'Mandatory internships & capstone projects',
      'Incubation center with seed funding',
    ],
    contact: {
      address: 'Neerukonda-Kuragallu Village, Amaravati, Andhra Pradesh – 522240',
      phone: '+91-863-2345000',
      email: 'admissions@srmap.edu.in',
      website: 'www.srmap.edu.in',
    },
    hostelFees: [
      { type: '3 Seater AC', nonAC: 'NA', ac: '₹1,40,000 / annum' },
      { type: '2 Seater AC', nonAC: 'NA', ac: '₹1,75,000 / annum' },
      { type: '1 Seater AC', nonAC: 'NA', ac: '₹2,10,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
  {
    id: 'kalinga-university',
    slug: 'kalinga-university',
    name: 'Kalinga University',
    shortName: 'KU',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80',
    location: 'Naya Raipur',
    state: 'Chhattisgarh',
    established: 2013,
    type: 'Private',
    approvals: ['UGC', 'AICTE', 'NAAC A+', 'NBA', 'PCI', 'BCI', 'NCTE'],
    tagline: 'Education for Transformation.',
    description: 'Central India\'s premier private university spread across 75 acres in the smart city of Naya Raipur. Offers 70+ programs with focus on skill development, research, and industry-ready graduates.',
    about: `Kalinga University, Naya Raipur is a leading private university in Central India, established under Chhattisgarh Act. With a 75-acre Wi-Fi campus, it offers 70+ programs across Engineering, Management, Law, Pharmacy, Education, and Arts. The university focuses on skill-based education, research, and holistic development with NAAC A+ accreditation.`,
    highlights: {
      foundedIn: 2013,
      type: 'Private University',
      campusArea: '75 Acres',
      library: '55,000+ Books',
      eBooks: '3,50,000+ E-Books',
      eJournals: '15,000+ E-Journals',
      industryPartnerships: '250+ Industry Tie-ups',
      departments: 14,
      hostelCapacity: '4,000+ Students',
      distanceFromCity: '15 KM from Raipur Airport, 10 KM from Raipur Junction',
    },
    stats: {
      courses: 70,
      minFee: 22000,
      established: 2013,
      companiesVisited: 300,
      placementsOffered: 2200,
      highestPackage: '30 LPA',
    },
    courses: [
      { name: 'B.Tech', specialization: 'CSE/IT/ECE/Mechanical/Civil', level: 'UG', duration: '4 Years', feePerSemester: 45000, eligibility: '10+2 PCM, JEE/KUEE' },
      { name: 'B.Pharma', specialization: 'Pharmacy', level: 'UG', duration: '4 Years', feePerSemester: 38000, eligibility: '10+2 PCB/PCM' },
      { name: 'BBA', specialization: 'General/Analytics', level: 'UG', duration: '3 Years', feePerSemester: 22000, eligibility: '10+2 any stream' },
      { name: 'B.Ed', specialization: 'Education', level: 'UG', duration: '2 Years', feePerSemester: 18000, eligibility: 'Graduation 50%' },
      { name: 'LLB/BA LLB', specialization: 'Law', level: 'UG', duration: '3-5 Years', feePerSemester: 25000, eligibility: 'As per BCI' },
      { name: 'MBA', specialization: 'HR/Marketing/Finance', level: 'PG', duration: '2 Years', feePerSemester: 50000, eligibility: 'Graduation 50%, CAT/MAT' },
      { name: 'M.Tech', specialization: 'CSE/Structural/Thermal', level: 'PG', duration: '2 Years', feePerSemester: 40000, eligibility: 'B.Tech 55%, GATE' },
      { name: 'Ph.D.', specialization: 'All Disciplines', level: 'Doctorate', duration: '3-5 Years', feePerSemester: 30000, eligibility: 'Master\'s 55%' },
    ],
    placements: {
      companiesVisited: 300,
      placementsOffered: 2200,
      highestPackage: '30 LPA',
      avgPackage: '4.8 LPA',
      topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Capgemini', 'Accenture', 'L&T', 'HDFC Bank', 'ICICI Bank', 'Byju\'s', 'Amazon'],
      highlights: ['Central India\'s emerging placement hub', 'Skill development integrated in curriculum', 'Government project collaborations'],
    },
    rankings: [
      { body: 'NIRF', rank: 'Top 150 Universities', year: 2024 },
    ],
    scholarships: [
      { name: 'KUET Scholarship', description: 'Up to 50% fee waiver based on entrance test' },
      { name: 'Merit Scholarship', description: 'Based on academic performance' },
    ],
    whyChoose: [
      'Located in Smart City Naya Raipur',
      'NAAC A+ with multiple NBA programs',
      'Affordable fees with quality education',
      'Strong focus on skill development',
      'Government & industry research projects',
    ],
    contact: {
      address: 'Kotni, Naya Raipur, Chhattisgarh – 492101',
      phone: '+91-771-2470000',
      email: 'admissions@kalingauniversity.ac.in',
      website: 'www.kalingauniversity.ac.in',
    },
    hostelFees: [
      { type: '4 Seater', nonAC: '₹55,000 / annum', ac: '₹80,000 / annum' },
      { type: '3 Seater', nonAC: '₹70,000 / annum', ac: '₹1,00,000 / annum' },
      { type: '2 Seater', nonAC: '₹90,000 / annum', ac: '₹1,20,000 / annum' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    ],
  },
];

export function getCollegeBySlug(slug: string): College | undefined {
  return colleges.find(c => c.slug === slug);
}

export function getCollegesByState(state: string): College[] {
  return colleges.filter(c => c.state.toLowerCase() === state.toLowerCase());
}

export function searchColleges(query: string): College[] {
  const q = query.toLowerCase();
  return colleges.filter(c => 
    c.name.toLowerCase().includes(q) ||
    c.shortName.toLowerCase().includes(q) ||
    c.location.toLowerCase().includes(q) ||
    c.state.toLowerCase().includes(q) ||
    c.courses.some(course => course.name.toLowerCase().includes(q) || course.specialization.toLowerCase().includes(q))
  );
}

export const allStates = [...new Set(colleges.map(c => c.state))].sort();
export const allTypes = [...new Set(colleges.map(c => c.type))].sort();
