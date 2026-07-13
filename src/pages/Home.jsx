import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, ShieldCheck, BarChart3, Database, Building2, 
  Rocket, Briefcase, Wallet, Users, LayoutDashboard, ArrowRight, 
  Star, ChevronDown, CheckCircle2, Calendar, MessageSquare, Phone 
} from 'lucide-react';
import { businessDetails } from '../config/businessDetails';
import SEO from '../components/SEO';
import DocumentChecklist from '../components/DocumentChecklist';

const faqList = [
  { q: "What services does a Chartered Accountant provide?", a: "Chartered Accountants provide audits of financial statements, prepare tax calculations, manage GST filings, represent clients in scrutiny assessments, and advise on corporate structuring." },
  { q: "Can you help with income-tax return filing?", a: "Yes, we file returns for individuals, freelancers, partnerships, LLPs, and companies, ensuring proper claiming of exemptions and deductions under old/new tax regimes." },
  { q: "Do you provide GST registration and return support?", a: "Yes, we handle GSTIN registration, GSTR-1 sales filing, GSTR-3B tax offset filing, input tax credit reconciliations, and responses to ASMT scrutiny notices." },
  { q: "Can you help with company registration?", a: "Yes, we manage DSC, DIN, name approvals, SPICe+ MCA application submissions, and drafting MoA/AoA for Private Limited and LLP entities." },
  { q: "Do you provide accounting services for startups?", a: "Yes, we offer accounting setups, monthly payroll processing, funding round compliances (FDI/FEMA), and Virtual CFO cash flow reporting." },
  { q: "What documents are required for tax filing?", a: "Generally, PAN card, Aadhaar card, Form 16, bank statements for 12 months, Form 26AS details, and deduction proofs (PPF, insurance certificates)." },
  { q: "Can you assist with tax notices?", a: "Yes, we draft responses and represent clients before income tax and GST departments for scrutiny assessments, defective filings, and demands." },
  { q: "Do you provide audit services?", a: "Yes, we perform statutory audits under the Companies Act, tax audits under Sec 44AB, and stock/debtor audits for banks." },
  { q: "What is a Virtual CFO service?", a: "It provides access to senior financial leadership (runway budgeting, metrics setups, board presentations) on an outsourced, part-time basis." },
  { q: "How can I book a consultation?", a: "You can use our online Booking form to request a slot, call our primary numbers directly, or click the WhatsApp float." },
  { q: "Where is the office located?", a: "Our office is in Addor Aspire, Panjarapole area, Ahmedabad, opposite the Gulbai Tekra BRTS Bus Stop." },
  { q: "Are consultations confidential?", a: "Yes, all consultations and documents are handled with strict professional confidentiality as per ICAI ethical codes." }
];

const reviews = [
  { text: "200% satisfied with their work. Excellent service and most importantly punctuality and quick response.", author: "Google Reviewer" },
  { text: "On-time and quality services.", author: "Google Reviewer" },
  { text: "Very prompt, knowledgeable and flexible approach. Highly recommended.", author: "Google Reviewer" }
];

const RepellingDot = ({ className, style }) => {
  const dotRef = React.useRef(null);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (!dotRef.current) return;
      const rect = dotRef.current.getBoundingClientRect();
      const dotCenterX = rect.left + rect.width / 2;
      const dotCenterY = rect.top + rect.height / 2;
      
      const dx = dotCenterX - e.clientX;
      const dy = dotCenterY - e.clientY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Repel threshold: 220px
      if (distance < 220) {
        const force = (220 - distance) / 220; // 0 to 1
        // Repel vector: pushes dot away from mouse
        const repelX = (dx / (distance || 1)) * force * 140; // push up to 140px
        const repelY = (dy / (distance || 1)) * force * 140;
        setOffset({ x: repelX, y: repelY });
      } else {
        setOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  return (
    <motion.div
      ref={dotRef}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 50, damping: 18 }}
      className={`absolute rounded-full filter blur-3xl opacity-15 pointer-events-none ${className}`}
      style={style}
    />
  );
};

