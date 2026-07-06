import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, ShieldAlert, Award, Compass, Layers, Milestone } from "lucide-react";

export const About: React.FC = () => {
  const corePillars = [
    {
      title: "Reliability",
      desc: "Supplying proven, rugged products that perform flawlessly under extreme site conditions in Oman.",
      color: "text-brand-green border-brand-green/20 bg-brand-green/5",
      icon: Award,
    },
    {
      title: "Results",
      desc: "Focusing on technical excellence and selection guidance to ensure consistent outcome success.",
      color: "text-brand-orange border-brand-orange/20 bg-brand-orange/5",
      icon: CheckCircle2,
    },
    {
      title: "On Time",
      desc: "Committed to prompt 24-hour deliveries and instantaneous support to keep your project on schedule.",
      color: "text-slate-700 border-slate-200 bg-slate-100",
      icon: Milestone,
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 px-4 md:px-8 bg-transparent overflow-hidden scroll-mt-[128px] sm:scroll-mt-[102px]"
    >
      {/* Decorative gradients */}
      <div className="absolute top-1/3 right-10 w-80 h-80 rounded-full bg-brand-green/5 filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-80 h-80 rounded-full bg-brand-orange/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Mission, Story, and Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start text-left gap-6"
            id="about-content"
          >


            {/* Main Title */}
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              A comprehensive approach to <br />
              <span className="text-brand-accent">Oman's engineering landscapes</span>
            </h2>

            {/* Descriptive paragraphs */}
            <div className="flex flex-col gap-4 text-slate-600 font-sans font-light text-base sm:text-lg leading-relaxed">
              <p>
                We are an <span className="text-slate-900 font-semibold">Oman-based company</span> providing complete solutions in surveying equipment, water line products, and general trading. We work with multiple global brands, giving our clients the flexibility to choose the right technology for their specific project needs rather than being limited to a single manufacturer.
              </p>
              <p>
                From advanced surveying instruments and underground utility detection systems to water line solutions and trading support, we focus on supplying proven products that perform well in real site conditions across Oman.
              </p>
              <p className="text-sm border-l-2 border-brand-orange pl-4 text-slate-500 italic">
                "Our strength lies in technical understanding, local market knowledge, and long-term client support. We do not just sell products. We help our clients select the right solutions, provide guidance, and ensure they get consistent results on site."
              </p>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Core Value Cards (Bento Boxes) */}
          <div className="lg:col-span-5 flex flex-col gap-5 w-full">
            {corePillars.map((pillar, index) => {
              const PillarIcon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.15 }}
                  className="p-6 rounded-2xl bg-white relative overflow-hidden group hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all flex gap-4 text-left border border-slate-200"
                  id={`about-card-${index}`}
                >
                  {/* Decorative faint pattern */}
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/[0.01] filter blur-xl pointer-events-none group-hover:bg-white/[0.03] transition-colors" />

                  {/* Left Icon Panel */}
                  <div className={`shrink-0 p-3 h-12 w-12 rounded-xl flex items-center justify-center border ${pillar.color} transition-transform group-hover:scale-110`}>
                    <PillarIcon className="w-5 h-5" />
                  </div>

                  {/* Right Text Panel */}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-brand-orange transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
