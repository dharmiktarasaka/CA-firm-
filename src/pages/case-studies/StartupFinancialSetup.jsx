import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO';

export const StartupFinancialSetup = () => {
  return (
    <>
      <SEO 
        title="Startup Financial Setup Case Study" 
        description="Fictional case study of an early-stage SaaS startup structuring equity, completing DPIIT registration, and setting up cash runways."
        path="/case-studies/startup-financial-setup"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Fictional Demo Content</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-white">Startup Financial Setup & DPIIT Tax Holiday</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              An overview of how structured chart-of-accounts and corporate compliance setup supports venture fundraising rounds.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-2">The Challenge</h2>
              <p className="text-xs text-darktext leading-relaxed">
                An early-stage software venture required structuring their capitalization table and registering with the DPIIT to claim income-tax exemptions, while needing robust runway dashboard reports to present to investors.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-2">The Solution</h2>
              <p className="text-xs text-darktext leading-relaxed mb-4">
                We drafted their compliance frameworks, applied for the startup recognition, and deployed an automated cloud accounting system with custom cost-center metrics.
              </p>
              <div className="space-y-2 text-xs text-mutedtext">
                <div className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0" />
                  <span>Drafted SPICe+ forms for MCA incorporation.</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald flex-shrink-0" />
                  <span>Secured DPIIT recognition and filed Section 80-IAC tax exemption forms.</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-2">Outcomes</h2>
              <ul className="space-y-2 text-xs text-mutedtext">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald"></span>
                  <span>Successfully registered and secured government startup recognition.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald"></span>
                  <span>Implemented monthly cash-burn and runway calculations.</span>
                </li>
              </ul>
            </div>
            
            <p className="text-[10px] text-mutedtext border-t border-customborder pt-4">
              *Disclaimer: This case study is a fictional demonstration layout based on generalized compliance setups and does not represent real client records.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Startup Desk</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Book Startup Call
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default StartupFinancialSetup;