export const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeReview, setActiveReview] = useState(0);
  const [heroForm, setHeroForm] = useState({ name: '', phone: '', service: 'General Business Consultation' });
  const [heroFormSubmitted, setHeroFormSubmitted] = useState(false);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleHeroFormSubmit = (e) => {
    e.preventDefault();
    if (!heroForm.name || !heroForm.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }
    const newLead = {
      ...heroForm,
      id: `lead_${Date.now().toString().slice(-5)}`,
      source: 'Hero Callback Card',
      status: 'New Enquiry',
      createdDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      notes: 'Quick callback requested from Homepage Hero.'
    };
    try {
      const existing = JSON.parse(localStorage.getItem('mar_crm_leads')) || [];
      localStorage.setItem('mar_crm_leads', JSON.stringify([newLead, ...existing]));
      window.dispatchEvent(new Event('leadsUpdated'));
    } catch (e) {
      console.error(e);
    }
    setHeroFormSubmitted(true);
  };

  return (
    <>
      <SEO 
        title="Clear Financial Guidance | Chartered Accountants Ahmedabad" 
        description="M A Ravjani and Company is a premier CA and Business Advisory firm in Ahmedabad. Expert GST, statutory audit, income tax filing, and CFO consulting."
        path="/"
      />

      <main className="bg-cream font-sans pb-12">
        {/* Premium Hero Section */}
        <section className="bg-navy text-white py-16 md:py-24 relative overflow-hidden">
          {/* Repelling dots */}
          <RepellingDot className="bg-white w-64 h-64 top-10 left-10" />
          <RepellingDot className="bg-lightblue w-80 h-80 top-32 right-12" />
          <RepellingDot className="bg-gold w-48 h-48 bottom-8 left-[35%]" />

          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block">
                Ahmedabad-Based CA Firm
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight text-white">
                Clear Financial Guidance.<br />
                <span className="text-gold">Confident Business Decisions.</span>
              </h1>
              <p className="text-slate-300 text-sm md:text-base max-w-xl leading-relaxed">
                Professional accounting, taxation, audit and business advisory services designed for individuals, startups and growing businesses in Gujarat.
              </p>
              
              {/* Trust Points */}
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-300 pt-2">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-gold text-gold" />
                  <span>5.0 Rated (85+ Google Reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald" />
                  <span>Prompt Professional Support</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/consultation" className="bg-gold hover:bg-gold-light text-navy font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors">
                  Book a Consultation
                </Link>
                <Link to="/services" className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-all">
                  Explore Our Services
                </Link>
              </div>
            </div>

            {/* Right Callback Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-navy p-6 md:p-8 rounded-2xl shadow-2xl border border-customborder">
                <h3 className="font-serif text-lg font-bold text-navy mb-1">Request a Callback</h3>
                <p className="text-xs text-mutedtext mb-4">Leave your details and our team will contact you.</p>

                {heroFormSubmitted ? (
                  <div className="bg-emerald/10 border border-emerald/30 p-4 rounded-xl text-center space-y-2">
                    <h4 className="font-serif font-bold text-emerald-dark">Request Submitted!</h4>
                    <p className="text-[11px] text-navy">An associate will call you back shortly. Check the CRM Demo page to see your lead.</p>
                  </div>
                ) : (
                  <form onSubmit={handleHeroFormSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        value={heroForm.name}
                        onChange={e => setHeroForm({...heroForm, name: e.target.value})}
                        className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={heroForm.phone}
                        onChange={e => setHeroForm({...heroForm, phone: e.target.value})}
                        className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <select
                        value={heroForm.service}
                        onChange={e => setHeroForm({...heroForm, service: e.target.value})}
                        className="w-full text-xs p-3 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                      >
                        <option>Income Tax Filing & Planning</option>
                        <option>GST Compliance Support</option>
                        <option>Statutory & Tax Audit</option>
                        <option>Company Registration</option>
                        <option>General Business Consultation</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-navy hover:bg-royal text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm font-sans"
                    >
                      Request Callback
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* Trust Strip */}
        <section className="bg-white border-y border-customborder py-6">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="flex justify-center items-center text-gold mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-navy">5.0 Google Rating</span>
            </div>
            <div>
              <p className="text-base font-bold text-navy mb-0.5">85+ Reviews</p>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Client Feedback</span>
            </div>
            <div>
              <p className="text-base font-bold text-navy mb-0.5">Prompt Responses</p>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Quick Callbacks</span>
            </div>
            <div>
              <p className="text-base font-bold text-navy mb-0.5">Flexible Approach</p>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Tailored Solns</span>
            </div>
          </div>
        </section>

        {/* About Summary */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden border border-customborder shadow-premium h-[420px]">
            <img 
              src="/ca_consultation.png" 
              alt="Chartered accountant consulting with a business client" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="space-y-6">
            <span className="text-royal font-bold text-xs uppercase tracking-widest bg-lightblue px-3.5 py-1.5 rounded-full inline-block">Firm Mandate</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-navy">Professional Advice With a Practical Approach</h2>
            <p className="text-xs text-mutedtext leading-relaxed font-sans">
              M A Ravjani and Company bridges regulatory constraints and entrepreneurial growth. We help individuals navigate income declaration schemes, structure early-stage cap tables for startups, and maintain statutory audit registers for growing corporate entities in Ahmedabad.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-navy font-sans">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald" /> Clear Communication</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald" /> Timely Compliance</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald" /> Personalized Advice</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald" /> Business-Focused</div>
            </div>
            <div className="pt-2">
              <Link to="/about" className="bg-navy hover:bg-royal text-white text-xs font-bold tracking-wider uppercase px-6 py-3.5 rounded-xl transition-colors inline-block font-sans shadow-sm">
                Learn More About the Firm
              </Link>
            </div>
          </div>
        </section>

        {/* Document Checklist Tool Section */}
        <section className="bg-white border-y border-customborder py-16">
          <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <span className="text-royal font-bold text-xs uppercase tracking-widest bg-lightblue px-3.5 py-1.5 rounded-full inline-block">Interactive Tool</span>
              <h2 className="text-3xl font-bold font-serif text-navy">Interactive Document Checklist</h2>
              <p className="text-xs text-mutedtext font-sans">Select your service below to view required filing documents immediately. Mark them off, download, or share via WhatsApp.</p>
            </div>
            <div className="mt-8">
              <DocumentChecklist />
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="bg-white border-y border-customborder py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
              <span className="text-royal font-bold text-xs uppercase tracking-widest bg-lightblue px-3.5 py-1.5 rounded-full inline-block">Our Focus Areas</span>
              <h2 className="text-3xl font-bold font-serif text-navy">Chartered Accountant & Compliance Services</h2>
              <p className="text-xs text-mutedtext font-sans">Comprehensive regulatory and tax solutions structured by certified practitioners.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { path: "/services/income-tax", title: "Income Tax filing", desc: "Form preparations, tax declarations, and capital gains advisory.", icon: FileText },
                { path: "/services/gst", title: "GST compliance", desc: "Return filing (GSTR-1/3B), and supplier reconciliations.", icon: Database },
                { path: "/services/audit-assurance", title: "Audit & Assurance", desc: "Statutory audits under Companies Act and Section 44AB audits.", icon: BarChart3 },
                { path: "/services/company-registration", title: "Company registration", desc: "SPICe+ MCA name applications, DSC/DIN, and incorporation.", icon: Building2 },
                { path: "/services/startup-advisory", title: "Startup Advisory", desc: "DPIIT startup certifications, and seed round compliances.", icon: Rocket },
                { path: "/services/virtual-cfo", title: "Virtual CFO", desc: "Part-time financial directors, cash runways, and MIS.", icon: Wallet }
              ].map((s, idx) => {
                const IconComp = s.icon;
                return (
                  <div key={idx} className="bg-cream p-5 rounded-2xl border border-customborder shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all duration-300">
                    <div className="space-y-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-royal border border-customborder">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-sm font-bold text-navy">{s.title}</h3>
                      <p className="text-[11px] text-mutedtext leading-relaxed font-sans">{s.desc}</p>
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-customborder mt-4">
                      <Link to={s.path} className="text-xs font-bold text-royal hover:underline flex items-center gap-1 font-sans">Learn More →</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <h2 className="text-3xl font-bold font-serif text-navy">Working Process</h2>
            <p className="text-xs text-mutedtext font-sans">Transparent, step-by-step engagement paths ensuring clarity.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center">
            {[
              { num: "01", title: "Initial Discussion", desc: "Meeting to define compliance requirements and calendar deadlines." },
              { num: "02", title: "Document Review", desc: "Detailed checking of tax files, ledgers, and bank statements." },
              { num: "03", title: "Computation Draft", desc: "Calculating liabilities and sharing draft spreadsheets." },
              { num: "04", title: "E-Verification", desc: "Final portal uploads and e-verification checks." }
            ].map((p, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-customborder shadow-sm relative">
                <span className="text-3xl font-bold font-serif text-royal/20 absolute right-4 top-4">{p.num}</span>
                <h4 className="font-serif text-sm font-bold text-navy mt-4">{p.title}</h4>
                <p className="text-[11px] text-mutedtext leading-relaxed font-sans mt-2">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="bg-white border-y border-customborder py-16 text-center">
          <div className="max-w-3xl mx-auto px-4 space-y-6">
            <span className="text-royal font-bold text-xs uppercase tracking-widest bg-lightblue px-3.5 py-1.5 rounded-full inline-block">Testimonials</span>
            <h2 className="text-3xl font-bold font-serif text-navy">What Clients Say</h2>
            
            <div className="min-h-[120px] flex items-center justify-center">
              <p className="font-serif italic text-base md:text-lg text-navy leading-relaxed">
                "{reviews[activeReview].text}"
              </p>
            </div>
            
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">- {reviews[activeReview].author}</p>
            
            {/* Slider dots */}
            <div className="flex justify-center gap-2 pt-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReview(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${activeReview === idx ? 'bg-royal scale-125' : 'bg-slate-200'}`}
                  aria-label={`Show slide ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordions */}
        <section className="max-w-4xl mx-auto px-4 py-16 space-y-6">
          <h2 className="text-3xl font-bold font-serif text-center text-navy mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqList.map((faq, idx) => (
              <div key={idx} className="bg-white border border-customborder rounded-xl overflow-hidden shadow-sm">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 flex items-center justify-between font-serif text-sm font-semibold text-navy text-left focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-4 border-t border-customborder bg-slate-50/50">
                    <p className="text-xs text-mutedtext leading-relaxed font-sans">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};
export default Home;
