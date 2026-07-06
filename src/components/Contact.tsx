import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, Clock, ShieldCheck, Send, CheckCircle2, Building, MessageSquare } from "lucide-react";

interface ContactProps {
  prefilledProduct: string | null;
  onClearPrefill: () => void;
}

export const Contact: React.FC<ContactProps> = ({ prefilledProduct, onClearPrefill }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Product Order",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Triggered when a product is clicked for inquiry
  useEffect(() => {
    if (prefilledProduct) {
      setFormData((prev) => ({
        ...prev,
        subject: "Product Order",
        message: `Hello Onsite Engineering Team,\n\nI am interested in requesting a detailed quote and organizing a free on-site trial for the following item: "${prefilledProduct}".\n\nPlease contact me at your earliest convenience.\n\nBest regards,`
      }));
    }
  }, [prefilledProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request (2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      onClearPrefill();
    }, 1800);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "Product Order",
      message: ""
    });
    setSubmitSuccess(false);
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 md:px-8 bg-transparent overflow-hidden scroll-mt-[128px] sm:scroll-mt-[102px]"
    >
      {/* Visual neon background lights */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-brand-orange/5 filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 rounded-full bg-brand-green/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mb-16 mx-auto flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 select-none">
            <span className="w-8 h-[2px] bg-brand-orange" />
            <span className="font-display font-bold text-xs tracking-widest text-brand-orange uppercase">
              Get In Touch
            </span>
            <span className="w-8 h-[2px] bg-brand-orange" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Consult Our Engineering Desk
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans font-light">
            Our specialized team of surveying engineers is happy to serve you around the clock. Let us help select the right equipment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-panel-wrapper">
          
          {/* Left Column: Official Coordinates & Work Hours */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="lg:col-span-5 flex flex-col justify-center gap-8 h-full"
            id="contact-info-column"
          >
            <div className="flex flex-col gap-6 text-left">
              <span className="font-display font-bold text-sm tracking-widest text-brand-green uppercase">
                At your service
              </span>
            </div>

            {/* Quick Contacts & Timings Grouped Block */}
            <div className="flex flex-col gap-4 text-left">
              {/* Email Card */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200/60 bg-white/60 hover:border-slate-300 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.01)]">
                <div className="p-3 bg-brand-orange/10 rounded-xl text-brand-orange shrink-0 select-none">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">
                    Sales Desk Email
                  </span>
                  <a href="mailto:sales@oessoman.com" className="font-display font-bold text-sm sm:text-base text-slate-900 hover:text-brand-orange transition-colors">
                    sales@oessoman.com
                  </a>
                </div>
              </div>

              {/* Operational timings */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex items-center gap-4 text-left select-none">
                <div className="p-3 bg-brand-orange/10 rounded-xl text-brand-orange shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">
                    Office Operational Timetables
                  </span>
                  <span className="font-display font-bold text-xs sm:text-sm text-slate-900">
                    Saturday - Thursday: 9 AM - 5 PM
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="lg:col-span-7"
            id="contact-form-column"
          >
            <div className="w-full h-full bg-white rounded-[32px] p-6 sm:p-10 relative border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 text-left"
                    id="contact-interactive-form"
                  >
                    <div className="mb-4">
                      <h4 className="font-display font-bold text-lg text-slate-900 mb-1">
                        Send Onsite Engineering a message
                      </h4>
                      <p className="text-xs text-slate-500 font-sans font-light">
                        Fill out the secure form below. All messages are encrypted and routed directly to our desk.
                      </p>
                    </div>

                    {/* Pre-fill warning badge */}
                    {prefilledProduct && (
                      <div className="px-4 py-2 bg-brand-orange/10 border border-brand-orange/20 rounded-xl flex items-center justify-between text-[11px] text-brand-orange">
                        <span className="font-medium">Prefilling inquiry context for: "{prefilledProduct}"</span>
                        <button
                          type="button"
                          onClick={onClearPrefill}
                          className="font-mono text-[9px] font-bold bg-brand-orange/20 px-2 py-0.5 rounded cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="px-4 py-3 rounded-xl text-xs sm:text-sm border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:border-brand-orange"
                        />
                      </div>

                      {/* Corporate Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                          EMAIL ADDRESS
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email ID"
                          className="px-4 py-3 rounded-xl text-xs sm:text-sm border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:border-brand-orange"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone Number */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Phone Number"
                          className="px-4 py-3 rounded-xl text-xs sm:text-sm border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:border-brand-orange"
                        />
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                          Inquiry Subject
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="px-4 py-3 rounded-xl text-xs sm:text-sm border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:border-brand-orange"
                        >
                          <option value="Product Order">Product Order</option>
                          <option value="Press">Press Inquiry</option>
                          <option value="Other">Other Inquiry</option>
                        </select>
                      </div>
                    </div>

                    {/* Message Box */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                        Message Content
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Detail your surveying layout requirements, requested devices, or customized installation schedules here..."
                        className="px-4 py-3 rounded-xl text-xs sm:text-sm border border-slate-200 bg-white text-slate-800 font-sans resize-none focus:outline-none focus:border-brand-orange"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 w-full py-3.5 bg-gradient-to-r from-brand-orange to-amber-500 hover:to-orange-500 disabled:opacity-50 text-white font-display font-bold rounded-xl text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          <span>Transmitting Inquiries...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green flex items-center justify-center mb-6 select-none animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <h4 className="font-display font-bold text-xl text-slate-900 mb-2">
                      Inquiry Transmitted Successfully
                    </h4>
                    
                    <p className="font-sans font-light text-slate-600 text-sm max-w-sm mb-6 leading-relaxed">
                      Thank you for contacting Onsite Engineering. A certified OESS surveying expert has received your inquiry and will contact you via email at <span className="text-slate-900 font-bold font-mono">{formData.email}</span> within 2 hours.
                    </p>

                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-800 font-display font-semibold rounded-xl text-xs tracking-wide transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
