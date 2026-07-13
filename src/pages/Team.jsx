import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Mail, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { businessDetails } from '../config/businessDetails';

export const Team = () => {
  return (
    <>
      <SEO 
        title="Partners & Executive Team" 
        description="Meet the qualified Chartered Accountants and tax consultants at M A Ravjani & Co. based in Ahmedabad, Gujarat."
        path="/team"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Our Partners & Team</h1>
          <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-xl mx-auto">
            Experienced Chartered Accountants delivering precise auditing and corporate compliance services.
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Partner 1 */}
          <div className="bg-white p-6 rounded-2xl border border-customborder shadow-premium space-y-4 text-center">
            <div className="w-20 h-20 bg-lightblue rounded-full flex items-center justify-center mx-auto text-royal border border-customborder shadow-inner">
              <Users className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-navy">M A Ravjani, FCA</h3>
              <p className="text-[10px] uppercase font-bold text-gold tracking-widest font-sans">Founder & Senior Partner</p>
            </div>
            <p className="text-xs text-mutedtext leading-relaxed">
              With over a decade of practice in corporate taxation, statutory audits, and FEMA advisory, Mr. Ravjani oversees the firm's strategic audit and advisory portfolios.
            </p>
            <div className="flex justify-center gap-4 text-xs font-sans text-royal font-semibold pt-2">
              <a href={businessDetails.contact.emailLink} className="hover:underline">Email</a>
              <span>•</span>
              <a href={businessDetails.contact.primaryPhoneLink} className="hover:underline">Call Desk</a>
            </div>
          </div>

          {/* Associate Desk */}
          <div className="bg-white p-6 rounded-2xl border border-customborder shadow-premium space-y-4 text-center justify-between flex flex-col">
            <div className="space-y-4">
              <div className="w-20 h-20 bg-lightblue rounded-full flex items-center justify-center mx-auto text-royal border border-customborder shadow-inner">
                <Users className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-navy">Audit & Compliance Team</h3>
                <p className="text-[10px] uppercase font-bold text-gold tracking-widest font-sans">Associate Staff</p>
              </div>
              <p className="text-xs text-mutedtext leading-relaxed">
                Our support team consists of qualified semi-senior assistants, article assistants, and payroll specialists managing monthly GSTR Matching and ROC KYC submissions.
              </p>
            </div>
            <div className="pt-4 border-t border-customborder mt-4">
              <Link to="/consultation" className="text-xs font-bold text-royal hover:underline font-sans">
                Book Consultation with Partners →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Team;
