import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Factory, Stethoscope, ShoppingBag, Users, Building } from 'lucide-react';
import SEO from '../../components/SEO';

const industryList = [
  { path: '/industries/startups', title: 'Startups & Ventures', icon: Rocket, desc: 'DPIIT certificates, seed round equity compliance, and unit economics calculations.' },
  { path: '/industries/sme', title: 'Small & Medium Businesses', icon: Users, desc: 'Tally setups, tax filing, GST audit response, and working capital optimization.' },
  { path: '/industries/professionals', title: 'Independent Professionals', icon: Building, desc: 'Presumptive taxation schemes, deduction optimization, and personal planning.' },
  { path: '/industries/retail', title: 'Retail & E-Commerce', icon: ShoppingBag, desc: 'High-volume GST reconciliation, inventory records, and payment gateway audit controls.' },
  { path: '/industries/healthcare', title: 'Healthcare & Doctors', icon: Stethoscope, desc: 'GST exemption audits, clinic ledger accounting, and multi-doctor payroll sheets.' },
  { path: '/industries/manufacturing', title: 'Manufacturing Companies', icon: Factory, desc: 'Cost accounting, input tax credit audits, depreciation logs, and factory compliance.' }
];

export const Industries = () => {
  return (
    <>
      <SEO 
        title="Industries Served | Chartered Accountant Ahmedabad" 
        description="Tailored accounting, audit, tax compliance, and financial consulting for startups, retail, manufacturing, healthcare, and SMEs in Gujarat."
        path="/industries"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 md:py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Sectors We Support</h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Every industry operates under distinct tax slabs, licensing codes, and compliance timelines. We supply specialized sector knowledge.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industryList.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-2xl border border-customborder shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-lightblue rounded-xl flex items-center justify-center text-royal">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-navy">{item.title}</h3>
                    <p className="text-xs text-mutedtext leading-relaxed font-sans">{item.desc}</p>
                  </div>
                  <div className="flex gap-4 pt-6 border-t border-customborder mt-6">
                    <Link 
                      to={item.path}
                      className="text-xs font-bold text-royal hover:underline flex items-center gap-1 font-sans"
                    >
                      <span>Explore Sector Guidelines</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
};
export default Industries;
