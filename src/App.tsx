import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer, WhatsAppFloat, CallFloat } from './components/Footer';
import { QuoteProvider } from './components/Quote';
import { divisions } from './data/content';
import Home from './pages/Home';
import About from './pages/About';
import Industries from './pages/Industries';
import Careers from './pages/Careers';
import Partner from './pages/Partner';
import Contact from './pages/Contact';
import DivisionPage from './pages/DivisionPage';
import ServiceCentre from './pages/ServiceCentre';
import DigitalServicesOrder from './pages/DigitalServicesOrder';
import Portfolio from './pages/Portfolio';
import { Privacy, Terms, Refund } from './pages/Legal';
import CollegesListing from './pages/CollegesListing';
import CollegeDetail from './pages/CollegeDetail';
import StudyAbroad from './pages/StudyAbroad';
import StudyAbroadDetail from './pages/StudyAbroadDetail';
import EducationLoans from './pages/EducationLoans';
import EducationLoanDetail from './pages/EducationLoanDetail';
import Hostels from './pages/Hostels';
import HostelDetail from './pages/HostelDetail';
import MedicalTourism from './pages/MedicalTourism';

const seo: Record<string, string> = {
  education: 'Student services, technical & professional training and institution services — admissions assistance, programming, data, AI/ML, cloud training.',
  'digital-it': 'Website & app development, software, digital marketing, branding, AI automation and cloud services for businesses.',
  bpo: 'BPO & BPS: customer support, back office, HR support, education process outsourcing, e-commerce ops and MIS reporting.',
  professional: 'Resume/CV creation, business profiles, presentations, project reports and professional documentation services.',
  'medical-tourism': 'Medical Tourism Agency: end-to-end coordination for international patients coming to India for surgery and treatment — doctor consultations, quote comparison, medical visas, hospital admission, stay, airport transfers and post-surgery care.',
};

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return;
    }
    window.scrollTo({ top: 0 });
  }, [hash, pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isServiceOrderPage = pathname === '/digital-service-centre/services';

  return (
    <QuoteProvider>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/digital-service-centre" element={<ServiceCentre />} />
          <Route path="/digital-service-centre/services" element={<DigitalServicesOrder />} />
          <Route path="/digital-service-centre/login" element={<Navigate to="/digital-service-centre/services#order" replace />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund-policy" element={<Refund />} />
          <Route path="/education/colleges" element={<CollegesListing />} />
          <Route path="/education/colleges/:slug" element={<CollegeDetail />} />
          <Route path="/education/study-abroad" element={<StudyAbroad />} />
          <Route path="/education/study-abroad/:slug" element={<StudyAbroadDetail />} />
          <Route path="/education/education-loans" element={<EducationLoans />} />
          <Route path="/education/education-loans/:slug" element={<EducationLoanDetail />} />
          <Route path="/education/hostels" element={<Hostels />} />
          <Route path="/education/hostels/:slug" element={<HostelDetail />} />
          <Route path="/medical-tourism" element={<MedicalTourism />} />
          {divisions.filter((d) => d.id !== 'service-centre' && d.id !== 'medical-tourism').map((d) => (
            <Route key={d.id} path={d.path} element={<DivisionPage division={d} seoDesc={seo[d.id] ?? d.description} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      {!isServiceOrderPage && <CallFloat />}
      {!isServiceOrderPage && <WhatsAppFloat />}
    </QuoteProvider>
  );
}
