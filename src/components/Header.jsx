import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, ChevronDown, Award, Star, Clock, 
  BookOpen, Calculator, FileText, ArrowRight, ShieldCheck 
} from 'lucide-react';
import { MessageSquareText } from 'lucide-react';
import { businessDetails } from '../config/businessDetails';

const serviceLinks = [
  { path: '/services/income-tax', label: 'Income Tax Services' },
  { path: '/services/gst', label: 'GST Services' },
  { path: '/services/audit-assurance', label: 'Audit & Assurance' },
  { path: '/services/accounting-bookkeeping', label: 'Accounting & Bookkeeping' },
  { path: '/services/company-registration', label: 'Company Registration' },
  { path: '/services/startup-advisory', label: 'Startup Advisory' },
  { path: '/services/business-compliance', label: 'Business Compliance' },
  { path: '/services/payroll', label: 'Payroll Services' },
  { path: '/services/financial-planning', label: 'Financial Planning' },
  { path: '/services/virtual-cfo', label: 'Virtual CFO Services' },
  { path: '/services/notice-response', label: 'Tax Notice Response' }
];

const industryLinks = [
  { path: '/industries/startups', label: 'Startups' },
  { path: '/industries/sme', label: 'SMEs / Small Businesses' },
  { path: '/industries/professionals', label: 'Professionals' },
  { path: '/industries/retail', label: 'Retail Businesses' },
  { path: '/industries/healthcare', label: 'Healthcare' },
  { path: '/industries/manufacturing', label: 'Manufacturing' }
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setIsOpen(false);
    setServicesMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileIndustriesOpen(false);
  }, [location]);

  return (
    <header className="w-full z-50 font-sans">
      {/* Top Notification/Rating Strip */}
      <div className="bg-navy text-cream py-2 px-4 text-xs font-medium border-b border-navy-light flex flex-wrap items-center justify-between gap-2 max-w-full">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span className="font-bold text-gold">{businessDetails.googleRating} Google Rating</span>
            <span className="opacity-70">({businessDetails.googleReviewsCount} Reviews)</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 opacity-80">
            <Clock className="w-3.5 h-3.5 text-gold" />
            <span>{businessDetails.openingHours}</span>
          </div>
          <div className="hidden lg:flex items-center gap-1.5 opacity-80">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald" />
            <span>WhatsApp Consultation Available</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={businessDetails.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald hover:text-emerald-light transition-colors text-[11px] font-bold"
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>Chat: {businessDetails.contact.whatsappDisplayNumber}</span>
          </a>
          <a
            href={businessDetails.contact.primaryPhoneLink}
            className="flex items-center gap-1 hover:text-gold transition-colors font-bold"
          >
            <Phone className="w-3 h-3 text-gold" />
            <span>Call: {businessDetails.contact.primaryPhone}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'sticky top-0 bg-white/95 backdrop-blur-md shadow-premium py-3' 
            : 'bg-white py-4 border-b border-customborder'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo Monogram */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-navy rounded-xl flex flex-col items-center justify-center border border-royal/20 shadow-md transition-all duration-300 group-hover:bg-royal">
              <span className="font-serif font-bold text-base md:text-lg text-gold leading-none">MAR</span>
              <span className="w-6 h-0.5 bg-cream/70 mt-1 scale-x-75 group-hover:scale-x-100 transition-all duration-300"></span>
            </div>
            <div>
              <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-navy block leading-none">
                {businessDetails.logoText}
              </span>
              <span className="text-[10px] md:text-[11px] font-semibold text-royal tracking-widest uppercase block mt-1">
                {businessDetails.taglineSecondary}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            <NavLink to="/" className={({ isActive }) => `text-sm font-semibold tracking-wide hover:text-royal transition-colors ${isActive ? 'text-royal border-b-2 border-royal pb-1' : 'text-navy'}`}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-sm font-semibold tracking-wide hover:text-royal transition-colors ${isActive ? 'text-royal border-b-2 border-royal pb-1' : 'text-navy'}`}>
              About
            </NavLink>

            {/* Services Mega Menu Toggle */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesMenuOpen(true)}
              onMouseLeave={() => setServicesMenuOpen(false)}
            >
              <button
                className={`text-sm font-semibold tracking-wide flex items-center gap-1 hover:text-royal transition-colors pb-1 ${
                  location.pathname.startsWith('/services') ? 'text-royal border-b-2 border-royal' : 'text-navy'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {servicesMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px] z-50"
                  >
                    <div className="bg-white border border-customborder rounded-2xl shadow-[0_12px_36px_rgba(20,33,61,0.12)] p-6 grid grid-cols-2 gap-4">
                      <div className="col-span-2 border-b border-customborder pb-3 mb-1">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-royal">Firm Practice Areas</h4>
                        <p className="text-[11px] text-mutedtext">Professional solutions tailored for businesses & individuals.</p>
                      </div>
                      {serviceLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className="flex items-center gap-2.5 p-2 rounded-xl text-navy hover:bg-lightblue/50 hover:text-royal transition-all text-xs font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                          <span>{link.label}</span>
                        </Link>
                      ))}
                      <div className="col-span-2 bg-lightblue/30 p-3 rounded-xl flex items-center justify-between mt-2">
                        <span className="text-[11px] font-semibold text-navy">Need detailed guidelines? Check our document lists</span>
                        <Link to="/resources/tax-calendar" className="text-xs text-royal font-bold hover:underline flex items-center gap-1">
                          <span>Tax Calendar</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industries Dropdown */}
            <div className="relative group pb-1">
              <NavLink 
                to="/industries" 
                className={({ isActive }) => `text-sm font-semibold tracking-wide flex items-center gap-1 hover:text-royal transition-colors ${
                  isActive ? 'text-royal border-b-2 border-royal pb-1' : 'text-navy pb-1'
                }`}
              >
                <span>Industries</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </NavLink>
              <div className="absolute left-0 top-full pt-2 w-56 z-50 hidden group-hover:block">
                <div className="bg-white border border-customborder rounded-xl shadow-premium py-2">
                  {industryLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-4 py-2.5 text-xs font-medium text-navy hover:bg-lightblue/50 hover:text-royal transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group pb-1">
              <NavLink 
                to="/resources" 
                className={({ isActive }) => `text-sm font-semibold tracking-wide flex items-center gap-1 hover:text-royal transition-colors ${
                  isActive ? 'text-royal border-b-2 border-royal pb-1' : 'text-navy pb-1'
                }`}
              >
                <span>Resources</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </NavLink>
              <div className="absolute left-0 top-full pt-2 w-56 z-50 hidden group-hover:block">
                <div className="bg-white border border-customborder rounded-xl shadow-premium py-2">
                  <Link to="/resources" className="block px-4 py-2.5 text-xs font-medium text-navy hover:bg-lightblue/50 hover:text-royal transition-colors">
                    Compliance Guides
                  </Link>
                  <Link to="/resources/tax-calendar" className="block px-4 py-2.5 text-xs font-medium text-navy hover:bg-lightblue/50 hover:text-royal transition-colors">
                    Tax Calendar
                  </Link>
                  <Link to="/case-studies" className="block px-4 py-2.5 text-xs font-medium text-navy hover:bg-lightblue/50 hover:text-royal transition-colors">
                    Case Studies
                  </Link>
                </div>
              </div>
            </div>

            {/* Portal/Demos Dropdown */}
            <div className="relative group pb-1 font-sans">
              <span className="text-sm font-semibold tracking-wide flex items-center gap-1 hover:text-royal transition-colors pb-1 cursor-pointer text-navy">
                <span>Demos</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </span>
              <div className="absolute left-0 top-full pt-2 w-48 z-50 hidden group-hover:block">
                <div className="bg-white border border-customborder rounded-xl shadow-premium py-2">
                  <Link to="/crm" className="block px-4 py-2.5 text-xs font-medium text-navy hover:bg-lightblue/50 hover:text-royal transition-colors">
                    CRM Portal
                  </Link>
                  <Link to="/dashboard" className="block px-4 py-2.5 text-xs font-medium text-navy hover:bg-lightblue/50 hover:text-royal transition-colors">
                    Business Dashboard
                  </Link>
                </div>
              </div>
            </div>

            <NavLink to="/contact" className={({ isActive }) => `text-sm font-semibold tracking-wide hover:text-royal transition-colors ${isActive ? 'text-royal border-b-2 border-royal pb-1' : 'text-navy'}`}>
              Contact
            </NavLink>
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/consultation"
              className="bg-navy hover:bg-royal text-white text-xs font-bold tracking-wide uppercase px-5 py-3 rounded-xl transition-all shadow-premium hover:shadow-premium-hover border border-transparent font-sans"
            >
              Book Consultation
            </Link>
          </div>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-navy hover:text-royal focus:outline-none p-1"
            aria-label="Toggle Mobile Menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            ></motion.div>

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-white z-50 shadow-2xl p-6 overflow-y-auto flex flex-col justify-between lg:hidden"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between pb-6 border-b border-customborder mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-navy rounded-lg flex items-center justify-center font-serif font-bold text-gold text-sm">
                      MAR
                    </div>
                    <span className="font-serif text-base font-bold text-navy">M A Ravjani & Co.</span>
                  </div>
                  <button onClick={() => setIsOpen(false)} aria-label="Close menu" className="text-slate-400 hover:text-navy">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Nav Links */}
                <div className="space-y-4">
                  <Link to="/" className="block text-base font-semibold text-navy hover:text-royal">
                    Home
                  </Link>
                  <Link to="/about" className="block text-base font-semibold text-navy hover:text-royal">
                    About the Firm
                  </Link>

                  {/* Expandable Services */}
                  <div>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="w-full flex items-center justify-between text-base font-semibold text-navy hover:text-royal py-1.5 focus:outline-none"
                    >
                      <span>Our Services</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileServicesOpen && (
                      <div className="pl-4 mt-2 space-y-2.5 border-l-2 border-slate-200">
                        {serviceLinks.map((link) => (
                          <Link
                            key={link.path}
                            to={link.path}
                            className="block text-xs font-semibold text-mutedtext hover:text-royal"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Expandable Industries */}
                  <div>
                    <button
                      onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
                      className="w-full flex items-center justify-between text-base font-semibold text-navy hover:text-royal py-1.5 focus:outline-none"
                    >
                      <span>Industries Served</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileIndustriesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileIndustriesOpen && (
                      <div className="pl-4 mt-2 space-y-2.5 border-l-2 border-slate-200">
                        {industryLinks.map((link) => (
                          <Link
                            key={link.path}
                            to={link.path}
                            className="block text-xs font-semibold text-mutedtext hover:text-royal"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link to="/case-studies" className="block text-base font-semibold text-navy hover:text-royal">
                    Case Studies
                  </Link>
                  <Link to="/resources/tax-calendar" className="block text-base font-semibold text-navy hover:text-royal">
                    Tax Calendar
                  </Link>
                  <Link to="/contact" className="block text-base font-semibold text-navy hover:text-royal">
                    Contact
                  </Link>
                </div>
              </div>

              {/* CTAs at drawer bottom */}
              <div className="mt-8 pt-6 border-t border-customborder space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/crm"
                    className="flex items-center justify-center p-2.5 border border-customborder rounded-xl text-xs font-semibold text-navy hover:bg-lightblue/30"
                  >
                    CRM Demo
                  </Link>
                  <Link
                    to="/dashboard"
                    className="flex items-center justify-center p-2.5 border border-customborder rounded-xl text-xs font-semibold text-navy hover:bg-lightblue/30"
                  >
                    Dashboard
                  </Link>
                </div>
                
                <Link
                  to="/consultation"
                  className="block w-full text-center bg-navy hover:bg-royal text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-colors font-sans"
                >
                  Book Consultation
                </Link>
                
                <div className="flex flex-col gap-2.5 text-xs text-mutedtext mt-2">
                  <a href={businessDetails.contact.primaryPhoneLink} className="flex items-center gap-2 hover:text-navy">
                    <Phone className="w-4 h-4 text-royal" />
                    <span>{businessDetails.contact.primaryPhone}</span>
                  </a>
                  <a href={businessDetails.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-navy">
                    <MessageSquareText className="w-4 h-4 text-emerald" />
                    <span>WhatsApp Chat Support</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Header;
