import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';

export const Manufacturing = () => {
  return (
    <>
      <SEO 
        title="CA Services for Manufacturing & Factory Units" 
        description="Cost accounting, input tax credit verification, depreciation records, and factory compliance audits in Ahmedabad by M A Ravjani & Co."
        path="/industries/manufacturing"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Sectors We Support</span>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Manufacturing Companies</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              Factory compliance audits, depreciation registers, raw material cost tracking, and complex multi-state GST structures.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h2 className="text-xl font-bold font-serif text-navy mb-3">Manufacturing Financial Control</h2>
              <p className="text-xs text-darktext leading-relaxed">
                Industrial units manage complex raw material supply lines, machinery depreciation charts (both Income Tax Act and Companies Act methods), and high-value input tax credits (ITC). Proper ledger costing prevents inventory leaks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Cost & Asset Verification</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Fixed Asset registers maintenance & depreciation logs</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Raw material valuation verification (FIFO/weighted avg)</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Tax Compliance</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Filing returns for capital goods purchases</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>GSTR-9C reconciliation statements generation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Discuss Scope</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Request Factory Meeting
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Manufacturing;
