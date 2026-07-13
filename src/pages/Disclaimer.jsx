import React from 'react';
import SEO from '../components/SEO';

export const Disclaimer = () => {
  return (
    <>
      <SEO 
        title="Professional Disclaimer" 
        description="Statutory ICAI regulatory disclaimers and guidelines verification notices for M A Ravjani & Co. Chartered Accountants."
        path="/disclaimer"
      />
      <main className="bg-cream min-h-screen font-sans py-16">
        <article className="max-w-3xl mx-auto px-4 bg-white p-8 md:p-12 rounded-2xl border border-customborder shadow-premium space-y-6">
          <h1 className="text-3xl font-bold font-serif text-navy">Professional Disclaimer</h1>
          <p className="text-xs text-mutedtext">ICAI Regulations Compliant</p>
          
          <div className="space-y-4 text-xs text-darktext leading-relaxed font-sans">
            <p>
              As per the guidelines issued by the Institute of Chartered Accountants of India (ICAI), Chartered Accountants are prohibited from soliciting work or advertising their services.
            </p>
            <p>
              The information on this website is for general informational purposes and does not constitute personalized tax, accounting, legal or financial advice. Rules, deadlines and compliance requirements change periodically. Consult a qualified professional for advice based on your circumstances.
            </p>
            <p>
              Do not upload confidential financial documents through this frontend demonstration.
            </p>
          </div>
        </article>
      </main>
    </>
  );
};
export default Disclaimer;
