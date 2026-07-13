import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CalendarCheck } from 'lucide-react';
import { MessageSquareText } from 'lucide-react';
import { businessDetails } from '../config/businessDetails';

export const MobileBottomBar = () => {
  const encodedMsg = encodeURIComponent(businessDetails.contact.whatsappMessage);
  const waUrl = `${businessDetails.contact.whatsappLink}?text=${encodedMsg}`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-customborder shadow-[0_-4px_12px_rgba(20,33,61,0.08)] px-4 py-2 flex items-center justify-between gap-3">
      {/* Call button */}
      <a
        href={businessDetails.contact.primaryPhoneLink}
        className="flex-1 flex flex-col items-center justify-center py-2 text-navy hover:text-royal transition-colors"
      >
        <Phone className="w-5 h-5 mb-0.5 text-royal" />
        <span className="text-[10px] font-semibold tracking-wider uppercase font-sans">Call</span>
      </a>

      {/* WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-2 text-emerald hover:text-emerald-light transition-colors"
      >
        <MessageSquareText className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-semibold tracking-wider uppercase font-sans">WhatsApp</span>
      </a>

      {/* Book Consultation */}
      <Link
        to="/consultation"
        className="flex-[2] flex items-center justify-center gap-1.5 py-2.5 px-4 bg-navy text-white rounded-lg font-sans text-xs font-semibold tracking-wide hover:bg-royal transition-colors shadow-sm"
      >
        <CalendarCheck className="w-4 h-4 text-gold" />
        <span>Book Consultation</span>
      </Link>
    </div>
  );
};
export default MobileBottomBar;
