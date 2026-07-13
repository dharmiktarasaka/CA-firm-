import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowRight, Star, Send } from 'lucide-react';
import SEO from '../components/SEO';
import { businessDetails } from '../config/businessDetails';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: 'General Business Consultation',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Full Name is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email address is invalid";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save lead to LocalStorage CRM
    const newLead = {
      ...formData,
      id: `lead_${Date.now().toString().slice(-6)}`,
      source: 'Contact Form',
      status: 'New Enquiry',
      createdDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      notes: ''
    };

    try {
      const existing = JSON.parse(localStorage.getItem('mar_crm_leads')) || [];
      localStorage.setItem('mar_crm_leads', JSON.stringify([newLead, ...existing]));
      window.dispatchEvent(new Event('leadsUpdated')); // Trigger updates in CRM/Dashboard
    } catch (err) {
      console.error(err);
    }

    setIsSubmitted(true);
    setErrors({});
  };

  return (
    <>
      <SEO 
        title="Contact Us | Chartered Accountant Ahmedabad" 
        description="Get in touch with M A Ravjani & Co. office in Ahmedabad. Call us, WhatsApp us, or request a consultation regarding GST, Audit, and Tax."
        path="/contact"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif">Contact Our Firm</h1>
          <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-xl mx-auto">
            Discuss your tax planning, audits, and company registrations. Speak to a Chartered Accountant.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            <h2 className="text-2xl font-bold font-serif text-navy mb-2">Send an Enquiry</h2>
            <p className="text-xs text-mutedtext mb-6">Complete the details below and an associate will contact you.</p>

            {isSubmitted ? (
              <div className="bg-emerald/10 border border-emerald/30 p-6 rounded-xl text-center space-y-4">
                <h3 className="font-serif text-lg font-bold text-emerald-dark">Enquiry Received Successfully!</h3>
                <p className="text-xs text-navy leading-relaxed">
                  Thank you for contacting M A Ravjani & Co. We have saved your enquiry. An expert will reach out to you within 24 hours.
                </p>
                <div className="pt-2">
                  <a
                    href={`${businessDetails.contact.whatsappLink}?text=${encodeURIComponent("Hello, I just submitted an enquiry on your contact form and would like to follow up.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-emerald-light transition-all shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Follow up on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Full Name *</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.name && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.name}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Company Name</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={e => setFormData({...formData, company: e.target.value})}
                      placeholder="e.g. Sharma Tech Pvt Ltd"
                      className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Phone Number *</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.phone}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Email Address *</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="e.g. rahul@example.com"
                      className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.email}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Service of Interest</label>
                  <select 
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                    className="w-full text-xs p-3 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                  >
                    <option>Income Tax Filing & Planning</option>
                    <option>GST Registration & Return support</option>
                    <option>Statutory & Tax Audit auditing</option>
                    <option>Company Registration</option>
                    <option>Startup Compliance & Advisory</option>
                    <option>Virtual CFO Strategic planning</option>
                    <option>General Business Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Requirement Details</label>
                  <textarea 
                    rows="4"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    placeholder="Briefly describe your tax, audit, or business registration needs..."
                    className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                  ></textarea>
                </div>

                <div className="pt-2 text-[10px] text-mutedtext leading-tight bg-cream p-3 rounded-lg border border-customborder">
                  ⚠️ This is a frontend demo and does not transmit confidential financial document PDFs to government networks.
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy hover:bg-royal text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-customborder shadow-premium space-y-5">
              <h3 className="font-serif text-lg font-bold text-navy">Office Coordinates</h3>
              <div className="space-y-4 text-xs font-sans text-mutedtext">
                <div className="flex gap-2.5 items-start">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{businessDetails.contact.address}</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <a href={businessDetails.contact.primaryPhoneLink} className="text-navy font-bold hover:underline">{businessDetails.contact.primaryPhone}</a>
                    <a href={businessDetails.contact.alternatePhoneLink} className="text-navy font-bold hover:underline">{businessDetails.contact.alternatePhone}</a>
                  </div>
                </div>
                <div className="flex gap-2.5 items-center">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href={businessDetails.contact.emailLink} className="text-navy font-bold hover:underline">{businessDetails.contact.email}</a>
                </div>
                <div className="flex gap-2.5 items-center">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                  <span>{businessDetails.openingHours}</span>
                </div>
              </div>

              {/* Action grid */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={businessDetails.contact.primaryPhoneLink}
                  className="flex items-center justify-center gap-2 p-3 bg-lightblue hover:bg-lightblue-dark text-navy font-bold text-xs rounded-xl transition-colors font-sans text-center"
                >
                  <Phone className="w-4 h-4 text-royal" />
                  <span>Call Primary</span>
                </a>
                <a
                  href={businessDetails.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 p-3 bg-emerald/10 hover:bg-emerald/20 text-emerald-dark font-bold text-xs rounded-xl transition-colors font-sans text-center"
                >
                  <MessageSquare className="w-4 h-4 text-emerald" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Maps iframe */}
            <div className="w-full h-64 rounded-2xl overflow-hidden border border-customborder shadow-premium">
              <iframe
                src={businessDetails.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office headquarters map location"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Contact;
