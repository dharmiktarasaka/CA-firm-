import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SEO from '../../components/SEO';
import { businessDetails } from '../../config/businessDetails';

export const Locations = () => {
  return (
    <>
      <SEO 
        title="Our Office Locations" 
        description="Find our Chartered Accountant office details in Ahmedabad, Panjarapole area. Map coordinates, hours, and contact details."
        path="/locations"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 text-center">
          <div className="max-w-4xl mx-auto px-4 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Our Offices</h1>
            <p className="text-slate-300 text-xs md:text-sm">
              We serve clients across Gujarat and India from our primary offices in Ahmedabad.
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ahmedabad Main */}
          <div className="bg-white p-6 rounded-2xl border border-customborder shadow-premium space-y-4">
            <MapPin className="w-8 h-8 text-royal" />
            <h3 className="font-serif text-xl font-bold text-navy">CA Firm in Ahmedabad</h3>
            <p className="text-xs text-mutedtext">Our main consultation office servicing startup incorporation, stat audits, and personal filing portfolios.</p>
            <div className="pt-4 border-t border-customborder">
              <Link to="/locations/ahmedabad" className="text-xs font-bold text-royal hover:underline">
                View Ahmedabad Office Details →
              </Link>
            </div>
          </div>

          {/* Panjarapole Sub */}
          <div className="bg-white p-6 rounded-2xl border border-customborder shadow-premium space-y-4">
            <MapPin className="w-8 h-8 text-royal" />
            <h3 className="font-serif text-xl font-bold text-navy">CA in Panjarapole</h3>
            <p className="text-xs text-mutedtext">Specialized litigation desk for answering GST scrutiny notices and income tax faceless assessments.</p>
            <div className="pt-4 border-t border-customborder">
              <Link to="/locations/panjarapole" className="text-xs font-bold text-royal hover:underline">
                View Panjarapole Desk Details →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Locations;
