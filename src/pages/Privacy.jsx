import React from 'react';
import SEO from '../components/SEO';

export const Privacy = () => {
  return (
    <>
      <SEO 
        title="Privacy Policy" 
        description="Privacy policy terms for M A Ravjani & Co. Chartered Accountants. Outlining how general enquiry forms and data collections are handled."
        path="/privacy"
      />
      <main className="bg-cream min-h-screen font-sans py-16">
        <article className="max-w-3xl mx-auto px-4 bg-white p-8 md:p-12 rounded-2xl border border-customborder shadow-premium space-y-6">
          <h1 className="text-3xl font-bold font-serif text-navy">Privacy Policy</h1>
          <p className="text-xs text-mutedtext">Last updated: July 2026</p>
          
          <div className="space-y-4 text-xs text-darktext leading-relaxed">
            <p>
              M A Ravjani & Co. operates this website as a general information portal. We are committed to protecting the privacy of our visitors and clients.
            </p>
            <h3 className="font-serif text-sm font-bold text-navy mt-4">1. Data Capture and Storage</h3>
            <p>
              Any details submitted through our contact sheets, consultation booking, or chatbot widget are processed locally inside your web browser (via LocalStorage) for demonstration purposes. We do not store or transmit confidential corporate balance sheets or PAN/GST records through this frontend interface.
            </p>
            <h3 className="font-serif text-sm font-bold text-navy mt-4">2. Cookies Policy</h3>
            <p>
              We use standard session cookies to verify route transitions and track overall visitor count parameters without gathering identifiable personal traits.
            </p>
          </div>
        </article>
      </main>
    </>
  );
};
export default Privacy;
