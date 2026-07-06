import React from "react";
import { motion } from "motion/react";
import { Truck, Users, HelpCircle, Calendar, ShieldCheck, ClipboardCheck } from "lucide-react";

export const Services: React.FC = () => {
  const serviceGuarantees = [
    {
      title: "Delivery in 24H To anywhere in Oman",
      desc: "Prompt logistics networks that guarantee physical instruments arrive directly at your construction site within 24 hours of purchase.",
      icon: Truck,
      color: "text-brand-orange border-brand-orange/20 bg-brand-orange/5",
    },
    {
      title: "Specialized Engineers",
      desc: "Certified, field-proven surveying experts and technicians available to assist in software configurations and calibration.",
      icon: Users,
      color: "text-brand-green border-brand-green/20 bg-brand-green/5",
    },
    {
      title: "Unlimited Support",
      desc: "Comprehensive around-the-clock telephone, remote, and physical assistance to handle any software blockages on site.",
      icon: HelpCircle,
      color: "text-slate-700 border-slate-200 bg-slate-100",
    },
    {
      title: "Free On-Site Trial Completely Free",
      desc: "Validate our technology before making commitments. We dispatch an engineer with the device directly to your site for a real-condition trial.",
      icon: ClipboardCheck,
      color: "text-brand-green border-brand-green/20 bg-brand-green/5",
    },
    {
      title: "Installment Payment Available",
      desc: "Adapt payment cycles directly to your project budgets. Flexible installments structured according to the duration that suits you.",
      icon: Calendar,
      color: "text-brand-orange border-brand-orange/20 bg-brand-orange/5",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-24 px-4 md:px-8 bg-transparent overflow-hidden scroll-mt-[128px] sm:scroll-mt-[102px]"
    >
      {/* Dynamic background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-navy-light/10 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mb-16 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 select-none">
            <span className="w-8 h-[2px] bg-brand-orange" />
            <span className="font-display font-bold text-xs tracking-widest text-brand-orange uppercase">
              Our Service Standards
            </span>
            <span className="w-8 h-[2px] bg-brand-orange" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Comprehensive Customer Guarantees
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans font-light">
            We do not just sell products. We help our clients select the right solutions, provide guidance, and ensure they get consistent results on site.
          </p>
        </div>

        {/* Bento Grid layout for 5 guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 w-full">
          {serviceGuarantees.map((item, index) => {
            const Icon = item.icon;
            // Standardizing card spans to create a rhythmic bento grid:
            // First 3 items take 2 columns on medium screen.
            // Last 2 items take 3 columns on medium screen.
            const colSpan = index < 3 ? "md:col-span-2" : "md:col-span-3";

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${colSpan} bg-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200 hover:border-slate-300 group transition-all relative overflow-hidden text-left hover:shadow-xl hover:bg-slate-50`}
                id={`service-bento-${index}`}
              >
                {/* Visual accent background blur */}
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/[0.01] filter blur-2xl pointer-events-none group-hover:bg-white/[0.03] transition-colors" />

                <div className="flex flex-col gap-5">
                  <div className={`p-3.5 rounded-xl border w-fit flex items-center justify-center transition-transform group-hover:scale-110 ${item.color} select-none`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-between select-none">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                    Guarantee 0{index + 1}
                  </span>
                  <span className="text-[10px] text-brand-orange font-bold font-display group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                    <span>Active Status</span>
                    <span>→</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>


        {/* Secondary Info Banner Removed */}

      </div>
    </section>
  );
};
