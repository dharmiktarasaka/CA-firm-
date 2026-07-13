import React, { useState, useEffect } from 'react';
import { Search, Filter, Trash2, Edit, Save, RefreshCw, FileSpreadsheet, Plus, AlertCircle } from 'lucide-react';
import SEO from '../../components/SEO';

const defaultMockLeads = [
  {
    id: "MAR_CS_104820",
    name: "Karan Johar",
    company: "Dharma Productions Ahmedabad",
    phone: "+91 99099 87654",
    email: "karan@dharma-ahmedabad.in",
    source: "Consultation Booking",
    service: "Startup Advisory",
    clientType: "Startup Entity",
    prefDate: "2026-07-15",
    status: "Consultation Scheduled",
    notes: "Requires advice on Section 80-IAC tax holiday guidelines and equity cap tables.",
    createdDate: "08 Jul 2026"
  },
  {
    id: "MAR_CB_93810",
    name: "Meera Mehta",
    company: "Mehta Consulting",
    phone: "+91 76001 23456",
    email: "meera@mehtaconsulting.com",
    source: "Callback Form",
    service: "GST Services",
    clientType: "Small/Medium Business (SME)",
    prefDate: "-",
    status: "New Enquiry",
    notes: "Wants a callback during afternoon hours to discuss ASMT-10 scrutiny notice response.",
    createdDate: "10 Jul 2026"
  },
  {
    id: "MAR_CH_88301",
    name: "Dr. Vikram Sarabhai",
    company: "Sarabhai Diagnostics",
    phone: "+91 90162 00000",
    email: "vikram@sarabhai-diag.org",
    source: "Live Chat Assistant",
    service: "Audit & Assurance",
    clientType: "Healthcare Client",
    prefDate: "-",
    status: "Documents Requested",
    notes: "Requires Statutory Audit check list. Lead captured via chatbot.",
    createdDate: "11 Jul 2026"
  }
];

