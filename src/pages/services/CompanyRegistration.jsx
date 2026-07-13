import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, Rocket } from 'lucide-react';
import SEO from '../../components/SEO';

export const CompanyRegistration = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);

  const faqs = [
    {
      q: "What is SPICe+ Form?",
      a: "SPICe+ (Simplified Proforma for Incorporating Company Electronically Plus) is an integrated web form issued by the MCA to offer multiple services like Name Reservation, Incorporation, DIN allocation, PAN, TAN, EPFO, and ESIC registrations."
    },
    {
      q: "How many directors are needed for a Private Limited Company?",
      a: "A minimum of 2 directors and 2 shareholders (who can be the same people) are required. At least one director must be a resident of India."
    }
  ];

  return (
    <>
      <SEO 
        title="Company Registration Consultant" 
        description="Private Limited, LLP, One Person Company registration in Ahmedabad. Get complete MCA incorporation assistance and DSC/DIN setups by M A Ravjani & Co."
        path="/services/company-registration"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <span className="text-emerald font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-emerald/25 inline-block mb-4">Incorporation Services</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white mb-4">Company Registration</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Turn your business idea into a legal corporate entity. Complete registration support for Private Limited, LLP, OPC, and Partnership firms.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Incorporate Your Business Legally</h2>
              <p className="text-sm text-darktext leading-relaxed mb-4">
                Selecting the right business structure determines your personal liability, fundability, and tax rates. We help you choose between Private Limited, Limited Liability Partnership (LLP), OPC (One Person Company), or Proprietorship, managing all paperwork on the MCA (Ministry of Corporate Affairs) portal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Structures We Register</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Private Limited Company (Pvt Ltd)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Limited Liability Partnership (LLP)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>One Person Company (OPC)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Partnership Firms & Proprietorships</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Documents Generally Required</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>PAN and Aadhaar of proposed directors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Proof of address of registered business office</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Bank statements of directors (recent 2 months)</span>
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
              <h3 className="text-base font-bold font-serif text-navy mb-3">Register Company</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold uppercase py-3 rounded-xl transition-all">
                Book Incorporation Call
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default CompanyRegistration;
