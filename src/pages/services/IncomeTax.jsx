import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, Shield, ArrowRight, CheckCircle2, AlertTriangle, 
  HelpCircle, ChevronDown, ListTodo, Wallet, Calendar 
} from 'lucide-react';
import SEO from '../../components/SEO';
import { businessDetails } from '../../config/businessDetails';

export const IncomeTax = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: "What is the deadline for filing individual income tax returns in India?",
      a: "For individuals and non-audit cases, the standard deadline is usually July 31 of the assessment year. For audit cases, it is September 30 or October 31. Please note these dates are subject to extension by the CBDT."
    },
    {
      q: "What is Form 26AS?",
      a: "Form 26AS is a consolidated tax statement issued by the Income Tax Department that shows details of TDS, TCS, advance tax paid, and high-value transactions associated with your PAN."
    },
    {
      q: "How can I check my tax refund status?",
      a: "You can track your refund status on the Income Tax e-filing portal or the NSDL website using your PAN and the relevant assessment year."
    }
  ];

  return (
    <>
      <SEO 
        title="Income Tax Services & Consulting" 
        description="Expert Income Tax return filing, advance tax planning, capital gains consulting, and tax notice assistance in Ahmedabad by M A Ravjani & Co."
        path="/services/income-tax"
      />
      
      <main className="bg-cream min-h-screen font-sans pb-12">
        {/* Service Hero */}
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block">Taxation Practice</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white leading-tight">
                Income Tax Filing & <br /><span className="text-gold">Strategic Planning</span>
              </h1>
              <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
                Ensure error-free compliance, optimize your tax structures, and resolve complicated capital gains or tax notice issues with experienced Chartered Accountants.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/consultation" className="bg-gold hover:bg-gold-light text-navy font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors">
                  Schedule Tax Review
                </Link>
                <a href={businessDetails.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-royal hover:bg-royal-light text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-royal-light transition-colors flex items-center gap-2">
                  WhatsApp Direct
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm text-center">
                <Wallet className="w-16 h-16 text-gold mx-auto mb-4" />
                <h3 className="font-serif text-lg font-bold text-white mb-2">Aggregate Google Rating</h3>
                <div className="flex justify-center text-gold mb-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lg">★</span>
                  ))}
                </div>
                <p className="text-xs text-slate-400">85+ Clients rated our response time and compliance execution with 5.0 stars.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Layout */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Info Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Definition */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Service Overview & Scope</h2>
              <p className="text-sm text-darktext leading-relaxed font-sans mb-4">
                Income tax compliance in India undergoes frequent revisions, making continuous tracking of updates essential for taxpayers. Our Income Tax Service provides a clear, structured compliance workflow, helping you manage everything from individual income declarations to corporate tax filing and assessment.
              </p>
              <p className="text-sm text-mutedtext leading-relaxed">
                Rather than treating filing as a seasonal task, we partner with our clients year-round to enable legitimate tax-saving investments, structured capital gain calculations, and proper deduction applications under old and new tax regimes.
              </p>
            </div>

            {/* Who it is for & Problems Solved */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-lg font-bold font-serif text-navy mb-3">Who This Service Is For</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Salaried Individuals with multiple form 16s or foreign income</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>High Net Worth Individuals (HNIs) with complex capital gains</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Partnership firms, LLPs, and Private Limited Companies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Freelancers, doctors, and independent professionals</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-lg font-bold font-serif text-navy mb-3">Common Problems Solved</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Double Taxation relief claims under DTAA</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Rectifications under section 154 for incorrect demands</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Disputes regarding TCS/TDS mismatches in Form 26AS</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Tax planning for sale of property/shares</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Service Process */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-6">Our Filing Process</h2>
              <div className="relative border-l-2 border-slate-200 pl-6 ml-4 space-y-8">
                <div className="relative">
                  <span className="absolute -left-[33px] bg-navy text-gold text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">1</span>
                  <h4 className="text-sm font-bold text-navy">Document Sharing</h4>
                  <p className="text-xs text-mutedtext mt-1">Submit your basic documents, income info, and Form 16/Bank sheets securely via our customized portal checklists.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[33px] bg-navy text-gold text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">2</span>
                  <h4 className="text-sm font-bold text-navy">Computation & Review</h4>
                  <p className="text-xs text-mutedtext mt-1">Our team calculates tax liability under different regimes, validates TDS mismatches, and shares the draft computations with you.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[33px] bg-navy text-gold text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">3</span>
                  <h4 className="text-sm font-bold text-navy">Filing & E-verification</h4>
                  <p className="text-xs text-mutedtext mt-1">Once approved by you, we e-file the ITR on the Government portal and help you complete the e-verification step securely.</p>
                </div>
              </div>
            </div>

            {/* Key Benefits */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Why Trust M A Ravjani & Co.</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="p-4 border border-customborder rounded-xl">
                  <h4 className="text-sm font-bold text-navy mb-1">ICAI Compliant Assurances</h4>
                  <p className="text-xs text-mutedtext">All returns are prepared and certified under strict Institute of Chartered Accountants of India codes.</p>
                </div>
                <div className="p-4 border border-customborder rounded-xl">
                  <h4 className="text-sm font-bold text-navy mb-1">Zero Hidden Calculations</h4>
                  <p className="text-xs text-mutedtext">We draft a clear, understandable spreadsheet of your capital gains, interest, and taxes before submitting anything.</p>
                </div>
              </div>
            </div>

            {/* Important Considerations Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-amber-800 mb-1">Important Compliance Considerations</h4>
                <p className="text-xs text-amber-755 leading-relaxed font-sans">
                  Failure to disclose all active bank accounts or high-value financial transactions can trigger automated system notices from the Income Tax e-campaign division. Always cross-check files against your AIS/TIS profile on the portal.
                </p>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-6">Service FAQs</h2>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-customborder pb-4 last:border-b-0">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between font-serif text-sm font-semibold text-navy text-left focus:outline-none"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === idx && (
                      <p className="mt-2.5 text-xs text-mutedtext leading-relaxed font-sans">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Disclaimer */}
            <div className="text-[10px] text-mutedtext border-t border-customborder pt-4">
              <p className="leading-relaxed">
                *Disclaimer: The information above is for general guidance. Exact income tax forms (ITR-1 to ITR-7) and schedules depend on the individual parameters of your income stream. Please consult with our CA team before filing.
              </p>
            </div>
          </div>

          {/* Right Sidebar Form / CTAs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
              <h3 className="text-base font-bold font-serif text-navy mb-1">Need Immediate Help?</h3>
              <p className="text-xs text-mutedtext mb-4">Request a consultation with our income tax specialists.</p>
              
              <Link
                to="/consultation"
                className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold tracking-wide uppercase py-3.5 rounded-xl transition-all shadow-sm font-sans mb-3"
              >
                Book Consultation
              </Link>
              <Link
                to="/resources/tax-calendar"
                className="w-full block text-center bg-lightblue hover:bg-lightblue-dark text-navy text-xs font-semibold py-3.5 rounded-xl transition-all font-sans"
              >
                View Tax Deadlines
              </Link>
            </div>

            <div className="bg-navy text-white p-6 rounded-2xl shadow-premium border border-royal/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#316b9e_1px,transparent_1px)] [background-size:12px_12px] opacity-15"></div>
              <div className="relative z-10 space-y-3">
                <h4 className="font-serif text-base font-bold text-gold">Checklist Ready?</h4>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  Ensure you have all documents assembled before our session. Use our free interactive tool to organize.
                </p>
                <Link to="/contact" className="text-xs font-semibold text-gold hover:underline flex items-center gap-1 mt-1 font-sans">
                  <span>Go to Document Checklist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
              <h4 className="font-serif text-sm font-bold text-navy mb-3">Related Services</h4>
              <ul className="space-y-3 text-xs font-semibold text-royal font-sans">
                <li>
                  <Link to="/services/gst" className="hover:underline flex items-center justify-between">
                    <span>GST Registration & Filing</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/services/notice-response" className="hover:underline flex items-center justify-between">
                    <span>Tax Notice Response</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/services/audit-assurance" className="hover:underline flex items-center justify-between">
                    <span>Statutory & Tax Audit</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default IncomeTax;