export const CrmDemo = () => {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState('');

  useEffect(() => {
    loadLeads();
    
    // Listen for custom events
    const handleLeadsUpdated = () => {
      loadLeads();
    };
    window.addEventListener('leadsUpdated', handleLeadsUpdated);
    return () => window.removeEventListener('leadsUpdated', handleLeadsUpdated);
  }, []);

  const loadLeads = () => {
    try {
      const stored = localStorage.getItem('mar_crm_leads');
      if (stored) {
        setLeads(JSON.parse(stored));
      } else {
        localStorage.setItem('mar_crm_leads', JSON.stringify(defaultMockLeads));
        setLeads(defaultMockLeads);
      }
    } catch (e) {
      console.error("Error loading leads", e);
    }
  };

  const resetData = () => {
    if (window.confirm("Are you sure you want to reset all leads to default mock data?")) {
      try {
        localStorage.setItem('mar_crm_leads', JSON.stringify(defaultMockLeads));
        setLeads(defaultMockLeads);
        window.dispatchEvent(new Event('leadsUpdated'));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const deleteLead = (id) => {
    if (window.confirm("Delete this lead from the local CRM database?")) {
      const updated = leads.filter(l => l.id !== id);
      setLeads(updated);
      try {
        localStorage.setItem('mar_crm_leads', JSON.stringify(updated));
        window.dispatchEvent(new Event('leadsUpdated'));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const startEdit = (lead) => {
    setEditingId(lead.id);
    setEditNotes(lead.notes || '');
    setEditStatus(lead.status);
  };

  const saveEdit = (id) => {
    const updated = leads.map(l => {
      if (l.id === id) {
        return { ...l, status: editStatus, notes: editNotes };
      }
      return l;
    });
    setLeads(updated);
    try {
      localStorage.setItem('mar_crm_leads', JSON.stringify(updated));
      window.dispatchEvent(new Event('leadsUpdated'));
    } catch (e) {
      console.error(e);
    }
    setEditingId(null);
  };

  // Export to CSV
  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Name,Company,Phone,Email,Source,Service,Client Type,Status,Notes,Created Date\n";
    
    leads.forEach(l => {
      const cleanNotes = (l.notes || '').replace(/"/g, '""');
      csvContent += `"${l.id}","${l.name}","${l.company || ''}","${l.phone}","${l.email}","${l.source}","${l.service}","${l.clientType || ''}","${l.status}","${cleanNotes}","${l.createdDate}"\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "MAR_CRM_Leads.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filters
  const filteredLeads = leads.filter(l => {
    const matchesSearch = 
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.phone.includes(searchTerm) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchesSource = sourceFilter === 'All' || l.source === sourceFilter;
    
    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <>
      <SEO 
        title="Frontend CRM Demo" 
        description="Fictional CRM client tracking pipeline demonstrating leads capture through interactive callback, consultation, and chatbot widget tools."
        path="/crm"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-2">Practice Tools</span>
              <h1 className="text-3xl font-bold font-serif">Frontend CRM Demonstration</h1>
              <p className="text-slate-300 text-xs mt-1">No Real Client Data is sent or stored on government servers. Data is saved in LocalStorage.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={exportCSV}
                className="bg-royal hover:bg-royal-light text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 border border-royal-light shadow-sm font-sans"
              >
                <FileSpreadsheet className="w-4 h-4 text-gold" />
                <span>Export CSV</span>
              </button>
              <button 
                onClick={resetData}
                className="bg-white hover:bg-slate-100 text-navy text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 border border-customborder shadow-sm font-sans"
              >
                <RefreshCw className="w-4 h-4 text-royal" />
                <span>Reset Demo</span>
              </button>
            </div>
          </div>
        </section>

        {/* Info panel */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex gap-3 text-xs text-blue-700">
            <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <p>
              This console captures data input from the <strong>Consultation Booking</strong>, <strong>Callback Request</strong>, <strong>Live Chat Widget</strong>, and <strong>Contact Forms</strong>. Submit a form on any page and return here to watch the CRM pipeline update in real-time.
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search leads by name, email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full text-xs pl-9 pr-4 py-3 bg-white border border-customborder rounded-xl focus:outline-none focus:border-royal"
            />
          </div>
          <div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full text-xs p-3.5 bg-white border border-customborder rounded-xl focus:outline-none focus:border-royal"
            >
              <option value="All">All Statuses</option>
              <option value="New Enquiry">New Enquiry</option>
              <option value="Contacted">Contacted</option>
              <option value="Documents Requested">Documents Requested</option>
              <option value="Consultation Scheduled">Consultation Scheduled</option>
              <option value="Client Onboarded">Client Onboarded</option>
            </select>
          </div>
          <div>
            <select
              value={sourceFilter}
              onChange={e => setSourceFilter(e.target.value)}
              className="w-full text-xs p-3.5 bg-white border border-customborder rounded-xl focus:outline-none focus:border-royal"
            >
              <option value="All">All Sources</option>
              <option value="Consultation Booking">Consultation Booking</option>
              <option value="Callback Form">Callback Form</option>
              <option value="Live Chat Assistant">Live Chat Assistant</option>
              <option value="Contact Form">Contact Form</option>
            </select>
          </div>
        </section>

        {/* Leads Table & Mobile Cards */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
          {filteredLeads.length === 0 ? (
            <div className="bg-white p-12 text-center border border-customborder rounded-2xl">
              <p className="text-sm text-mutedtext">No leads found matching your search options.</p>
            </div>
          ) : (
            <>
              {/* Desktop view */}
              <div className="hidden md:block bg-white border border-customborder rounded-2xl overflow-hidden shadow-premium">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-lightblue/40 text-navy text-[11px] font-bold uppercase tracking-wider border-b border-customborder">
                      <th className="p-4">Lead Reference</th>
                      <th className="p-4">Contact Info</th>
                      <th className="p-4">Source & Service</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Notes</th>
                      <th className="p-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs divide-y divide-customborder">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 font-semibold text-navy">
                          <span className="block font-mono text-[10px] text-slate-400">{lead.id}</span>
                          <span>{lead.name}</span>
                          {lead.company && <span className="block text-[10px] font-normal text-mutedtext mt-0.5">{lead.company}</span>}
                        </td>
                        <td className="p-4">
                          <span className="block font-medium">{lead.phone}</span>
                          <span className="block text-[11px] text-mutedtext">{lead.email}</span>
                        </td>
                        <td className="p-4">
                          <span className="block font-semibold text-royal">{lead.source}</span>
                          <span className="block text-[11px] text-slate-500">{lead.service}</span>
                        </td>
                        <td className="p-4">
                          {editingId === lead.id ? (
                            <select
                              value={editStatus}
                              onChange={e => setEditStatus(e.target.value)}
                              className="p-1 border border-customborder rounded bg-white"
                            >
                              <option>New Enquiry</option>
                              <option>Contacted</option>
                              <option>Documents Requested</option>
                              <option>Consultation Scheduled</option>
                              <option>Client Onboarded</option>
                            </select>
                          ) : (
                            <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              lead.status === 'Client Onboarded' 
                                ? 'bg-emerald/10 text-emerald-dark' 
                                : lead.status === 'Consultation Scheduled'
                                ? 'bg-royal/10 text-royal'
                                : 'bg-slate-100 text-darktext'
                            }`}>
                              {lead.status}
                            </span>
                          )}
                        </td>
                        <td className="p-4 max-w-xs">
                          {editingId === lead.id ? (
                            <input
                              type="text"
                              value={editNotes}
                              onChange={e => setEditNotes(e.target.value)}
                              className="w-full p-1 border border-customborder rounded"
                            />
                          ) : (
                            <p className="text-[11px] text-mutedtext truncate hover:text-navy cursor-help" title={lead.notes}>
                              {lead.notes || "No notes added."}
                            </p>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex justify-center items-center gap-2">
                            {editingId === lead.id ? (
                              <button 
                                onClick={() => saveEdit(lead.id)}
                                className="bg-emerald text-white p-1.5 rounded hover:bg-emerald-light"
                                title="Save changes"
                              >
                                <Save className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <button 
                                onClick={() => startEdit(lead)}
                                className="text-slate-400 hover:text-navy p-1.5"
                                title="Edit lead status/notes"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteLead(lead.id)}
                              className="text-red-500 hover:text-red-700 p-1.5"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile view */}
              <div className="md:hidden space-y-4">
                {filteredLeads.map((lead) => (
                  <div key={lead.id} className="bg-white p-4 rounded-xl border border-customborder shadow-sm space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="block font-mono text-[9px] text-slate-400">{lead.id}</span>
                        <h4 className="font-bold text-navy text-sm leading-tight">{lead.name}</h4>
                        {lead.company && <p className="text-[10px] text-mutedtext mt-0.5">{lead.company}</p>}
                      </div>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        lead.status === 'Client Onboarded' ? 'bg-emerald/10 text-emerald-dark' : 'bg-slate-100'
                      }`}>
                        {lead.status}
                      </span>
                    </div>

                    <div className="text-[11px] space-y-1 text-mutedtext font-sans">
                      <p><strong>Phone:</strong> {lead.phone}</p>
                      <p><strong>Email:</strong> {lead.email}</p>
                      <p><strong>Source:</strong> {lead.source}</p>
                      <p><strong>Service:</strong> {lead.service}</p>
                      <p><strong>Notes:</strong> {lead.notes || "None"}</p>
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t border-customborder">
                      <button onClick={() => deleteLead(lead.id)} className="text-red-500 text-xs flex items-center gap-1">
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
};
export default CrmDemo;
