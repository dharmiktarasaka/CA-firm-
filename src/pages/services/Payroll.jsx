import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import SEO from '../../components/SEO';

export const Payroll = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);

  const faqs = [
    {
      q: "What is PF and ESIC registration threshold?",
      a: "PF registration is mandatory for establishments with 20 or more employees. ESIC registration is mandatory for businesses with 10 or more employees earning under ₹21,000 monthly."
    },
    {
      q: "How do you handle TDS on salary?",
      a: "We calculate monthly salary tax deductions under Section 192 based on employee investment declarations and prepare Form 24Q quarterly returns."
    }
  ];

  return (
    <>
      <SEO 
        title="Payroll & PF Compliance Services" 
        description="Salary structuring, TDS on salary, PF/ESIC monthly returns, and Professional Tax compliance in Ahmedabad by M A Ravjani & Co."
        path="/services/payroll"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-4">Labour Law compliance</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white mb-4">Payroll & PF Compliance</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              End-to-end payroll processing, employee salary structures optimization, TDS withholding, and monthly PF/ESIC return filing.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Salary Structuring & Employee Deductions</h2>
              <p className="text-sm text-darktext leading-relaxed mb-4">
                Managing employee compensation requires adherence to statutory laws. Incorrect PF deductions, delayed ESIC filings, or incorrect Professional Tax declarations trigger inspections and penalties. Our payroll practice handles processing and statutory deductions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Statutory Deductions</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Provident Fund (PF) calculations & monthly returns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>ESIC calculations & portal uploads</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Professional Tax (PT) compliance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Form 24Q TDS filing on payroll</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Processing Scope</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Generating monthly Payslips for staff</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Employee Investment Declarations verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Structuring CTC components to optimize taxes</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-6">Service FAQs</h2>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-customborder pb-4 last:border-b-0">
                    <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between font-serif text-sm font-semibold text-navy text-left focus:outline-none">
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === idx && <p className="mt-2 text-xs text-mutedtext leading-relaxed font-sans">{faq.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
              <h3 className="text-base font-bold font-serif text-navy mb-3">Setup Payroll</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold uppercase py-3 rounded-xl transition-all">
                Discuss Payroll Support
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Payroll;
