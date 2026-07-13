import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import SEO from '../../components/SEO';

export const FinancialPlanning = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);

  const faqs = [
    {
      q: "What is corporate treasury advisory?",
      a: "Corporate treasury advisory involves optimizing a company's cash flow, managing debt and equity structures, and recommending safe short-term investment vehicles to yield returns on idle cash reserves."
    },
    {
      q: "How can personal financial planning help business owners?",
      a: "We help separate personal wealth from business liabilities, ensuring tax-efficient asset distribution, succession planning, and long-term retirement investments."
    }
  ];

  return (
    <>
      <SEO 
        title="Financial Planning & Wealth Advisory" 
        description="Corporate finance planning, capital structuring, tax-optimized wealth advisory in Ahmedabad by M A Ravjani & Co."
        path="/services/financial-planning"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-4">Advisory Practice</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white mb-4">Financial Planning</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Strategic capital budgeting, treasury optimization, tax-efficient investment advisory, and risk assessment for companies and high-net-worth individuals.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Strategic Wealth & Treasury Planning</h2>
              <p className="text-sm text-darktext leading-relaxed mb-4">
                Managing financial resources requires balancing risk and liquidity. Our advisory evaluates your debt covenants, working capital ratios, tax exposures, and capital structures to define healthy growth vectors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Corporate Finance</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Working capital budget planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Treasury cash allocation strategies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Debt-equity ratio evaluations</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Wealth & Succession</h3>
                <ul className="space-y-2 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Tax-sheltered individual planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Family trust setup & succession advisory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Capital gains tax minimization plans</span>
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
              <h3 className="text-base font-bold font-serif text-navy mb-3">Finance Review</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold uppercase py-3 rounded-xl transition-all">
                Book Planning Session
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default FinancialPlanning;
