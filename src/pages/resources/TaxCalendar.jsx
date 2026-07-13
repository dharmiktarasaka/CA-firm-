import React, { useState } from 'react';
import { Calendar as CalendarIcon, Info, Clock, AlertTriangle } from 'lucide-react';
import SEO from '../../components/SEO';

const complianceDates = [
  { day: "07", month: "Monthly", title: "TDS Payment", category: "TDS", desc: "TDS collected during the previous month must be paid to the government using Challan ITNS 281." },
  { day: "11", month: "Monthly", title: "GSTR-1 Filing", category: "GST", desc: "Filing GSTR-1 sales details for taxpayers with monthly filing options." },
  { day: "15", month: "Monthly", title: "PF & ESIC Payment", category: "Payroll", desc: "PF and ESIC contributions collected from employee salaries must be deposited." },
  { day: "20", month: "Monthly", title: "GSTR-3B Return", category: "GST", desc: "Filing GSTR-3B tax summary and making GST liability payment for the previous month." },
  { day: "15", month: "Jun/Sep/Dec/Mar", title: "Advance Tax Installments", category: "Income Tax", desc: "Pay quarterly advance tax installments (15%, 45%, 75%, 100% respectively)." },
  { day: "31", month: "July", title: "Individual ITR Filing", category: "Income Tax", desc: "Filing Income Tax Returns for individuals, freelancers, and non-audit cases." },
  { day: "30", month: "September", title: "Tax Audit ITR Filing", category: "Audit", desc: "Filing ITR and audit reports under Section 44AB for business audit cases." },
  { day: "31", month: "December", title: "GSTR-9 / 9C Annual Returns", category: "GST", desc: "Filing GST Annual Return (GSTR-9) and Reconciliation Statement (GSTR-9C)." }
];

export const TaxCalendar = () => {
  const [filterCat, setFilterCat] = useState('All');

  const categories = ['All', 'GST', 'Income Tax', 'TDS', 'Payroll', 'Audit'];

  const filteredDates = filterCat === 'All' 
    ? complianceDates 
    : complianceDates.filter(d => d.category === filterCat);

  return (
    <>
      <SEO 
        title="Tax & Compliance Calendar" 
        description="View corporate ROC, GST, TDS, and Income Tax deadlines for the current fiscal year. Stay ahead of Indian compliance due dates."
        path="/resources/tax-calendar"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Compliance Calendar</h1>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-xl mx-auto">
              Monitor key statutory dates for GST, Income Tax, TDS, and PF returns to prevent late penalty fees.
            </p>
          </div>
        </section>

        {/* Warning Indicator */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 font-sans leading-relaxed">
              <strong>Notice:</strong> This compliance calendar displays generalized statutory due dates. Actual dates are subject to extension or change by the CBIC/CBDT. Verify deadlines with our Chartered Accountants before submitting files.
            </p>
          </div>
        </div>

        {/* Filters */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all font-sans ${
                  filterCat === cat
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-white border border-customborder text-navy hover:bg-lightblue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Calendar Lists */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDates.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white p-5 rounded-2xl border border-customborder shadow-premium hover:shadow-premium-hover transition-all duration-300 flex items-start gap-4"
            >
              {/* Date Monogram */}
              <div className="w-14 h-14 bg-navy text-white rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-lg font-bold font-sans text-gold leading-none">{item.day}</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-300 mt-1">{item.month.slice(0, 3)}</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-lightblue px-2 py-0.5 rounded text-royal font-sans">{item.category}</span>
                </div>
                <h3 className="font-serif text-sm font-bold text-navy">{item.title}</h3>
                <p className="text-[11px] text-mutedtext leading-relaxed font-sans">{item.desc}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </>
  );
};
export default TaxCalendar;
