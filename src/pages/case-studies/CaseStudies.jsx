import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO';

const casesList = [
  {
    path: '/case-studies/gst-compliance-improvement',
    title: 'Improving GST Compliance for a Growing Business',
    challenge: 'Delayed document submissions, mismatched ITC entries, and frequent scrutiny reminders.',
    outcomes: ['Faster document collation', 'Filing consistency at 100%', 'Lower audit dispute risks']
  },
  {
    path: '/case-studies/startup-financial-setup',
    title: 'Startup Financial Setup & FEMA Advisory',
    challenge: 'Unstructured cap table, missing RBI FDI filings, and lack of budgeting variance tools.',
    outcomes: ['DPIIT registration secured', 'FEMA reporting finalized', 'Monthly cash runway dashboard configured']
  }
];

export const CaseStudies = () => {
  return (
    <>
      <SEO 
        title="Compliance & Audit Case Studies" 
        description="Explore how M A Ravjani & Co. optimized GST compliance and startup financial reporting models for businesses in Gujarat."
        path="/case-studies"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 md:py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Case Study Library</h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Fictional demonstration layouts showcasing client case restructuring, audit reconciliations, and compliance setups.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {casesList.map((c, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-lightblue rounded-lg flex items-center justify-center text-royal">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy">{c.title}</h3>
                  <p className="text-xs text-mutedtext leading-relaxed font-sans">{c.challenge}</p>
                  
                  <div className="space-y-1.5 pt-2">
                    <h4 className="text-xs font-bold text-navy uppercase tracking-wider">Results Achieved:</h4>
                    {c.outcomes.map((o, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-darktext">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald"></span>
                        <span>{o}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-customborder mt-6">
                  <Link 
                    to={c.path}
                    className="text-xs font-bold text-royal hover:underline flex items-center gap-1 font-sans"
                  >
                    <span>View Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};
export default CaseStudies;
