import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, AlertTriangle, ChevronDown } from 'lucide-react';
import SEO from '../../components/SEO';

export const NoticeResponse = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);

  const faqs = [
    {
      q: "What is an Income Tax Notice under Section 143(2)?",
      a: "A notice under Section 143(2) indicates that your return has been selected for detailed scrutiny by the assessing officer. It requires submitting proofs of deductions, bank records, and income streams."
    },
    {
      q: "How does the faceless assessment process work?",
      a: "Faceless assessment removes physical contact between the tax authority and the taxpayer. All replies, questionnaires, and orders are exchanged online via the income tax portal."
    }
  ];

  return (
    <>
      <SEO 
        title="Tax Notice Response Consultant" 
        description="Scrutiny notice drafting, Section 143(2)/148 response support, and GST DRC-01 notice advisory in Ahmedabad by M A Ravjani & Co."
        path="/services/notice-response"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-4">Tax Litigation Support</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white mb-4">Tax Notice Response</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Professional drafting, online submission, and faceless assessment representation for Income Tax and GST department notices.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Manage Scrutiny & Demands Proactively</h2>
              <p className="text-sm text-darktext leading-relaxed mb-4">
                Receiving a tax notice can be stressful, but it often requires simple clarification or document matching. Providing incomplete answers or ignoring notices can lead to ex-parte orders, massive interest penalties, and bank account attachments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Notices We Represent</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Income Tax Section 143(1) adjustments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Scrutiny Notice under Section 143(2)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Re-assessment notices under Section 148</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Defective Return Notice under Section 139(9)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">GST Notices</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Form ASMT-10 discrepancy scrutiny replies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Show Cause Notice DRC-01 and DRC-01A drafts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Reconciliation responses for GSTR-9 annual filing</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-amber-800 mb-1">Time-Bound Replying</h4>
                <p className="text-xs text-amber-755 leading-relaxed">
                  Tax notices contain strict cut-off dates (typically 15 to 30 days). If responses aren't logged on the portal, tax departments assume agreement with the demand, making appeal processes significantly harder. Act quickly.
                </p>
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
              <h3 className="text-base font-bold font-serif text-navy mb-3">Notice Desk</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold uppercase py-3 rounded-xl transition-all">
                Submit Notice Details
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default NoticeResponse;
