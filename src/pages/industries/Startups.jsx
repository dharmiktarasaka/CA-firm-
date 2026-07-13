import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO';

export const Startups = () => {
  return (
    <>
      <SEO 
        title="CA Services for Startups & Tech Ventures" 
        description="FDI filings, seed funding compliances, DPIIT startup registration, and monthly dashboard setups in Ahmedabad by M A Ravjani & Co."
        path="/industries/startups"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Sectors We Support</span>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Startups & Tech Ventures</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              Compliance support for funding rounds, DPIIT tax benefits, ESOP structuring, and scalable cloud accounting systems.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h2 className="text-xl font-bold font-serif text-navy mb-3">Common Financial Challenges</h2>
              <p className="text-xs text-darktext leading-relaxed">
                Startups operate under constraints like rapid cash burn, complex equity cap tables, and severe regulatory timelines. Missing RBI/FDI reporting deadlines during fundraises or incorrectly issuing shares can lead to massive compounding penalties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Startup Compliances</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>DPIIT Recognition & Section 80-IAC Tax Exemption</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0 mt-0.5" />
                    <span>RBI FC-GPR filing for foreign venture funding</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
                <h3 className="text-sm font-bold text-navy mb-2">Reporting Workflows</h3>
                <ul className="space-y-2 text-xs text-mutedtext">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Monthly Cash Burn & Runway calculations</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Cost-center budget tracking & MIS creation</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Case Reference</h3>
              <p className="text-xs text-mutedtext mb-4">
                We restructured the accounting workflow and cap table of an Ahmedabad-based logistics SaaS startup, setting up automatic bank feed reconciliations and ensuring timely FEMA reporting.
              </p>
              <Link to="/case-studies/startup-financial-setup" className="text-xs text-royal font-bold hover:underline flex items-center gap-1">
                <span>View Startup Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Advisory Enquiry</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Book Startup Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Startups;
