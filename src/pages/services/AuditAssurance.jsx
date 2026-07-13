import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileSpreadsheet, ShieldCheck, ArrowRight, CheckCircle2, AlertTriangle, ChevronDown } from 'lucide-react';
import SEO from '../../components/SEO';
import { businessDetails } from '../../config/businessDetails';

export const AuditAssurance = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: "What is a Statutory Audit?",
      a: "A statutory audit is a legally mandated review of the accuracy of a company's financial statements and records. Its purpose is to determine whether the company provides a true and fair view of its financial position as per the Companies Act, 2013."
    },
    {
      q: "Who requires a Tax Audit under Section 44AB?",
      a: "In India, a tax audit is mandatory for businesses with an annual turnover exceeding ₹10 Crore (for digital transactions, otherwise ₹1 Crore) and for professionals with gross receipts exceeding ₹50 Lakhs."
    },
    {
      q: "What is UDIN?",
      a: "UDIN (Unique Document Identification Number) is a unique number generated on the ICAI portal by Chartered Accountants for every certificate and audit report signed by them to prevent document forgery."
    }
  ];

  return (
    <>
      <SEO 
        title="Audit & Assurance Services" 
        description="Statutory audits, Tax audits under Section 44AB, internal controls review, and financial reporting verification in Ahmedabad by M A Ravjani & Co."
        path="/services/audit-assurance"
      />
      
      <main className="bg-cream min-h-screen font-sans pb-12">
        {/* Service Hero */}
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block">Assurance Practice</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white leading-tight">
                Statutory, Tax & <br /><span className="text-gold">Internal Audits</span>
              </h1>
              <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
                Ensure accuracy in financial reporting, verify internal control systems, maintain compliance with corporate laws, and draft robust audit assertions with UDIN integration.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/consultation" className="bg-gold hover:bg-gold-light text-navy font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors">
                  Request Audit Scope
                </Link>
                <a href={businessDetails.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-royal hover:bg-royal-light text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-royal-light transition-colors flex items-center gap-2">
                  Connect with Auditors
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm text-center">
                <FileSpreadsheet className="w-16 h-16 text-gold mx-auto mb-4" />
                <h3 className="font-serif text-lg font-bold text-white mb-2">UDIN Generation</h3>
                <p className="text-xs text-slate-400">All audit reports and certifications are signed and registered on the ICAI portal with unique tracking codes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Layout */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Statutory & Tax Audit Coverage</h2>
              <p className="text-sm text-darktext leading-relaxed font-sans mb-4">
                Audits are more than legal requirements; they represent a tool to evaluate the operational health and financial transparency of your organization. Under the Companies Act 2013 and Income Tax Act 1961, businesses of specific thresholds must audit books of accounts.
              </p>
              <p className="text-sm text-mutedtext leading-relaxed">
                M A Ravjani & Co. executes audits through rigorous transaction testing, balance sheet validations, internal control reviews, and checking conformity with accounting standards. We offer Statutory Audits, Tax Audits (Form 3CA/3CB and 3CD), Internal Audits, and specific Stock audits.
              </p>
            </div>

            {/* Scope details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-lg font-bold font-serif text-navy mb-3">Audits We Conduct</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Statutory Company Audits (under Companies Act)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Tax Audits under Section 44AB</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Internal and Management Audits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Stock & Debtor Audits for working capital limits</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-lg font-bold font-serif text-navy mb-3">Key Deliverables</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Independent Auditor's Report (True & Fair View statement)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Form 3CD Detailed Tax Disclosures</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Management Representation Letters</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>CARO (Companies Auditor's Report Order) assertions</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Audit Process */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-6">Our Structured Audit Process</h2>
              <div className="relative border-l-2 border-slate-200 pl-6 ml-4 space-y-8">
                <div className="relative">
                  <span className="absolute -left-[33px] bg-navy text-gold text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">1</span>
                  <h4 className="text-sm font-bold text-navy">Audit Planning & Risk Assessment</h4>
                  <p className="text-xs text-mutedtext mt-1">Understanding the business sector, key transaction cycles, and defining transaction materiality levels.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[33px] bg-navy text-gold text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">2</span>
                  <h4 className="text-sm font-bold text-navy">Substantive Testing & Verification</h4>
                  <p className="text-xs text-mutedtext mt-1">Verifying ledger entries, physical asset listings, bank balances, and compliance reconciliations (TDS, GST, PF).</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[33px] bg-navy text-gold text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">3</span>
                  <h4 className="text-sm font-bold text-navy">Drafting Reports & Signing with UDIN</h4>
                  <p className="text-xs text-mutedtext mt-1">Presenting audit findings to the board, drafting the auditor opinion, and verifying via UDIN on the government portal.</p>
                </div>
              </div>
            </div>

            {/* Alert */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-amber-800 mb-1">Audit Timelines & Penalties</h4>
                <p className="text-xs text-amber-755 leading-relaxed font-sans">
                  Delaying statutory or tax audits beyond September 30 or October 31 of the Assessment Year incurs significant penalties under Section 271B (0.5% of turnover up to ₹1.5 Lakhs) and disqualifies company directors. Maintain strict calendar schedules.
                </p>
              </div>
            </div>

            {/* FAQs */}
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
                *Disclaimer: Audit services are subject to strict standards on auditing (SAs) issued by ICAI. We do not provide absolute assurance, rather an independent opinion on the true and fair view of financials.
              </p>
            </div>
          </div>

          {/* Right Sidebar Form / CTAs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
              <h3 className="text-base font-bold font-serif text-navy mb-1">Audit Engagement</h3>
              <p className="text-xs text-mutedtext mb-4">Connect with lead auditors to draft an engagement letter.</p>
              <Link
                to="/consultation"
                className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold tracking-wide uppercase py-3.5 rounded-xl transition-all shadow-sm font-sans mb-3"
              >
                Discuss Audit Scope
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
              <h4 className="font-serif text-sm font-bold text-navy mb-3">Related Services</h4>
              <ul className="space-y-3 text-xs font-semibold text-royal font-sans">
                <li>
                  <Link to="/services/accounting-bookkeeping" className="hover:underline flex items-center justify-between">
                    <span>Accounting & Bookkeeping</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/services/gst" className="hover:underline flex items-center justify-between">
                    <span>GST Returns Support</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/services/virtual-cfo" className="hover:underline flex items-center justify-between">
                    <span>Virtual CFO Services</span>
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
export default AuditAssurance;
