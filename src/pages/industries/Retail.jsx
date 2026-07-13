import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';

export const Retail = () => {
  return (
    <>
      <SEO 
        title="CA Services for Retail & E-Commerce Businesses" 
        description="High-volume GSTR reconciliation, multi-channel payment audits, and inventory compliance in Ahmedabad by M A Ravjani & Co."
        path="/industries/retail"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Sectors We Support</span>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Retail & E-Commerce</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              High-volume sales reconciliations, multi-state GST registrations, and cost-of-goods-sold accounting.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h2 className="text-xl font-bold font-serif text-navy mb-3">Retail Accounting Challenges</h2>
              <p className="text-xs text-darktext leading-relaxed">
                E-commerce sellers face hundreds of transaction rows from Amazon, Shopify, or physical POS counters. Matching these against payment gateway credits and tracking input credit claims is highly labor-intensive. We establish structured routines to clean up this data.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Key Areas</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Multi-channel invoice reconciliations</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>GST reconciliation with Amazon/Flipkart statements</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Compliance Needs</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>GST E-invoicing mandate setups</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>State-wise principal place of business registrations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Enquire Retail</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Book Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Retail;
