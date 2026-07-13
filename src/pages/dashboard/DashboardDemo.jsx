import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, Users, Calendar, PhoneCall, CheckCircle, 
  Activity, Star, LayoutDashboard, Clock 
} from 'lucide-react';
import SEO from '../../components/SEO';

const COLORS = ['#14213D', '#1F4E78', '#2A9D8F', '#D4A84F', '#A8DADC', '#E63946'];

export const DashboardDemo = () => {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    consultations: 0,
    callbacks: 0,
    onboarded: 0,
    active: 0
  });

  useEffect(() => {
    loadLeads();
    
    // Custom event listener for updates
    const handleUpdate = () => {
      loadLeads();
    };
    window.addEventListener('leadsUpdated', handleUpdate);
    return () => window.removeEventListener('leadsUpdated', handleUpdate);
  }, []);

  const loadLeads = () => {
    try {
      const stored = localStorage.getItem('mar_crm_leads');
      if (stored) {
        const parsed = JSON.parse(stored);
        setLeads(parsed);
        
        // Compute statistics
        const total = parsed.length;
        const consultations = parsed.filter(l => l.source === 'Consultation Booking').length;
        const callbacks = parsed.filter(l => l.source === 'Callback Form').length;
        const onboarded = parsed.filter(l => l.status === 'Client Onboarded').length;
        const active = parsed.filter(l => l.status !== 'Closed').length;

        setStats({ total, consultations, callbacks, onboarded, active });
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Compile charting datasets based on current lead states
  const sourceData = [
    { name: 'Consultations', value: stats.consultations || 1 },
    { name: 'Callbacks', value: stats.callbacks || 1 },
    { name: 'Live Chat', value: leads.filter(l => l.source === 'Live Chat Assistant').length || 1 },
    { name: 'Contact Form', value: leads.filter(l => l.source === 'Contact Form').length || 1 }
  ];

  const serviceData = [
    { name: 'Income Tax', value: leads.filter(l => l.service?.includes('Income Tax') || l.service?.includes('Tax')).length || 2 },
    { name: 'GST', value: leads.filter(l => l.service?.includes('GST')).length || 2 },
    { name: 'Audit', value: leads.filter(l => l.service?.includes('Audit')).length || 1 },
    { name: 'Startup', value: leads.filter(l => l.service?.includes('Startup') || l.service?.includes('Company')).length || 2 }
  ];

  const trendData = [
    { month: 'Jan', enquiries: 12 },
    { month: 'Feb', enquiries: 18 },
    { month: 'Mar', enquiries: 25 },
    { month: 'Apr', enquiries: 34 },
    { month: 'May', enquiries: 28 },
    { month: 'Jun', enquiries: 42 },
    { month: 'Jul', enquiries: stats.total || 45 }
  ];

  return (
    <>
      <SEO 
        title="Business Analytics Dashboard" 
        description="Fictional business analytics panel displaying enquiry metrics, popular practice areas, and CRM pipeline distributions."
        path="/dashboard"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        <section className="bg-navy text-white py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-gold" />
            <div>
              <span className="text-gold font-bold text-xs uppercase tracking-widest bg-royal/40 px-3.5 py-1.5 rounded-full border border-gold/25 inline-block mb-1">Analytics Desk</span>
              <h1 className="text-3xl font-bold font-serif">Business Metrics Dashboard</h1>
              <p className="text-slate-300 text-xs">Fictional analytics panel demonstrating lead acquisition rates.</p>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-customborder shadow-premium space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Enquiries</span>
              <Activity className="w-4 h-4 text-navy" />
            </div>
            <p className="text-2xl font-bold text-navy">{stats.total}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-customborder shadow-premium space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Consultations</span>
              <Calendar className="w-4 h-4 text-royal" />
            </div>
            <p className="text-2xl font-bold text-royal">{stats.consultations}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-customborder shadow-premium space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Callbacks</span>
              <PhoneCall className="w-4 h-4 text-emerald" />
            </div>
            <p className="text-2xl font-bold text-emerald">{stats.callbacks}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-customborder shadow-premium space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Active pipeline</span>
              <Clock className="w-4 h-4 text-gold" />
            </div>
            <p className="text-2xl font-bold text-gold">{stats.active}</p>
          </div>

          <div className="col-span-2 md:col-span-1 bg-white p-5 rounded-2xl border border-customborder shadow-premium space-y-1">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Onboarded</span>
              <CheckCircle className="w-4 h-4 text-emerald-dark" />
            </div>
            <p className="text-2xl font-bold text-emerald-dark">{stats.onboarded}</p>
          </div>
        </section>

        {/* Charts Grid */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Trend chart */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-customborder shadow-premium flex flex-col justify-between h-[340px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-sm font-bold text-navy">Monthly Enquiry Trends</h3>
              <span className="text-[10px] text-slate-400 font-semibold font-sans">Updated Monthly</span>
            </div>
            <div className="flex-1 min-h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorEnquiries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1F4E78" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1F4E78" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF4F8" />
                  <XAxis dataKey="month" stroke="#6B7280" fontSize={10} />
                  <YAxis stroke="#6B7280" fontSize={10} />
                  <Tooltip />
                  <Area type="monotone" dataKey="enquiries" stroke="#1F4E78" strokeWidth={2} fillOpacity={1} fill="url(#colorEnquiries)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sources pie */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-customborder shadow-premium flex flex-col justify-between h-[340px]">
            <h3 className="font-serif text-sm font-bold text-navy mb-4">Leads by Source Channel</h3>
            <div className="flex-1 min-h-[180px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-customborder text-[9px] font-sans font-semibold text-slate-500">
              {sourceData.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                  <span className="truncate">{entry.name}: {entry.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Services bar */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-customborder shadow-premium h-[340px] flex flex-col justify-between">
            <h3 className="font-serif text-sm font-bold text-navy mb-4">Enquiries by Practice Area</h3>
            <div className="flex-1 min-h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serviceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF4F8" />
                  <XAxis dataKey="name" stroke="#6B7280" fontSize={10} />
                  <YAxis stroke="#6B7280" fontSize={10} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2A9D8F" radius={[4, 4, 0, 0]}>
                    {serviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[(index + 1) % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent list summary */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-customborder shadow-premium h-[340px] flex flex-col justify-between overflow-hidden">
            <h3 className="font-serif text-sm font-bold text-navy mb-3">Recent Pipeline Additions</h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {leads.length === 0 ? (
                <p className="text-xs text-mutedtext">No recent entries recorded.</p>
              ) : (
                leads.slice(0, 4).map((l, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-lightblue/30 rounded-xl border border-customborder text-xs">
                    <div>
                      <h4 className="font-bold text-navy">{l.name}</h4>
                      <p className="text-[10px] text-mutedtext mt-0.5">{l.service} | {l.source}</p>
                    </div>
                    <span className="text-[9px] bg-white border border-customborder text-royal px-2.5 py-1 rounded-full font-bold">
                      {l.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

        </section>
      </main>
    </>
  );
};
export default DashboardDemo;
