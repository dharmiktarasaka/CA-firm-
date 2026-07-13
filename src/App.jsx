import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout and Common Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { MobileBottomBar } from './components/MobileBottomBar';
import { LiveChatWidget } from './components/LiveChatWidget';
import { ScrollToTop } from './components/ScrollToTop';

// Core Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Team } from './pages/Team';
import { Contact } from './pages/Contact';
import { Consultation } from './pages/Consultation';
import { Callback } from './pages/Callback';
import { Privacy } from './pages/Privacy';
import { Disclaimer } from './pages/Disclaimer';
import { NotFound } from './pages/NotFound';

// Services Pages
import { Services } from './pages/services/Services';
import { IncomeTax } from './pages/services/IncomeTax';
import { Gst } from './pages/services/Gst';
import { AuditAssurance } from './pages/services/AuditAssurance';
import { AccountingBookkeeping } from './pages/services/AccountingBookkeeping';
import { CompanyRegistration } from './pages/services/CompanyRegistration';
import { StartupAdvisory } from './pages/services/StartupAdvisory';
import { BusinessCompliance } from './pages/services/BusinessCompliance';
import { Payroll } from './pages/services/Payroll';
import { FinancialPlanning } from './pages/services/FinancialPlanning';
import { VirtualCfo } from './pages/services/VirtualCfo';
import { NoticeResponse } from './pages/services/NoticeResponse';

// Industries Pages
import { Industries } from './pages/industries/Industries';
import { Startups } from './pages/industries/Startups';
import { Sme } from './pages/industries/Sme';
import { Professionals } from './pages/industries/Professionals';
import { Retail } from './pages/industries/Retail';
import { Healthcare } from './pages/industries/Healthcare';
import { Manufacturing } from './pages/industries/Manufacturing';

// Case Studies Pages
import { CaseStudies } from './pages/case-studies/CaseStudies';
import { GstComplianceImprovement } from './pages/case-studies/GstComplianceImprovement';
import { StartupFinancialSetup } from './pages/case-studies/StartupFinancialSetup';

// Resources Pages
import { Resources } from './pages/resources/Resources';
import { IncomeTaxGuide } from './pages/resources/IncomeTaxGuide';
import { GstRegistrationGuide } from './pages/resources/GstRegistrationGuide';
import { CompanyRegistrationGuide } from './pages/resources/CompanyRegistrationGuide';
import { TaxCalendar } from './pages/resources/TaxCalendar';

// Locations Pages
import { Locations } from './pages/locations/Locations';
import { Ahmedabad } from './pages/locations/Ahmedabad';
import { Panjarapole } from './pages/locations/Panjarapole';

// Practice Demos
import { CrmDemo } from './pages/crm/CrmDemo';
import { DashboardDemo } from './pages/dashboard/DashboardDemo';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-cream font-sans antialiased text-darktext selection:bg-gold/30 selection:text-navy">
        
        {/* Sticky Global Navigation */}
        <Header />

        {/* Core Content Routing */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            
            {/* Services */}
            <Route path="/services" element={<Services />} />
            <Route path="/services/income-tax" element={<IncomeTax />} />
            <Route path="/services/gst" element={<Gst />} />
            <Route path="/services/audit-assurance" element={<AuditAssurance />} />
            <Route path="/services/accounting-bookkeeping" element={<AccountingBookkeeping />} />
            <Route path="/services/company-registration" element={<CompanyRegistration />} />
            <Route path="/services/startup-advisory" element={<StartupAdvisory />} />
            <Route path="/services/business-compliance" element={<BusinessCompliance />} />
            <Route path="/services/payroll" element={<Payroll />} />
            <Route path="/services/financial-planning" element={<FinancialPlanning />} />
            <Route path="/services/virtual-cfo" element={<VirtualCfo />} />
            <Route path="/services/notice-response" element={<NoticeResponse />} />

            {/* Industries */}
            <Route path="/industries" element={<Industries />} />
            <Route path="/industries/startups" element={<Startups />} />
            <Route path="/industries/sme" element={<Sme />} />
            <Route path="/industries/professionals" element={<Professionals />} />
            <Route path="/industries/retail" element={<Retail />} />
            <Route path="/industries/healthcare" element={<Healthcare />} />
            <Route path="/industries/manufacturing" element={<Manufacturing />} />

            {/* Case Studies */}
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/gst-compliance-improvement" element={<GstComplianceImprovement />} />
            <Route path="/case-studies/startup-financial-setup" element={<StartupFinancialSetup />} />

            {/* Resources */}
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/income-tax-guide" element={<IncomeTaxGuide />} />
            <Route path="/resources/gst-registration-guide" element={<GstRegistrationGuide />} />
            <Route path="/resources/company-registration-guide" element={<CompanyRegistrationGuide />} />
            <Route path="/resources/tax-calendar" element={<TaxCalendar />} />

            {/* Locations */}
            <Route path="/locations" element={<Locations />} />
            <Route path="/locations/ahmedabad" element={<Ahmedabad />} />
            <Route path="/locations/panjarapole" element={<Panjarapole />} />

            {/* Contact & Consultation Actions */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/callback" element={<Callback />} />

            {/* Demos */}
            <Route path="/crm" element={<CrmDemo />} />
            <Route path="/dashboard" element={<DashboardDemo />} />

            {/* Policies */}
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/disclaimer" element={<Disclaimer />} />

            {/* Catch-all 404 */}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        {/* Global Footer */}
        <Footer />

        {/* Floating WhatsApp Action Trigger */}
        <WhatsAppButton />

        {/* Live Chat Demo Widget */}
        <LiveChatWidget />

        {/* Mobile Sticky Action Bar */}
        <MobileBottomBar />

      </div>
    </Router>
  );
}

export default App;
