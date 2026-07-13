import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';

export const CompanyRegistrationGuide = () => {
  return (
    <>
      <SEO 
        title="Company Registration Guide (Pvt Ltd)" 
        description="Fictional tutorial guide outlining SPICe+ MCA application steps, digital signature setup, and registered office proof mandates."
        path="/resources/company-registration-guide"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Fictional Educational Guide</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-white font-sans">Company Registration Guide</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              An overview explaining MCA incorporation steps, DSC requirements, and timelines.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-3">1. Acquiring DSC and DIN</h2>
              <p className="text-xs text-darktext leading-relaxed">
                Before submitting names to the MCA, all proposed directors must acquire a Digital Signature Certificate (DSC) and Director Identification Number (DIN) keys. These are mandatory to e-sign incorporation forms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-3">2. Incorporating via SPICe+ Form</h2>
              <p className="text-xs text-darktext leading-relaxed">
                The SPICe+ web portal integrates Name Reservation, incorporation drafting, PAN/TAN application, and statutory social security registrations (EPFO/ESIC) in one submission run.
              </p>
            </div>
            
            <p className="text-[10px] text-mutedtext border-t border-customborder pt-4">
              *Disclaimer: This guide is a fictional illustration and does not constitute formal corporate advisory. Laws change periodically; consult with our CA team.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium">
              <h3 className="text-sm font-bold text-navy mb-3">Start Incorporating?</h3>
              <Link to="/consultation" className="w-full block text-center bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-lg">
                Incorporate Company
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default CompanyRegistrationGuide;
