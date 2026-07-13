import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareText } from 'lucide-react';
import { businessDetails } from '../config/businessDetails';

export const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    
    // Auto-hide after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 11000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const encodedMsg = encodeURIComponent(businessDetails.contact.whatsappMessage);
  const waUrl = `${businessDetails.contact.whatsappLink}?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-36 md:bottom-24 right-6 z-40 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            onClick={() => window.open(waUrl, '_blank')}
            className="pointer-events-auto cursor-pointer mb-2 bg-white text-navy px-4 py-2 rounded-lg shadow-premium border border-customborder text-xs md:text-sm font-medium flex items-center gap-2 max-w-xs transition-all duration-300 hover:shadow-premium-hover hover:border-gold"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald"></span>
            </span>
            <span>Discuss your accounting/tax needs today!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald text-white shadow-lg hover:bg-emerald-light transition-colors relative group"
        aria-label="Contact us on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald/20 animate-ping group-hover:animate-none"></span>
        <MessageSquareText className="w-6 h-6 md:w-7 md:h-7" />
      </motion.a>
    </div>
  );
};
export default WhatsAppButton;
