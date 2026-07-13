import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Star } from 'lucide-react';
import SEO from '../../components/SEO';
import { businessDetails } from '../../config/businessDetails';

export const Ahmedabad = () => {
  return (
    <>
      <SEO 
        title="Chartered Accountant (CA) Firm in Ahmedabad" 
        description="Looking for the best CA firm in Ahmedabad? M A Ravjani & Co. offers premium auditing, GST return compliance, and company registration support."
        path="/locations/ahmedabad"
      />
      <main className="bg-cream min-h-screen font-sans pb-12">
        <section className="bg-navy text-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-3">Headquarters</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-white">Chartered Accountant in Ahmedabad</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-2xl">
              Serving businesses, startups, and salaried individuals across Ahmedabad and Gujarat with tax consulting and auditing.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Details */}
          <div className="lg:col-span-8 space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            <div>
              <h2 className="text-xl font-bold font-serif text-navy mb-2">Our Ahmedabad Office</h2>
              <p className="text-xs text-darktext leading-relaxed mb-4">
                Conveniently located near University Panjarapole Road in Ahmedabad, our main office houses our audit specialists, tax practitioners, and secretarial compliance staff.
              </p>
              <div className="flex gap-2.5 items-start text-xs mb-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-mutedtext leading-relaxed">{businessDetails.contact.address}</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-navy mb-3">Services Provided Locally</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-mutedtext">
                <div className="p-3 bg-lightblue/40 rounded-xl">Company Registration in Ahmedabad</div>
                <div className="p-3 bg-lightblue/40 rounded-xl">GST Consultant services in Gujarat</div>
                <div className="p-3 bg-lightblue/40 rounded-xl">Statutory & Tax Audit audits</div>
                <div className="p-3 bg-lightblue/40 rounded-xl">Tax Scrutiny representation support</div>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-customborder shadow-premium space-y-4">
              <h3 className="text-sm font-bold text-navy mb-1">Office Details</h3>
              <div className="space-y-3 text-xs">
                <a href={businessDetails.contact.primaryPhoneLink} className="flex items-center gap-2 text-royal hover:underline font-semibold">
                  <Phone className="w-4 h-4 text-gold" />
                  <span>{businessDetails.contact.primaryPhone}</span>
                </a>
                <div className="flex items-center gap-2 text-slate-500 font-semibold">
                  <Clock className="w-4 h-4 text-gold" />
                  <span>{businessDetails.openingHours}</span>
                </div>
              </div>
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
export default Ahmedabad;
