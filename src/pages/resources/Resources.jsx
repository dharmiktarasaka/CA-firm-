import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO';

const resourcesList = [
  {
    path: '/resources/income-tax-guide',
    title: 'Income Tax Return Filing Guide',
    desc: 'Understanding old vs new tax regimes, claiming section 80C/80D deductions, and checking AIS details.'
  },
  {
    path: '/resources/gst-registration-guide',
    title: 'GST Registration Process Guidelines',
    desc: 'Eligibility parameters, business place documents required, and step-by-step verification processes.'
  },
  {
    path: '/resources/company-registration-guide',
    title: 'Company Registration Guide (Private Limited)',
    desc: 'How to incorporate a company on the MCA portal using SPICe+ and acquire DIN/DSC keys.'
  }
];

export const Resources = () => {
  return (
    <>
      <SEO 
        title="Tax Guidelines & Compliance Guides" 
        description="Free professional guides on GST registration, MCA company incorporation, and income tax filing guidelines by M A Ravjani & Co."
        path="/resources"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 md:py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Compliance Guides</h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Understand Indian tax and corporate laws. Read our simplified guides on registration and returns.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resourcesList.map((res, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-2xl border border-customborder shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 bg-lightblue rounded-lg flex items-center justify-center text-royal">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-navy">{res.title}</h3>
                <p className="text-xs text-mutedtext leading-relaxed font-sans">{res.desc}</p>
              </div>
              <div className="flex gap-4 pt-6 border-t border-customborder mt-6">
                <Link 
                  to={res.path}
                  className="text-xs font-bold text-royal hover:underline flex items-center gap-1 font-sans"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}

          {/* Compliance calendar link */}
          <div className="bg-navy text-white p-6 rounded-2xl border border-royal/20 shadow-premium flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-royal rounded-lg flex items-center justify-center text-gold">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">Tax & Compliance Calendar</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Review all monthly due dates for GSTR-1, GSTR-3B, TDS payments, and ROC annual returns in our interactive dashboard calendar.
              </p>
            </div>
            <div className="flex gap-4 pt-6 border-t border-navy-light mt-6">
              <Link 
                to="/resources/tax-calendar"
                className="text-xs font-bold text-gold hover:underline flex items-center gap-1 font-sans"
              >
                <span>View Compliance Calendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Resources;
