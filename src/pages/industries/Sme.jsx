import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO';

export const Sme = () => {
  return (
    <>
      <SEO 
        title="CA Services for Small & Medium Businesses (SMEs)" 
        description="Outsourced bookkeeping, statutory audit, income tax filing, and GST compliance for MSMEs and SMEs in Ahmedabad by M A Ravjani & Co."
        path="/industries/sme"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Sectors We Support</span>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Small & Medium Businesses (SMEs)</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              Compliance management, GST reconciliation, tax filing, and statutory audits tailored for growing businesses.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h2 className="text-xl font-bold font-serif text-navy mb-3">SME Financial Challenges</h2>
              <p className="text-xs text-darktext leading-relaxed">
                Small and medium enterprises often run with limited finance departments. Unreconciled accounts can cause major tax penalties and freeze working capital. We step in to set up clean ledgers and manage GST filings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Relevant Services</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Statutory Audits under Companies Act</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>GST Scrutiny notice response (ASMT-10)</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Workflow Solutions</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Monthly bank statements auto-reconciliation</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Working capital cash-flow optimization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Request Callback</h3>
              <Link to="/callback" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Request SME Callback
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Sme;
