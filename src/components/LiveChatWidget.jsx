import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Phone, Mail, ArrowRight } from 'lucide-react';

export const LiveChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! Welcome to M A Ravjani & Co. I am your digital compliance assistant. What services are you looking for today?",
      options: [
        "Income Tax Services",
        "GST Services",
        "Company Registration",
        "Accounting & Bookkeeping",
        "Startup Advisory",
        "Book a Consultation"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [step, setStep] = useState('select_service'); // select_service, ask_name, ask_phone, ask_email, finished
  const [leadData, setLeadData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    notes: ''
  });
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const addMessage = (msg) => {
    setMessages((prev) => [...prev, { id: Date.now(), ...msg }]);
  };

  const simulateBotResponse = (text, options = null, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage({ sender: 'bot', text, options });
    }, delay);
  };

  const handleOptionSelect = (option) => {
    // Add user message
    addMessage({ sender: 'user', text: option });

    if (step === 'select_service') {
      setLeadData((prev) => ({ ...prev, service: option }));
      setStep('ask_name');
      simulateBotResponse(`Understood! You're interested in ${option}. To get started, could you please tell me your Full Name?`);
    } else if (option === "Book a Consultation") {
      setLeadData((prev) => ({ ...prev, service: "Consultation" }));
      setStep('ask_name');
      simulateBotResponse("Perfect, let's set up a consultation. First, could you please tell me your Full Name?");
    }
  };

  const handleSendText = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const val = inputValue.trim();
    addMessage({ sender: 'user', text: val });
    setInputValue('');

    if (step === 'ask_name') {
      setLeadData((prev) => ({ ...prev, name: val }));
      setStep('ask_phone');
      simulateBotResponse(`Nice to meet you, ${val}! Can I get your primary Contact Phone Number so our representative can reach you?`);
    } else if (step === 'ask_phone') {
      setLeadData((prev) => ({ ...prev, phone: val }));
      setStep('ask_email');
      simulateBotResponse("Got it. And what is your Email Address? We will send compliance checklists and details there.");
    } else if (step === 'ask_email') {
      const finalEmail = val;
      const updatedLead = {
        ...leadData,
        email: finalEmail,
        id: `lead_${Date.now().toString().slice(-6)}`,
        source: 'Live Chat Assistant',
        status: 'New Enquiry',
        createdDate: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        })
      };

      setLeadData(updatedLead);
      setStep('finished');

      // Save to LocalStorage
      try {
        const currentLeads = JSON.parse(localStorage.getItem('mar_crm_leads')) || [];
        localStorage.setItem('mar_crm_leads', JSON.stringify([updatedLead, ...currentLeads]));
        // Dispatch custom event to notify CRM/Dashboard of new leads
        window.dispatchEvent(new Event('leadsUpdated'));
      } catch (err) {
        console.error("Error saving lead in LocalStorage", err);
      }

      simulateBotResponse(
        `Thank you so much! I've registered your request for ${updatedLead.service}. One of our senior Chartered Accountants will contact you shortly.`,
        ["View Full Services", "Book Consultation Form"]
      );
    } else if (step === 'finished') {
      if (val.toLowerCase().includes('service')) {
        window.location.href = '/services';
      } else if (val.toLowerCase().includes('consultation')) {
        window.location.href = '/consultation';
      } else {
        simulateBotResponse("Thank you. Please feel free to navigate using the main menu, or book a structured consultation via our Consultation page.");
      }
    }
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 font-sans">
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg focus:outline-none transition-colors ${
          isOpen ? 'bg-navy-light hover:bg-navy' : 'bg-navy hover:bg-navy-light'
        }`}
        aria-label="Open support chat demo"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-[340px] md:w-[380px] h-[500px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(20,33,61,0.15)] border border-customborder overflow-hidden flex flex-col z-50"
          >
            {/* Header */}
            <div className="bg-navy p-4 flex items-center justify-between text-white border-b border-navy-light">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center font-bold text-navy text-sm font-serif">
                  MAR
                </div>
                <div>
                  <h4 className="text-sm font-bold leading-tight font-serif text-white">M A Ravjani & Co.</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-light font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse"></span>
                    <span>Demo Assistant</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close Chat" className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-lightblue/40 space-y-4 custom-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.sender === 'user'
                        ? 'bg-royal text-white rounded-tr-none'
                        : 'bg-white text-darktext border border-customborder rounded-tl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.options && (
                    <div className="flex flex-wrap gap-2 mt-2 max-w-[90%]">
                      {msg.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionSelect(opt)}
                          className="bg-white border border-royal text-royal hover:bg-royal hover:text-white transition-colors text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1 bg-white border border-customborder rounded-full px-3 py-1.5 w-14 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-royal rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-royal rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-royal rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Disclaimer strip */}
            <div className="px-4 py-1.5 bg-cream text-[10px] text-mutedtext text-center border-t border-customborder select-none leading-tight">
              ⚠️ Frontend demonstration only. Do not submit actual financial documents.
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendText} className="p-3 border-t border-customborder bg-white flex items-center gap-2">
              <div className="relative flex-1">
                {step === 'ask_name' && <User className="w-4 h-4 text-royal absolute left-3 top-3" />}
                {step === 'ask_phone' && <Phone className="w-4 h-4 text-royal absolute left-3 top-3" />}
                {step === 'ask_email' && <Mail className="w-4 h-4 text-royal absolute left-3 top-3" />}
                
                <input
                  type={step === 'ask_email' ? 'email' : step === 'ask_phone' ? 'tel' : 'text'}
                  disabled={step === 'select_service'}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    step === 'select_service'
                      ? "Select an option above..."
                      : step === 'ask_name'
                      ? "Type your name..."
                      : step === 'ask_phone'
                      ? "Type your phone number..."
                      : step === 'ask_email'
                      ? "Type your email address..."
                      : "Type a message..."
                  }
                  className={`w-full text-sm pl-3 pr-8 py-2.5 bg-lightblue/30 border border-customborder rounded-xl focus:outline-none focus:border-royal transition-all ${
                    step !== 'select_service' && step !== 'finished' ? 'pl-9' : 'pl-3'
                  }`}
                />
              </div>
              <button
                type="submit"
                disabled={step === 'select_service' || !inputValue.trim()}
                className="bg-navy hover:bg-royal text-white w-10 h-10 rounded-xl flex items-center justify-center disabled:opacity-50 disabled:bg-slate-200 transition-colors"
                aria-label="Send message"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default LiveChatWidget;
