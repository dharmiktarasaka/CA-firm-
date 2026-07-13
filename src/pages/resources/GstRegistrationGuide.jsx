import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';

export const GstRegistrationGuide = () => {
  return (
    <>
      <SEO 
        title="GST Registration Process Guide" 
        description="Fictional tutorial guide outlining GST threshold limits, business location document checklists, and registration workflows."
        path="/resources/gst-registration-guide"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Fictional Educational Guide</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-white font-sans">GST Registration Process Guide</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              An overview explaining registration thresholds, mandatory files, and approval steps.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-3">1. Registration Thresholds</h2>
              <p className="text-xs text-darktext leading-relaxed">
                Generally, if your annual turnover exceeds ₹40 Lakhs (goods supply) or ₹20 Lakhs (service supply), registration is mandatory. E-commerce operators and businesses supplying across state borders must register regardless of turnover.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-3">2. Essential Documents Needed</h2>
              <ul className="space-y-2.5 text-xs text-mutedtext">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                  <span>Business address proof: Rent agreement, recent utility bill, and landlord NOC.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                  <span>Company codes: Entity PAN card, and Aadhaar card of promoters/partners.</span>
                </li>
              </ul>
            </div>
            
            <p className="text-[10px] text-mutedtext border-t border-customborder pt-4">
              *Disclaimer: This guide is a fictional illustration and does not constitute formal tax advice. Laws change periodically; consult with our CA team.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Get Registered?</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Apply for GSTIN
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default GstRegistrationGuide;
