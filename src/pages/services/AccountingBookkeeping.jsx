import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileSpreadsheet, ArrowRight, CheckCircle2, ShieldCheck, ChevronDown } from 'lucide-react';
import SEO from '../../components/SEO';

export const AccountingBookkeeping = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => setOpenFaq(openFaq === idx ? null : idx);

  const faqs = [
    {
      q: "What software do you use for bookkeeping?",
      a: "We support major accounting platforms including Tally Prime, Zoho Books, QuickBooks, and Xero. We can also adapt to your customized in-house ERP systems."
    },
    {
      q: "Can you help set up our chart of accounts?",
      a: "Yes, we set up your general ledger structure, cost centers, and charts of accounts to match your business category and tax reporting requirements."
    }
  ];

  return (
    <>
      <SEO 
        title="Accounting & Bookkeeping Services" 
        description="Outsourced bookkeeping, trial balance preparation, bank reconciliation, and accounting setup in Ahmedabad by M A Ravjani & Co."
        path="/services/accounting-bookkeeping"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-4">Core Accounting</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-white mb-4">Accounting & Bookkeeping</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Professional ledger maintenance, bank reconciliation, and financial statement drafting to keep your business records clean and ready for audits.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder">
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Financial Ledger Management</h2>
              <p className="text-sm text-darktext leading-relaxed mb-4">
                Accurate record keeping is the bedrock of tax filing and strategic business decisions. Disorganized books lead to incorrect tax payments, double invoicing, and compliance penalties. We provide monthly or quarterly bookkeeping outsourcing tailored to your scale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Service Scope</h3>
                <ul className="space-y-2.5 text-xs text-darktext">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>General Ledger & Sub-ledger accounting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Bank & Credit Card Statement Reconciliations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Accounts Payable & Receivable tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Inventory tracking & depreciation calculations</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
                <h3 className="text-base font-bold font-serif text-navy mb-3">Major Platforms Supported</h3>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-royal">
                  <div className="p-2.5 bg-lightblue/40 rounded-lg text-center">Tally Prime</div>
                  <div className="p-2.5 bg-lightblue/40 rounded-lg text-center">Zoho Books</div>
                  <div className="p-2.5 bg-lightblue/40 rounded-lg text-center">QuickBooks</div>
                  <div className="p-2.5 bg-lightblue/40 rounded-lg text-center">Xero ERP</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-premium border border-customborder animate-fade-in">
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

            <p className="text-[10px] text-mutedtext border-t border-customborder pt-4">
              *Disclaimer: Professional bookkeeping does not constitute a certified statutory audit, which must be performed independently according to Companies Act guidelines.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-premium border border-customborder">
              <h3 className="text-base font-bold font-serif text-navy mb-3">Discuss Outsourcing</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold uppercase py-3 rounded-xl transition-all">
                Get a Bookkeeping Quote
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default AccountingBookkeeping;
