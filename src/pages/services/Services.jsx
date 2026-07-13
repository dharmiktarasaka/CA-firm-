import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, ShieldAlert, BarChart3, Database, Building2, 
  Rocket, Briefcase, Wallet, Users, LayoutDashboard, SendIcon, ArrowRight
} from 'lucide-react';
import SEO from '../../components/SEO';

const servicesList = [
  {
    path: '/services/income-tax',
    title: 'Income Tax Services',
    desc: 'Expert return filing, tax planning, capital gains consulting, and assessment support.',
    icon: FileText,
  },
  {
    path: '/services/gst',
    title: 'GST Services',
    desc: 'GST registration, return filing, input tax credit reconciliation, and billing compliance.',
    icon: Database,
  },
  {
    path: '/services/audit-assurance',
    title: 'Audit & Assurance',
    desc: 'Statutory audits under Companies Act, tax audits under Sec 44AB, and internal controls.',
    icon: BarChart3,
  },
  {
    path: '/services/accounting-bookkeeping',
    title: 'Accounting & Bookkeeping',
    desc: 'Accurate general ledger maintenance, bank reconciliation, and financial reporting.',
    icon: Briefcase,
  },
  {
    path: '/services/company-registration',
    title: 'Company Registration',
    desc: 'Complete MCA registration support for Private Limited, LLP, and One Person Companies.',
    icon: Building2,
  },
  {
    path: '/services/startup-advisory',
    title: 'Startup Advisory',
    desc: 'DPIIT registration, Section 80-IAC tax holiday filing, and seed funding compliance.',
    icon: Rocket,
  },
  {
    path: '/services/business-compliance',
    title: 'Business Compliance',
    desc: 'Annual ROC returns, KYC filing, maintenance of statutory registers, and board minutes.',
    icon: LayoutDashboard,
  },
  {
    path: '/services/payroll',
    title: 'Payroll Services',
    desc: 'Salary structuring, payslip processing, PF & ESIC filings, and Professional Tax compliance.',
    icon: Users,
  },
  {
    path: '/services/financial-planning',
    title: 'Financial Planning',
    desc: 'Strategic cash flow budgeting, treasury advisory, and tax-optimized wealth management.',
    icon: Wallet,
  },
  {
    path: '/services/virtual-cfo',
    title: 'Virtual CFO Services',
    desc: 'High-level financial expertise on tap. Projections, metrics setups, and board reviews.',
    icon: BarChart3,
  },
  {
    path: '/services/notice-response',
    title: 'Tax Notice Response',
    desc: 'Scrutiny response drafts, section 143(2) submissions, and GST audit representation.',
    icon: ShieldAlert,
  }
];

export const Services = () => {
  return (
    <>
      <SEO 
        title="Chartered Accountant Services" 
        description="Comprehensive accounting, GST compliance, income tax filing, statutory audit, startup advisory, and virtual CFO services in Ahmedabad."
        path="/services"
      />
      <main className="bg-cream min-h-screen font-sans pb-16">
        {/* Banner Section */}
        <section className="bg-navy text-white py-16 md:py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF8F3_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Our Practice Areas</h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Professional accounting, taxation, and business compliance advisory services customized for individuals, startups, and established enterprises in India.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, idx) => {
              const IconComp = service.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-2xl border border-customborder shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-lightblue rounded-xl flex items-center justify-center text-royal">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-navy">{service.title}</h3>
                    <p className="text-xs text-mutedtext leading-relaxed font-sans">{service.desc}</p>
                  </div>
                  <div className="flex gap-4 pt-6 border-t border-customborder mt-6">
                    <Link 
                      to={service.path}
                      className="text-xs font-bold text-royal hover:underline flex items-center gap-1 font-sans"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/consultation"
                      className="text-xs font-bold text-navy hover:text-royal font-sans ml-auto"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
};
export default Services;
