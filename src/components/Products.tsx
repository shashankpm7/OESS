import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Compass,
  Cpu,
  Layers,
  MapPin,
  Camera,
  RotateCw,
  Search,
  Filter,
  BadgeAlert,
  Shield,
  Zap,
  Tag,
  FileText,
  Clock,
  BatteryCharging,
  Eye,
  Settings,
  ArrowRight,
  Satellite,
  Target
} from "lucide-react";
import { Product, Accessory } from "../types";

interface ProductsProps {
  onInquireProduct: (productName: string) => void;
  onViewProductDetail?: (productId: string) => void;
}

export const Products: React.FC<ProductsProps> = ({ onInquireProduct, onViewProductDetail }) => {
  const [activeFlagshipTab, setActiveFlagshipTab] = useState<string>("i93");
  const [accessorySearch, setAccessorySearch] = useState<string>("");
  const [accessoryFilter, setAccessoryFilter] = useState<string>("all");

  // FLAGSHIP PRODUCTS (From scraped data)
  const flagshipProducts: Product[] = [
    {
      id: "i93",
      name: "CHCNAV i93 Advanced IMU-RTK with Visual Surveying",
      category: "gnss",
      price: 39000,
      badge: "Flagship / Golden Warranty",
      description: "Combines advanced GNSS, IMU, and dual-camera video-photogrammetry to deliver a superior user experience. Its 3D visual stakeout and offset measurement features boost efficiency on construction sites. Powered by the CHCNAV iStar algorithm, it uses multi-band GNSS channels and hybrid positioning for reliable accuracy in challenging environments.",
      features: [
        "Visual Surveying: Dual cameras extract survey-grade 3D coordinates.",
        "Visual Stakeout: Immersive AR guidance on screen.",
        "3D Modeling: Seamless joint building modeling with panoramic video capture.",
        "Auto-IMU: 200 Hz pole tilt compensation with no manual initialization."
      ],
      benefits: [
        { title: "AR Visual Stakeout", desc: "Guided by a clear, bold directional arrow and real-time distance to the stakeout point marked directly on the ground." },
        { title: "3D Visual Surveying", desc: "Get coordinates from video in hard-to-reach, signal-obstructed, or hazardous areas like near power poles." },
        { title: "Auto-IMU pole tilt compensation", desc: "Maintains 3 cm accuracy even with a 60-degree pole tilt, simplifying setups." },
        { title: "1408-Channel Superior GNSS", desc: "Supports GPS, GLONASS, Galileo, BeiDou, QZSS, SBAS with a 96% reliable fix rate in solar activity." }
      ],
      useCases: ["Topographic Surveying", "Boundary Mapping", "As-Built Survey", "3D Building Facade Modeling"],
      specifications: {
        "Channels": "1408 Channels",
        "Positioning": "Full GNSS constellation track",
        "IMU Sensor": "200 Hz Auto-IMU tilt compensation",
        "Precision Max": "0.8 cm Horizontal / 1.5 cm Vertical",
        "Dual Camera": "Survey-grade video-photogrammetry",
        "Battery Life": "Up to 34 hours (RTK Rover mode)",
        "Weight / Size": "1.15 kg / 152 mm x 81 mm"
      }
    },
    {
      id: "cts100",
      name: "CHCNAV CTS-A100 Android-Powered Total Station",
      category: "total-station",
      price: 29000,
      badge: "Ultimate Precision",
      description: "High-performance EDM combined with an Android OS operating system for professional surveying and engineering. High-class construction and a digital electronic bubble streamline setups. Preloaded LandStar software integrates CAD stakeouts and MetaCAD engine for fast field adjustments.",
      features: [
        "High-Performance EDM: 2\" angular accuracy and up to 1500 m in reflectorless mode.",
        "Android OS: 5\" HD sunlight-readable touchscreen for intuitive operation.",
        "Powerful Processor: Qualcomm octa-core processor with 3 GB RAM.",
        "Rugged Housing: IP55 dust and water resistance."
      ],
      benefits: [
        { title: "High-Performance EDM", desc: "Measures up to 5000 m with prism and 1500 m reflectorless, minimizing setups." },
        { title: "Advanced Dual-Axis Compensation", desc: "Corrects alignment errors on uneven terrains, ensuring high measurement stability." },
        { title: "Integrated LandStar Software", desc: "Enables direct CAD stakeout and modification on base maps in the field." },
        { title: "Qualcomm Octa-Core Processing", desc: "Processes massive datasets, calculations, and active base maps without lagging." }
      ],
      useCases: ["Boundary Surveying", "Building Construction Surveys", "High-Precision Civil Stakeout"],
      specifications: {
        "Accuracy": "2\" Angular accuracy",
        "Reflectorless Range": "Up to 1500 meters",
        "Prism Range": "Up to 5000 meters",
        "Operating System": "Android OS (Intuitive Customization)",
        "Processor": "Qualcomm Octa-Core, 3GB RAM / 32GB ROM",
        "Display Panel": "5.0\" HD high-brightness sunlight panel",
        "Environmental": "IP55 dust and water proof design"
      }
    },
    {
      id: "rs10",
      name: "CHCNAV RS10 Handheld SLAM 3D Laser Scanner + GNSS RTK",
      category: "scanner",
      price: 49000,
      badge: "Slam Laser / Next Gen",
      description: "Integrates GNSS RTK, LiDAR scanning, and visual SLAM technologies into a single lightweight platform. Designed to capture georeferenced 3D point clouds in real-time, it enables surveyors to measure both indoor and outdoor spaces continuously, even when GNSS signals are weak or unavailable.",
      features: [
        "LiDAR + SLAM: 1 cm relative accuracy with real-time field mapping.",
        "Dual Battery Hot-Swap: Uninterrupted operations with 60 mins runtime per cell.",
        "Loop-Free Workflows: No traditional loop closures required in the field.",
        "Smart Software: Real-time point clouds in SmartGo & CoPre."
      ],
      benefits: [
        { title: "GNSS RTK & SLAM Fusion", desc: "Seamlessly transition between open spaces and indoor or underground locations." },
        { title: "5 cm Absolute Accuracy", desc: "Maintains high-grade georeferenced accuracy using a 4th-gen helix antenna." },
        { title: "Real-Time SLAM Mapping", desc: "Watch the georeferenced point cloud build in the field with instant coverage feedback." },
        { title: "Versatile Applications", desc: "Essential for BIM, forestry volume, power line clearances, and underground utility tunnels." }
      ],
      useCases: ["BIM Modelling", "Forestry Inventory", "Power Line Inspections", "Underground Utility & Mine Mapping"],
      specifications: {
        "Absolute Accuracy": "5 cm (using GNSS and SLAM fusion)",
        "Relative Accuracy": "1 cm (high-density LiDAR scans)",
        "LiDAR Sensor": "High-speed multi-return laser scanner",
        "Mapping Feedback": "Real-time georeferenced point cloud in field",
        "Power Management": "Hot-swappable batteries (60 mins per charge)",
        "Protection Rating": "IP64 ruggedized and dust proof",
        "Weight": "Super lightweight design for easy handholding"
      }
    }
  ];

  // ACCESSORIES AND SHOWN SHOP ITEMS (From scraped data)
  const accessories: Accessory[] = [
    { id: "ertk30", name: "GNSS eRTK 30", price: 39000, originalPrice: 45000, discount: "-13%" },
    { id: "e80m60", name: "GNSS System E80 – M60", price: 29000, originalPrice: 39000, discount: "-26%" },
    { id: "ertk25", name: "GNSS eRTK25", price: 39000, originalPrice: 45000, discount: "-13%" },
    { id: "e800", name: "E800 GNSS System", price: 39000 },
    { id: "ehls2", name: "eHLS2 3D Scanner", price: 0 }, // Call for quote
    { id: "staff5", name: "5 Meters Heavy Aluminum Staff", price: 298, originalPrice: 350, discount: "-15%" },
    { id: "staff7", name: "7M Aluminum staff / width 7cm", price: 380, originalPrice: 450, discount: "-16%" },
    { id: "prism_mini", name: "ADS108-2(1) mini prism", price: 638, originalPrice: 750, discount: "-15%" },
    { id: "prism_ak13", name: "AK13 prism set", price: 553, originalPrice: 650, discount: "-15%" },
    { id: "adaptor_al1", name: "AL-1 GPS adaptor", price: 213, originalPrice: 250, discount: "-15%" },
    { id: "adaptor_al3", name: "AL-3 Rotating Adapter", price: 213, originalPrice: 250, discount: "-15%" },
    { id: "prism_360", name: "AY 360° prism set", price: 553, originalPrice: 650, discount: "-15%" }
  ];

  const filteredAccessories = accessories.filter((acc) => {
    // Search matching
    const matchesSearch = acc.name.toLowerCase().includes(accessorySearch.toLowerCase());
    
    // Category matching
    if (accessoryFilter === "all") return matchesSearch;
    if (accessoryFilter === "gnss") {
      return matchesSearch && (acc.name.toLowerCase().includes("gnss") || acc.name.toLowerCase().includes("ertk"));
    }
    if (accessoryFilter === "staff") {
      return matchesSearch && acc.name.toLowerCase().includes("staff");
    }
    if (accessoryFilter === "optical") {
      return matchesSearch && (acc.name.toLowerCase().includes("prism") || acc.name.toLowerCase().includes("adaptor") || acc.name.toLowerCase().includes("adapter"));
    }
    return matchesSearch;
  });

  const selectedProduct = flagshipProducts.find((p) => p.id === activeFlagshipTab) || flagshipProducts[0];

  return (
    <section
      id="products"
      className="relative py-24 px-4 md:px-8 bg-transparent scroll-mt-[128px] sm:scroll-mt-[102px]"
    >
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-brand-orange/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-brand-green/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mb-16 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 select-none">
            <span className="w-8 h-[2px] bg-brand-green" />
            <span className="font-display font-bold text-xs tracking-widest text-brand-green uppercase">
              Our Equipment Ecosystem
            </span>
            <span className="w-8 h-[2px] bg-brand-green" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Advanced Surveying Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans font-light">
            Providing high-precision CHCNAV hardware combined with reliable local warranties and 24-hour delivery inside Oman.
          </p>
        </div>

        {/* ================= PRODUCT CATEGORIES GRID ================= */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Card 1: Total Stations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="group relative bg-white border border-slate-200 hover:border-brand-accent/40 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_32px_rgba(190,187,49,0.06)] overflow-hidden text-left"
          >
            {/* Visual glow element on hover */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-brand-accent/5 filter blur-2xl group-hover:bg-brand-accent/10 transition-colors duration-300" />
            
            <div>
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-4 select-none group-hover:scale-110 transition-transform duration-300">
                <Target className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight mb-2 group-hover:text-brand-accent transition-colors duration-300">
                Total Stations
              </h3>
              <p className="text-xs text-slate-500 font-sans mb-6">
                Featuring the Android-powered CHCNAV CTS-A100 total station with up to 1500 m reflectorless range.
              </p>
            </div>

            <div className="flex flex-col gap-2 w-full">
              <button
                onClick={() => onViewProductDetail?.("cts-a100")}
                className="w-full py-3 px-4 bg-brand-orange hover:bg-brand-orange/90 text-white font-display font-bold text-xs rounded-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer shadow-md"
              >
                <span>View Specs &amp; Features</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onInquireProduct("Total Stations (CTS-A100)")}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-950 font-display font-bold text-xs rounded-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Inquire price</span>
              </button>
            </div>
          </motion.div>

          {/* Card 2: GNSS Receivers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="group relative bg-white border border-slate-200 hover:border-brand-accent/40 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_32px_rgba(190,187,49,0.06)] overflow-hidden text-left"
          >
            {/* Visual glow element on hover */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-brand-accent/5 filter blur-2xl group-hover:bg-brand-accent/10 transition-colors duration-300" />
            
            <div>
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-4 select-none group-hover:scale-110 transition-transform duration-300">
                <Satellite className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight mb-6 group-hover:text-brand-accent transition-colors duration-300">
                GNSS Receivers
              </h3>
            </div>

            <button
              onClick={() => onInquireProduct("GNSS Receivers (i93)")}
              className="w-full py-3 px-4 bg-slate-900 hover:bg-brand-accent text-white hover:text-slate-950 font-display font-bold text-xs rounded-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer shadow-md"
            >
              <span>Inquire GNSS Receivers</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Card 3: 3D Scanners */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="group relative bg-white border border-slate-200 hover:border-brand-accent/40 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_32px_rgba(190,187,49,0.06)] overflow-hidden text-left"
          >
            {/* Visual glow element on hover */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-brand-accent/5 filter blur-2xl group-hover:bg-brand-accent/10 transition-colors duration-300" />
            
            <div>
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-4 select-none group-hover:scale-110 transition-transform duration-300">
                <Layers className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight mb-6 group-hover:text-brand-accent transition-colors duration-300">
                3D Scanners
              </h3>
            </div>

            <button
              onClick={() => onInquireProduct("3D Scanners (RS10)")}
              className="w-full py-3 px-4 bg-slate-900 hover:bg-brand-accent text-white hover:text-slate-950 font-display font-bold text-xs rounded-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer shadow-md"
            >
              <span>Inquire 3D Scanners</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>



        {/* ================= ACCESSORY CATALOGUE SECTION REMOVED ================= */}

      </div>
    </section>
  );
};
