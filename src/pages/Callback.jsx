import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, CheckSquare, ShieldAlert } from 'lucide-react';
import SEO from '../components/SEO';
import { businessDetails } from '../config/businessDetails';

export const Callback = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    timeSlot: '10:00 AM - 1:00 PM',
    service: 'General Business Consultation',
    clientType: 'Individual',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [refNum, setRefNum] = useState(null);

  const validate = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mockRef = `MAR_CB_${Math.floor(10000 + Math.random() * 90000)}`;
    const newLead = {
      ...formData,
      id: mockRef,
      source: 'Callback Form',
      status: 'New Enquiry',
      createdDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      notes: `Requested callback at ${formData.timeSlot}`
    };

    try {
      const existing = JSON.parse(localStorage.getItem('mar_crm_leads')) || [];
      localStorage.setItem('mar_crm_leads', JSON.stringify([newLead, ...existing]));
      window.dispatchEvent(new Event('leadsUpdated'));
    } catch (err) {
      console.error(err);
    }

    setRefNum(mockRef);
    setErrors({});
  };

  return (
    <>
      <SEO 
        title="Request a Callback" 
        description="Need a quick call regarding tax filing or GST registration? Request a callback from M A Ravjani & Co."
        path="/callback"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif">Request a Callback</h1>
          <p className="text-slate-300 text-xs md:text-sm mt-2 max-w-xl mx-auto">
            Provide your phone number and we will connect at your preferred hours.
          </p>
        </section>

        <section className="max-w-xl mx-auto px-4 mt-12">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-customborder shadow-premium">
            {refNum ? (
              <div className="text-center space-y-5">
                <div className="w-14 h-14 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mx-auto border border-emerald/30">
                  <Phone className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-xl font-bold text-navy font-sans">Callback Request Logged!</h3>
                <p className="text-xs text-mutedtext">Reference ID: <span className="font-bold text-navy font-mono">{refNum}</span></p>
                <p className="text-xs text-navy leading-relaxed">
                  Thank you. An associate will call you during your requested window.
                </p>
                <div className="pt-2">
                  <Link to="/" className="text-xs font-bold text-royal hover:underline">
                    ← Back to Homepage
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Your Name *</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                  />
                  {errors.name && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.name}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Phone Number *</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="e.g. +91 94260 98765"
                    className="w-full text-xs p-3 border border-customborder rounded-xl focus:border-royal focus:outline-none"
                  />
                  {errors.phone && <span className="text-[10px] text-red-500 font-bold block mt-1">{errors.phone}</span>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Best Time to Call</label>
                    <select
                      value={formData.timeSlot}
                      onChange={e => setFormData({...formData, timeSlot: e.target.value})}
                      className="w-full text-xs p-3 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                    >
                      <option>10:00 AM - 1:00 PM</option>
                      <option>1:00 PM - 4:00 PM</option>
                      <option>4:00 PM - 7:00 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5 font-sans">Service of Interest</label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                      className="w-full text-xs p-3 border border-customborder rounded-xl bg-white focus:border-royal focus:outline-none"
                    >
                      <option>Income Tax Filing</option>
                      <option>GST Registration/Return</option>
                      <option>Company Registration</option>
                      <option>Statutory Audit</option>
                      <option>General Compliance</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy hover:bg-royal text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Request Callback
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  );
};
export default Callback;
