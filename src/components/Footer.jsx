import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Star, MessageSquare } from 'lucide-react';
import { businessDetails } from '../config/businessDetails';

export const Footer = () => {
  return (
    <footer className="bg-navy text-slate-300 font-sans border-t border-navy-light pt-16 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* About Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-royal rounded-xl flex items-center justify-center border border-royal/30">
              <span className="font-serif font-bold text-base text-gold leading-none">MAR</span>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white leading-none">{businessDetails.logoText}</h3>
              <span className="text-[10px] font-semibold text-gold uppercase tracking-wider block mt-1">{businessDetails.taglineSecondary}</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            A premium Chartered Accountant and Business Advisory Firm based in Ahmedabad, Gujarat. Committed to delivering clear tax guidance, precise audits, and structured growth compliance for startups and corporates.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-xs text-white font-bold">{businessDetails.googleRating} out of 5</span>
            <span className="text-[11px] text-slate-400">({businessDetails.googleReviewsCount} Reviews)</span>
          </div>
        </div>

        {/* Practice Areas / Services */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-navy-light pb-2">Practice Areas</h4>
          <ul className="space-y-2.5 text-xs font-sans">
            <li>
              <Link to="/services/income-tax" className="hover:text-gold hover:underline transition-all">Income Tax Consultant</Link>
            </li>
            <li>
              <Link to="/services/gst" className="hover:text-gold hover:underline transition-all">GST Compliance Support</Link>
            </li>
            <li>
              <Link to="/services/audit-assurance" className="hover:text-gold hover:underline transition-all">Audit & Financial Assurance</Link>
            </li>
            <li>
              <Link to="/services/company-registration" className="hover:text-gold hover:underline transition-all">Company Registration</Link>
            </li>
            <li>
              <Link to="/services/startup-advisory" className="hover:text-gold hover:underline transition-all">Startup Business CA</Link>
            </li>
            <li>
              <Link to="/services/virtual-cfo" className="hover:text-gold hover:underline transition-all">Virtual CFO Services</Link>
            </li>
          </ul>
        </div>

        {/* Resources & Quick Links */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-navy-light pb-2">Quick Navigation</h4>
          <ul className="space-y-2.5 text-xs font-sans">
            <li>
              <Link to="/about" className="hover:text-gold hover:underline transition-all">About the Firm</Link>
            </li>
            <li>
              <Link to="/team" className="hover:text-gold hover:underline transition-all">Partners & Team</Link>
            </li>
            <li>
              <Link to="/industries" className="hover:text-gold hover:underline transition-all">Industries Served</Link>
            </li>
            <li>
              <Link to="/resources/tax-calendar" className="hover:text-gold hover:underline transition-all">Compliance Calendar</Link>
            </li>
            <li>
              <Link to="/case-studies" className="hover:text-gold hover:underline transition-all">Case Study Portals</Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-gold hover:underline transition-all">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/disclaimer" className="hover:text-gold hover:underline transition-all">Professional Disclaimer</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info and Map */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider border-b border-navy-light pb-2">Office Headquarters</h4>
          <div className="space-y-3 text-xs font-sans">
            <div className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed text-slate-400">{businessDetails.contact.address}</span>
            </div>
            <div className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-gold flex-shrink-0" />
              <div className="flex flex-col">
                <a href={businessDetails.contact.primaryPhoneLink} className="hover:text-gold transition-colors">{businessDetails.contact.primaryPhone}</a>
                <a href={businessDetails.contact.alternatePhoneLink} className="hover:text-gold transition-colors">{businessDetails.contact.alternatePhone}</a>
              </div>
            </div>
            <div className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-gold flex-shrink-0" />
              <a href={businessDetails.contact.emailLink} className="hover:text-gold transition-colors text-slate-400">{businessDetails.contact.email}</a>
            </div>
            <div className="flex gap-2.5 items-center">
              <Clock className="w-4 h-4 text-gold flex-shrink-0" />
              <span className="text-slate-400">{businessDetails.openingHours}</span>
            </div>
          </div>
          
          {/* Mini Inline Google Map */}
          <div className="w-full h-24 rounded-lg overflow-hidden border border-navy-light shadow-inner mt-2">
            <iframe
              src={businessDetails.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location map"
            ></iframe>
          </div>
        </div>

      </div>

      {/* Footer Bottom Strip */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-6 border-t border-navy-light text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-slate-400">
        <div>
          <p>© 2026 All Rights Reserved by Tarasaka Digital Solutions.</p>
          <p className="mt-1 text-[10px] opacity-75">Developed by Tarasaka Digital Solutions.</p>
        </div>
        <div className="flex gap-6 text-[10px] select-none text-slate-500">
          <span>ICAI Regulatory Disclaimer Compliant</span>
          <span>•</span>
          <span>Ahmedabad Jurisdiction</span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
