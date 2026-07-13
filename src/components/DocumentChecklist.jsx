import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square, Download, Share2, ClipboardList, Info } from 'lucide-react';
import { businessDetails } from '../config/businessDetails';

const checklistData = {
  income_tax: {
    title: "Income Tax Filing Documents",
    description: "Documents required for filing individual or business income tax returns.",
    items: [
      { id: "it_1", name: "PAN Card & Aadhaar Card", required: true },
      { id: "it_2", name: "Form 16 (for salaried individuals)", required: false },
      { id: "it_3", name: "Bank Statements (for all active accounts from April 1 to March 31)", required: true },
      { id: "it_4", name: "Form 26AS & Annual Information Statement (AIS)", required: true },
      { id: "it_5", name: "Investment Proofs (PPF, LIC, ELSS, 80C deductions)", required: false },
      { id: "it_6", name: "Home Loan Interest Certificate (if claiming home loan deduction)", required: false },
      { id: "it_7", name: "Capital Gain Statements (mutual funds, shares, property sale)", required: false }
    ]
  },
  gst_registration: {
    title: "GST Registration Documents",
    description: "Mandatory documents to apply for a new GSTIN.",
    items: [
      { id: "gst_1", name: "PAN Card of the Business / Proprietor", required: true },
      { id: "gst_2", name: "Aadhaar Card of Owner / Partners / Directors", required: true },
      { id: "gst_3", name: "Photograph of Owner / Partners / Directors", required: true },
      { id: "gst_4", name: "Proof of Business Place (Rent Agreement / Utility Bill / NOC)", required: true },
      { id: "gst_5", name: "Bank Account Proof (Cancelled Cheque / Bank Statement)", required: true },
      { id: "gst_6", name: "Board Resolution / Authorization Letter (for partnerships/companies)", required: false }
    ]
  },
  gst_returns: {
    title: "GST Monthly Return Filing Documents",
    description: "Details required to reconcile and file GSTR-1 & GSTR-3B monthly/quarterly.",
    items: [
      { id: "gstr_1", name: "Sales Invoice Register (All outgoing invoices including B2B & B2C)", required: true },
      { id: "gstr_2", name: "Purchase Invoice Register (All inward invoices with ITC eligibility)", required: true },
      { id: "gstr_3", name: "Credit/Debit Note details", required: false },
      { id: "gstr_4", name: "GSTR-2B Input Tax Credit (ITC) Comparison ledger", required: true },
      { id: "gstr_5", name: "E-Way Bills and E-Invoices generated during the month", required: false }
    ]
  },
  company_reg: {
    title: "Company Registration (Private Limited)",
    description: "Required details to draft MoA, AoA and file SPICe+ form.",
    items: [
      { id: "cr_1", name: "PAN and Aadhaar Card of all Proposed Directors", required: true },
      { id: "cr_2", name: "Identity Proof (Voter ID / Passport / Driving License of Directors)", required: true },
      { id: "cr_3", name: "Address Proof (Bank Statement / Electricity Bill not older than 2 months)", required: true },
      { id: "cr_4", name: "Passport Size Photograph of proposed Directors", required: true },
      { id: "cr_5", name: "Registered Office Address Proof (Rent Agreement & Utility Bill)", required: true },
      { id: "cr_6", name: "No Objection Certificate (NOC) from the Property Owner", required: true }
    ]
  },
  audit: {
    title: "Statutory / Tax Audit Checklist",
    description: "General documentation checklist required by auditors to commence audits.",
    items: [
      { id: "au_1", name: "Draft Financial Statements (Balance Sheet, Profit & Loss, Trial Balance)", required: true },
      { id: "au_2", name: "Complete General Ledgers & Journal Book registers", required: true },
      { id: "au_3", name: "Bank Reconciliation Statements (BRS) for all accounts", required: true },
      { id: "au_4", name: "Sales & Purchase Bills with supporting ledgers", required: true },
      { id: "au_5", name: "TDS & GST returns filed along with Challans", required: true },
      { id: "au_6", name: "Fixed Asset Register & Depreciation Calculations", required: false },
      { id: "au_7", name: "Form 3CD details (specifically for Tax Audit compliance)", required: false }
    ]
  },
  startup: {
    title: "Startup Compliance and Setups",
    description: "Registration and accounting requirements for early-stage ventures.",
    items: [
      { id: "st_1", name: "Certificate of Incorporation / Partnership Deed", required: true },
      { id: "st_2", name: "DPIIT Recognition Certificate (for tax exemptions)", required: false },
      { id: "st_3", name: "GSTIN registration certificate (if applicable)", required: false },
      { id: "st_4", name: "PAN & TAN card of the entity", required: true },
      { id: "st_5", name: "Shareholding Agreements / Cap table details", required: false },
      { id: "st_6", name: "Current Bank Account Statement since inception", required: true }
    ]
  }
};

