import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';

export const Healthcare = () => {
  return (
    <>
      <SEO 
        title="CA Services for Doctors, Clinics & Healthcare Providers" 
        description="Healthcare GST exemption validations, clinical book audit, and payroll accounting for hospitals in Ahmedabad by M A Ravjani & Co."
        path="/industries/healthcare"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Sectors We Support</span>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Healthcare & Medical Practices</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              Specialized financial planning, clinic bookkeeping, hospital payroll management, and GST exemptions verification.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h2 className="text-xl font-bold font-serif text-navy mb-3">Healthcare Accounting Nuances</h2>
              <p className="text-xs text-darktext leading-relaxed">
                Medical consulting services are generally exempt from GST, but medicine sales (pharmacies), food supplies in inpatient rooms, and clinical diagnostics are taxable. Ensuring proper bifurcation prevents retrospective tax demands.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Hospital Operations</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Pharmacy stock audits & inventory controls</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>Visiting consultant doctor TDS payouts</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Relevant Solutions</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Clinical ledger auditing & tax declarations</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Form 3CD Tax Audit filings for gross receipts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Enquire Practice</h3>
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
export default Healthcare;
