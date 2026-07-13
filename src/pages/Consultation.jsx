import React, { useState } from 'react';
import { Mail, Phone, Calendar, Clock, Sparkles, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { businessDetails } from '../config/businessDetails';

export const Consultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: 'Income Tax Consultation',
    clientType: 'Business',
    prefDate: '',
    prefTime: 'Morning (10:00 AM - 1:00 PM)',
    contactMethod: 'Phone',
    summary: ''
  });
  const [errors, setErrors] = useState({});
  const [successInfo, setSuccessInfo] = useState(null);

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Full Name is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email address is invalid";
    if (!formData.prefDate) errs.prefDate = "Preferred date is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mockId = `MAR_CS_${Math.floor(100000 + Math.random() * 900000)}`;

    const newLead = {
      ...formData,
      id: mockId,
      source: 'Consultation Booking',
      status: 'Consultation Scheduled',
      createdDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      notes: `Preferred contact via ${formData.contactMethod}. Preferred date: ${formData.prefDate}`
    };

    try {
      const existing = JSON.parse(localStorage.getItem('mar_crm_leads')) || [];
      localStorage.setItem('mar_crm_leads', JSON.stringify([newLead, ...existing]));
      window.dispatchEvent(new Event('leadsUpdated'));
    } catch (err) {
      console.error(err);
    }

    setSuccessInfo({ id: mockId, name: formData.name });
    setErrors({});
  };

  return (
    <>
      <SEO 
        title="Book a Compliance Consultation" 
        description="Book a professional consultation session with M A Ravjani & Co. to discuss taxation, auditing, company formation, or compliance filings."
        path="/consultation"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif">Book a Consultation</h1>
          <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-xl mx-auto">
            Schedule a dedicated assessment session with our Chartered Accountants.
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-4 mt-12">
          <div className="bg-white p-6 md:p-10 rounded-2xl border border-customborder shadow-premium">
            {successInfo ? (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mx-auto border border-emerald/30 shadow-inner">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-navy">Consultation Request Confirmed!</h3>
                  <p className="text-xs text-mutedtext">Reference ID: <span className="font-bold text-navy font-mono">{successInfo.id}</span></p>
                </div>
                
                <p className="text-xs text-navy leading-relaxed max-w-lg mx-auto">
                  Thank you, <strong>{successInfo.name}</strong>. Your consultation slot request has been recorded. Our client desk will verify dates and contact you to confirm the final meeting invitation.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3 justify-center pt-4">
                  <a
                    href={`${businessDetails.contact.whatsappLink}?text=${encodeURIComponent(`Hello, I would like to confirm my consultation ID ${successInfo.id} for accounting services.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-emerald hover:bg-emerald-light text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <a
                    href={businessDetails.contact.primaryPhoneLink}
                    className="w-full sm:w-auto bg-lightblue hover:bg-lightblue-dark text-navy text-xs font-bold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Support: {businessDetails.contact.primaryPhone}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-lightblue/40 border border-customborder rounded-xl p-4 flex gap-3 text-xs text-navy/80 font-sans">
                  <Sparkles className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <p>
                    Please provide precise details. This helps our Chartered Accountants review your industry requirements beforehand, making the consultation call productive.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Full Name *</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Anand Vyas"
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.name && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.name}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Company Name</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={e => setFormData({...formData, company: e.target.value})}
                      placeholder="e.g. Vyas Textiles LLC"
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Phone Number *</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      placeholder="e.g. +91 98980 12345"
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.phone}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Email Address *</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="e.g. anand@vyas.com"
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.email}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Service Interest</label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                    >
                      <option>Income Tax Consultation</option>
                      <option>GST Consultation</option>
                      <option>Audit Consultation</option>
                      <option>Accounting Consultation</option>
                      <option>Company Registration</option>
                      <option>Startup Advisory</option>
                      <option>Virtual CFO Consultation</option>
                      <option>Tax Notice Discussion</option>
                      <option>General Business Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Client Type</label>
                    <select
                      value={formData.clientType}
                      onChange={e => setFormData({...formData, clientType: e.target.value})}
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                    >
                      <option>Individual Taxpayer</option>
                      <option>Startup Entity</option>
                      <option>Small/Medium Business (SME)</option>
                      <option>Corporate Client</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Contact Method</label>
                    <select
                      value={formData.contactMethod}
                      onChange={e => setFormData({...formData, contactMethod: e.target.value})}
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                    >
                      <option>Phone Call</option>
                      <option>Email</option>
                      <option>WhatsApp Chat</option>
                      <option>Office Visit (Ahmedabad)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Preferred Date *</label>
                    <input 
                      type="date" 
                      value={formData.prefDate}
                      onChange={e => setFormData({...formData, prefDate: e.target.value})}
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.prefDate && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.prefDate}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Preferred Time Slot</label>
                    <select
                      value={formData.prefTime}
                      onChange={e => setFormData({...formData, prefTime: e.target.value})}
                      className="w-full text-xs p-3.5 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                    >
                      <option>Morning (10:00 AM - 1:00 PM)</option>
                      <option>Afternoon (1:00 PM - 4:00 PM)</option>
                      <option>Evening (4:00 PM - 7:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Brief Requirement Summary</label>
                  <textarea 
                    rows="3"
                    value={formData.summary}
                    onChange={e => setFormData({...formData, summary: e.target.value})}
                    placeholder="Brief details regarding capital gains, audit scopes, or notice details..."
                    className="w-full text-xs p-3.5 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                  ></textarea>
                </div>

                <div className="text-[10px] text-mutedtext bg-cream p-3 rounded-lg border border-customborder font-sans leading-tight">
                  ⚠️ <strong>Disclaimer Note:</strong> This forms interface is a frontend simulation. Do not upload actual accounting ledger books or official tax notice PDFs.
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy hover:bg-royal text-white py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Request Consultation Slot
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  );
};
export default Consultation;
