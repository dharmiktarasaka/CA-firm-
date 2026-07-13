import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export const NotFound = () => {
  return (
    <>
      <SEO 
        title="Page Not Found" 
        description="The requested compliance path is not active. Navigate back to M A Ravjani & Co. homepage."
        path="/404"
      />
      <main className="bg-cream min-h-screen font-sans flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-customborder shadow-premium text-center space-y-6">
          <div className="w-16 h-16 bg-navy text-gold rounded-full flex items-center justify-center mx-auto border border-customborder shadow-inner">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-serif text-navy">Route Not Found</h1>
            <p className="text-xs text-mutedtext">The path you requested does not exist or has been relocated.</p>
          </div>
          <div className="flex flex-col gap-2.5 pt-4">
            <Link 
              to="/"
              className="w-full bg-navy hover:bg-royal text-white text-xs font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
            <Link 
              to="/services"
              className="w-full bg-lightblue hover:bg-lightblue-dark text-navy text-xs font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Explore CA Services</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};
export default NotFound;
