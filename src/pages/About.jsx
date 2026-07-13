import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Star, ShieldCheck, Award } from 'lucide-react';
import SEO from '../components/SEO';

export const About = () => {
  return (
    <>
      <SEO 
        title="About M A Ravjani & Co." 
        description="Learn more about M A Ravjani and Company, a premium Chartered Accountant & Business Advisory firm in Ahmedabad, Gujarat."
        path="/about"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Who We Are</span>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">About the Firm</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              Delivering professional financial advice with a structured, practical approach for startups and corporate clients.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            <div>
              <h2 className="text-2xl font-bold font-serif text-navy mb-4">Professional Advice With a Practical Approach</h2>
              <p className="text-xs text-darktext leading-relaxed mb-4 font-sans">
                M A Ravjani and Company is a premier Chartered Accountants and Business Advisory firm based in Ahmedabad, Gujarat. We support clients through the maze of modern Indian tax regimes, statutory audit expectations, and corporate registrar filings.
              </p>
              <p className="text-xs text-mutedtext leading-relaxed font-sans">
                Our philosophy balances compliance rigour with startup speed. Rather than offering generic accounting templates, we tailor tax structures, reconcile supplier logs, and organize books to withstand scrutiny.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-customborder rounded-xl space-y-2">
                <ShieldCheck className="w-6 h-6 text-royal" />
                <h4 className="font-serif text-sm font-bold text-navy">Clear Communication</h4>
                <p className="text-[11px] text-mutedtext">We explain tax sections and audit queries in plain, actionable language.</p>
              </div>
              <div className="p-4 border border-customborder rounded-xl space-y-2">
                <CheckCircle2 className="w-6 h-6 text-emerald" />
                <h4 className="font-serif text-sm font-bold text-navy">Timely Compliance</h4>
                <p className="text-[11px] text-mutedtext">Our calendar trackers ensure returns are filed before daily penalties trigger.</p>
              </div>
              <div className="p-4 border border-customborder rounded-xl space-y-2">
                <Award className="w-6 h-6 text-gold" />
                <h4 className="font-serif text-sm font-bold text-navy">Personalized Advice</h4>
                <p className="text-[11px] text-mutedtext">Every case is reviewed directly by qualified Chartered Accountants.</p>
              </div>
              <div className="p-4 border border-customborder rounded-xl space-y-2">
                <Star className="w-6 h-6 text-royal" />
                <h4 className="font-serif text-sm font-bold text-navy">Business Focused</h4>
                <p className="text-[11px] text-mutedtext">We align ledger bookkeeping to support fundraising and working capital logs.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium text-center space-y-4">
              <h3 className="font-serif text-lg font-bold text-navy">Get In Touch</h3>
              <p className="text-xs text-mutedtext">Need guidance regarding auditing or tax registration?</p>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-sm font-sans">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default About;
