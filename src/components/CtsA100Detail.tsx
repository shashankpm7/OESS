import React from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Mail,
  ChevronRight,
  Target,
  Cpu,
  Tv,
  Shield,
  CheckCircle2,
  BookmarkCheck,
  Zap,
  HardDrive,
  Maximize2,
  Activity,
  Award
} from "lucide-react";

interface CtsA100DetailProps {
  onBack: () => void;
  onInquire: (productName: string) => void;
}

export const CtsA100Detail: React.FC<CtsA100DetailProps> = ({ onBack, onInquire }) => {
  const mainFeatures = [
    {
      title: "High-Performance EDM",
      desc: "2\" angular accuracy and up to 1500 m in reflectorless mode.",
      icon: Target,
      color: "bg-brand-orange/10 text-brand-orange border-brand-orange/20"
    },
    {
      title: "Android OS",
      desc: "5\" HD display and intuitive interface for easy operation.",
      icon: Tv,
      color: "bg-brand-green/10 text-brand-green border-brand-green/20"
    },
    {
      title: "Powerful Processor",
      desc: "Qualcomm octa-core processor with 3 GB RAM and 32 GB ROM.",
      icon: Cpu,
      color: "bg-blue-500/10 text-blue-600 border-blue-500/20"
    },
    {
      title: "Durable",
      desc: "IP55-rated for dust and water resistance.",
      icon: Shield,
      color: "bg-slate-500/10 text-slate-700 border-slate-500/20"
    }
  ];

  const benefits = [
    {
      title: "High-Performance EDM",
      desc: "Achieve precise measurements with the CTS-A100’s EDM system, capable of measuring up to 5000 meters with a prism and 1500 meters in reflectorless mode. This range reduces the need for multiple setups, saving valuable time in the field."
    },
    {
      title: "Advanced Dual-Axis Compensation",
      desc: "Ensures automatic correction of vertical and horizontal misalignment across steep slope angles and uneven terrains, securing outstanding reliability and precise angular data."
    },
    {
      title: "Integrated LandStar Software",
      desc: "Comes with LandStar, CHCNAV's powerful surveying field application. Perform direct CAD file imports, line-work stakeout, and real-time electronic alignment checks instantly."
    },
    {
      title: "Android-Based Operating System",
      desc: "Leverages the highly responsive Android OS. It provides an intuitive, user-friendly interface that reduces training times and simplifies data exchange via cloud services and USB ports."
    },
    {
      title: "Optimal User Experience",
      desc: "Equipped with a brilliant, high-brightness 5-inch 1280x720 sunlight-readable touch display and a numerical physical keyboard to handle cold temperatures or gloved operations."
    },
    {
      title: "Durable Design",
      desc: "Features highly protective structural sealing to earn an IP55 rating. It is built to operate reliably in severe dust, humidity, and challenging outdoor Omani heat."
    }
  ];

  const useCases = [
    {
      title: "Boundary Surveying",
      img: "/cts-a100-total-station-boundary-surveying.png",
      placeholderText: "cts-a100-total-station-boundary-surveying"
    },
    {
      title: "Building Surveys",
      img: "/cts-a100-total-station-building-surveys.png",
      placeholderText: "cts-a100-total-station-building-surveys"
    },
    {
      title: "Construction Stakeout",
      img: "/cts-a100-total-station-construction-stakeout.png",
      placeholderText: "cts-a100-total-station-construction-stakeout"
    }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen py-10 px-4 md:px-8 text-left" id="cts-a100-page">
      <div className="max-w-6xl mx-auto">
        
        {/* Breadcrumbs / Back button bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            onClick={onBack}
            className="group flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-brand-orange bg-white border border-slate-200 rounded-full shadow-sm transition-all duration-300 cursor-pointer"
            id="cts-back-button"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Products</span>
          </button>
          
          <div className="flex items-center gap-2 text-xs text-slate-400 font-sans select-none">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span>Products</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-600 font-medium">CHCNAV CTS-A100</span>
          </div>
        </div>

        {/* HERO BLOCK */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm mb-12 relative overflow-hidden">
          {/* Accent decoration glow */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-orange/5 filter blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Title / Info */}
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <span className="px-3.5 py-1.5 bg-brand-orange/10 border border-brand-orange/20 text-brand-orange font-display font-semibold text-xs tracking-wider rounded-full uppercase">
                Premium Instrument Catalog
              </span>
              
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                CHCNAV CTS-A100
              </h1>
              <p className="font-display text-lg sm:text-xl font-medium text-slate-600 leading-relaxed max-w-2xl">
                Android-Powered Total Station for Surveying and Engineering
              </p>
              
              <div className="h-[2px] w-20 bg-brand-orange/60 rounded-full my-1" />

              <h3 className="font-display font-bold text-slate-800 text-sm sm:text-base uppercase tracking-wider mt-4">
                Highlights
              </h3>
              <p className="font-sans font-light text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                The CTS-A100 is a reflectorless total station optimized for efficient fieldwork, featuring the Android OS and CHCNAV’s LandStar software for intuitive, high-performance surveying. Its powerful EDM system offers a range of 5000 m with a prism and 1500 m without a reflector. Its built-in Qualcomm octa-core processor ensures smooth operation. The CTS-A100 is perfect for everyday surveying tasks such as construction layout and topographic mapping, providing accurate and reliable data collection.
              </p>

              <button
                onClick={() => onInquire("CHCNAV CTS-A100 Total Station")}
                className="mt-6 px-6 py-3.5 bg-brand-orange hover:bg-brand-orange/90 text-white font-display font-bold text-sm rounded-xl tracking-wide transition-all shadow-md flex items-center gap-2 group/btn cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Inquire for Price & Quote</span>
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Product Image / Visual Showcase */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative p-6 bg-white border border-slate-100 rounded-2xl w-full max-w-sm aspect-square flex flex-col justify-center items-center overflow-hidden shadow-sm group">
                <img
                  src="/A100.webp"
                  alt="CHCNAV CTS-A100 Total Station"
                  className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500 rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* MAIN FEATURES GRID */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-[2px] bg-brand-green" />
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-tight uppercase">
              Main Features
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mainFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.03)] transition-all flex flex-col items-start text-left gap-4"
                >
                  <div className={`p-3 rounded-xl border ${feature.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="font-sans font-light text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BENEFITS & PERFORMANCE DETAILS */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-[2px] bg-brand-green" />
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-tight uppercase">
              Benefits and Performances
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <div
                key={benefit.title}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 hover:border-brand-orange/30 transition-colors text-left flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-brand-orange">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                    {benefit.title}
                  </h3>
                </div>
                <p className="font-sans font-light text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* USE CASES & PHOTOS */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-[2px] bg-brand-green" />
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 tracking-tight uppercase">
              Use Cases
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col"
              >
                {/* Image panel with fallback overlay */}
                <div className="aspect-[4/3] w-full bg-slate-900 relative flex items-center justify-center p-4">
                  <img
                    src={useCase.img}
                    alt={useCase.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Hide image if fails and let placeholder style shine
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Technical Overlay Specs */}
                  <div className="relative z-10 p-4 border border-white/20 rounded-xl bg-slate-950/70 backdrop-blur-sm text-center w-full h-full flex flex-col justify-center items-center">
                    <Award className="w-8 h-8 text-brand-orange mb-2" />
                    <span className="font-sans text-xs text-white/90 font-medium tracking-wide">
                      {useCase.title}
                    </span>
                    <span className="font-mono text-[9px] text-slate-400 mt-2 block break-all font-light bg-slate-950/50 px-2 py-1 rounded border border-white/10">
                      {useCase.placeholderText}
                    </span>
                  </div>
                </div>
                <div className="p-4 text-center border-t border-slate-100">
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-800">
                    {useCase.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DETAILED SPECIFICATIONS SHEET */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-800">
          <div className="flex items-center gap-3 mb-6">
            <BookmarkCheck className="w-5 h-5 text-brand-orange" />
            <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight uppercase">
              Detailed Specifications
            </h2>
          </div>
          
          <div className="mb-6 pb-6 border-b border-slate-800">
            <h3 className="font-display text-lg sm:text-xl font-bold text-brand-orange">
              CHCNAV CTS-A100
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1">
              Android-Powered Total Station for Surveying and Engineering
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Measurements */}
            <div className="flex flex-col gap-4 text-left">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                <Target className="w-4 h-4 text-brand-green" />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
                  Measurements
                </span>
              </div>
              <div className="flex flex-col gap-3 font-sans text-sm font-light">
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Angular accuracy</span>
                  <span className="font-medium text-white">2″</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Range with prism</span>
                  <span className="font-medium text-white">5000 m max.</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Reflectorless range</span>
                  <span className="font-medium text-white">1500 max.</span>
                </div>
              </div>
            </div>

            {/* Column 2: System & Display */}
            <div className="flex flex-col gap-4 text-left">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                <Cpu className="w-4 h-4 text-brand-green" />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
                  System &amp; Display
                </span>
              </div>
              <div className="flex flex-col gap-3 font-sans text-sm font-light">
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Operating System</span>
                  <span className="font-medium text-white">Android</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Screen size</span>
                  <span className="font-medium text-white">5″</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Screen resolution</span>
                  <span className="font-medium text-white">1280 x 720</span>
                </div>
              </div>
            </div>

            {/* Column 3: Physical */}
            <div className="flex flex-col gap-4 text-left">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                <Zap className="w-4 h-4 text-brand-green" />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
                  Physical &amp; Power
                </span>
              </div>
              <div className="flex flex-col gap-3 font-sans text-sm font-light">
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Weight</span>
                  <span className="font-medium text-white">5.5 kg</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Dimensions</span>
                  <span className="font-medium text-white">195 x 185 x 365 mm</span>
                </div>
                <div className="flex justify-between border-b border-slate-800/40 pb-1">
                  <span className="text-slate-400">Battery life</span>
                  <span className="font-medium text-white">Up to 8 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