export const DocumentChecklist = () => {
  const [selectedService, setSelectedService] = useState('income_tax');
  const [checkedItems, setCheckedItems] = useState({});

  // Load from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mar_doc_checklist');
      if (saved) {
        setCheckedItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const toggleCheck = (itemId) => {
    const newChecked = {
      ...checkedItems,
      [itemId]: !checkedItems[itemId]
    };
    setCheckedItems(newChecked);
    try {
      localStorage.setItem('mar_doc_checklist', JSON.stringify(newChecked));
    } catch (e) {
      console.error(e);
    }
  };

  const currentList = checklistData[selectedService];
  const totalItems = currentList.items.length;
  const completedItems = currentList.items.filter(item => checkedItems[item.id]).length;
  const percentComplete = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  // Download checklist text file
  const handleDownload = () => {
    let content = `==================================================\n`;
    content += `DOCUMENT CHECKLIST - M A RAVJANI & CO.\n`;
    content += `Service: ${currentList.title}\n`;
    content += `Date: ${new Date().toLocaleDateString()}\n`;
    content += `==================================================\n\n`;
    
    currentList.items.forEach((item) => {
      const isChecked = checkedItems[item.id] ? "[X]" : "[ ]";
      const req = item.required ? "(Required)" : "(Optional)";
      content += `${isChecked} ${item.name} - ${req}\n`;
    });
    
    content += `\nProgress: ${completedItems}/${totalItems} Documents Ready (${percentComplete}%)\n\n`;
    content += `--------------------------------------------------\n`;
    content += `Note: This checklist is a guide. Specific requirements may vary.\n`;
    content += `Please contact us at ${businessDetails.contact.primaryPhone} or info@tarasaka.com for assistance.\n`;
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MAR_Checklist_${selectedService}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Share via WhatsApp
  const handleWhatsAppSend = () => {
    const readyItems = currentList.items.filter(item => checkedItems[item.id]).map(item => item.name);
    const missingItems = currentList.items.filter(item => !checkedItems[item.id]).map(item => item.name);
    
    let message = `Hello M A Ravjani and Company, I have compiled my document checklist for "${currentList.title}".\n\n`;
    message += `✅ Documents I have ready:\n`;
    if (readyItems.length > 0) {
      readyItems.forEach(item => { message += `- ${item}\n`; });
    } else {
      message += `(None checked yet)\n`;
    }
    
    if (missingItems.length > 0) {
      message += `\n❓ Pending documents I need help with:\n`;
      missingItems.forEach(item => { message += `- ${item}\n`; });
    }
    
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/917600583156?text=${encoded}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl shadow-premium border border-customborder overflow-hidden">
      {/* Selector tab row */}
      <div className="flex overflow-x-auto bg-lightblue/30 border-b border-customborder scrollbar-none no-scrollbar">
        {Object.keys(checklistData).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedService(key)}
            className={`flex-none px-5 py-4 text-sm font-semibold border-b-2 font-sans whitespace-nowrap transition-all ${
              selectedService === key
                ? 'border-gold text-navy bg-white'
                : 'border-transparent text-mutedtext hover:text-navy hover:bg-white/50'
            }`}
          >
            {checklistData[key].title.split(' ')[0]} {checklistData[key].title.split(' ')[1] || ''}
          </button>
        ))}
      </div>

      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ClipboardList className="w-5 h-5 text-gold" />
              <h3 className="text-xl font-bold font-serif text-navy">{currentList.title}</h3>
            </div>
            <p className="text-sm text-mutedtext">{currentList.description}</p>
          </div>

          {/* Progress bar */}
          <div className="flex flex-col md:items-end min-w-[150px]">
            <div className="flex justify-between w-full text-xs font-bold text-navy mb-1.5 font-sans">
              <span>Progress</span>
              <span>{completedItems} / {totalItems} ({percentComplete}%)</span>
            </div>
            <div className="w-full bg-lightblue h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald h-full transition-all duration-500 rounded-full"
                style={{ width: `${percentComplete}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-lightblue/40 border border-customborder rounded-xl p-4 flex gap-3 mb-6">
          <Info className="w-5 h-5 text-royal flex-shrink-0 mt-0.5" />
          <p className="text-xs text-navy/80 leading-relaxed font-sans">
            Please gather the checked documents below. You can download the list or export it to our WhatsApp channel to speed up your case assessment. Documents marked <span className="text-red-500 font-semibold">*</span> are mandatory for filing.
          </p>
        </div>

        {/* Checklist items */}
        <div className="space-y-3 mb-8">
          {currentList.items.map((item) => {
            const checked = !!checkedItems[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer select-none transition-all duration-300 ${
                  checked
                    ? 'bg-lightblue/30 border-emerald/30 shadow-sm'
                    : 'bg-white border-customborder hover:border-slate-300'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-emerald fill-emerald/10" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 hover:text-royal" />
                  )
                  }
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-sans ${checked ? 'text-navy line-through opacity-70' : 'text-darktext font-medium'}`}>
                    {item.name}
                    {item.required && <span className="text-red-500 ml-1 font-bold">*</span>}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-between pt-4 border-t border-customborder">
          <button
            onClick={handleDownload}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-lightblue hover:bg-lightblue-dark text-navy font-semibold text-sm px-5 py-3 rounded-xl transition-colors font-sans"
          >
            <Download className="w-4 h-4" />
            <span>Download Checklist (.txt)</span>
          </button>
          
          <button
            onClick={handleWhatsAppSend}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald hover:bg-emerald-light text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors font-sans shadow-sm"
          >
            <Share2 className="w-4 h-4" />
            <span>Send Checklist via WhatsApp</span>
          </button>
        </div>

        <p className="text-[10px] text-mutedtext text-center mt-6 leading-tight">
          Disclaimer: This checklist tool is for illustrative purposes only. Document requirements change periodically according to government guidelines. Consult M A Ravjani & Co. directly before submission.
        </p>
      </div>
    </div>
  );
};
export default DocumentChecklist;
