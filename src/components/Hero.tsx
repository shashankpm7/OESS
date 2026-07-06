import React from "react";
import { motion } from "motion/react";
import { Shield, Sparkles, Compass, Map, Layers, Cpu, ArrowDown } from "lucide-react";

interface HeroProps {
  onExploreProducts: () => void;
  onContactUs: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts, onContactUs }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  const stats = [
    { label: "Construction Projects", value: "850+", icon: Layers },
    { label: "Engineering Offices", value: "120+", icon: Compass },
    { label: "Specialized Engineers", value: "45+", icon: Cpu },
    { label: "Area Monitored (K+ Sq.m)", value: "320+", icon: Map },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col justify-center items-center py-20 px-4 md:px-8 overflow-hidden bg-transparent"
    >
      {/* Immersive background decoration with blurs and glass glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-orange/10 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-brand-green/10 filter blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-navy-light/10 filter blur-[180px] pointer-events-none" />

      {/* Decorative Blueprint grid overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,_#000_70%,_transparent_100%)] pointer-events-none"
        id="grid-blueprint-overlay"
      />

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center gap-8 relative z-10">
        {/* Centered Copywriting & Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full flex flex-col items-center text-center gap-6"
          id="hero-copywriting"
        >
          {/* Main Display Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl lg:text-6.5xl font-bold leading-[1.15] text-slate-950 tracking-tight"
          >
            Onsite Engineering <br />
            <span className="bg-gradient-to-r from-brand-accent via-brand-accent/90 to-brand-accent/80 bg-clip-text text-transparent">
              Solution & Services
            </span>
          </motion.h1>

          {/* Subtext description */}
          <motion.div
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-600 font-sans max-w-2xl leading-relaxed font-light mx-auto flex flex-col gap-4"
          >
            <p>
              We are the Surveying Experts who empowers business owners and project leaders through dedicated support.
            </p>
            <p>
              We are the official and exclusive distributor of <span className="text-slate-900 font-semibold">CHCNAV</span>, a global leader in professional GNSS devices and high-precision surveying systems.
            </p>
          </motion.div>



          {/* Call to actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4 justify-center"
          >
            <button
              onClick={onExploreProducts}
              className="px-8 py-4 bg-gradient-to-r from-brand-orange to-amber-500 hover:from-brand-orange hover:to-orange-500 text-white font-display font-bold rounded-2xl shadow-[0_8px_30px_rgba(241,142,28,0.25)] hover:shadow-[0_12px_35px_rgba(241,142,28,0.35)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Explore Instruments</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <button
              onClick={onContactUs}
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 font-display font-bold rounded-2xl border border-slate-200 hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
            >
              <span>Consult an Engineer</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative scroll down indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-1 select-none text-slate-400 hover:text-slate-800 transition-colors"
        onClick={onExploreProducts}
      >
        <span className="text-[10px] tracking-[0.2em] font-display font-medium uppercase">
          Scroll to explore
        </span>
        <ArrowDown className="w-4 h-4 text-brand-orange" />
      </motion.div>
    </section>
  );
};
