import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Mail, Globe, Search, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { Logo } from "./Logo";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isSurveyingSubmenuOpen, setIsSurveyingSubmenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "products", label: "Products" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact Us" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 bg-white flex flex-col shadow-sm border-b border-slate-200"
      id="main-navigation-header"
    >
      {/* Top micro bar for corporate info */}
      <div className="w-full bg-slate-50 text-slate-600 py-2 px-4 md:px-8 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center text-xs gap-2 select-none relative">
        <div className="flex items-center gap-4">
          <a
            href="mailto:sales@oessoman.com"
            className="flex items-center gap-1.5 hover:text-brand-orange transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-brand-orange" />
            <span>sales@oessoman.com</span>
          </a>
          <a
            href="tel:0560604670"
            className="flex items-center gap-1.5 hover:text-brand-green transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brand-green" />
            <span>+968 0560604670</span>
          </a>
        </div>
      </div>

      {/* Main Solid Navbar */}
      <nav
        className="w-full bg-white py-3"
        id="main-navigation"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo Brand Block */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("home");
            }}
            className="hover:opacity-95 transition-opacity"
            aria-label="Onsite Engineering Solution & Services homepage"
          >
            <Logo size={42} />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              if (link.id === "products") {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={() => {
                      setIsProductsOpen(false);
                      setIsSurveyingSubmenuOpen(false);
                    }}
                  >
                    <button
                      onClick={() => handleLinkClick("products")}
                      className={`relative px-4 py-2 rounded-full font-display text-sm font-medium tracking-wide transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                        activeSection === "products"
                          ? "text-brand-orange bg-blue-50/80 shadow-[inset_0_1px_1px_rgba(59,130,246,0.1)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isProductsOpen ? "rotate-180" : ""}`} />
                      {activeSection === "products" && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-brand-orange rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {isProductsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(15,37,63,0.08)] py-2 z-50 text-left"
                        >
                          <div
                            className="relative"
                            onMouseEnter={() => setIsSurveyingSubmenuOpen(true)}
                            onMouseLeave={() => setIsSurveyingSubmenuOpen(false)}
                          >
                            <button
                              className="w-full px-4 py-2.5 text-xs sm:text-sm text-slate-700 hover:text-brand-orange hover:bg-slate-50 transition-colors flex items-center justify-between font-sans font-medium text-left cursor-pointer"
                              onClick={() => {
                                handleLinkClick("products");
                                setIsProductsOpen(false);
                              }}
                            >
                              <span>Surveying and Construction</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            </button>

                            {/* Submenu for Surveying and Construction */}
                            <AnimatePresence>
                              {isSurveyingSubmenuOpen && (
                                <motion.div
                                  initial={{ opacity: 0, x: -5, scale: 0.95 }}
                                  animate={{ opacity: 1, x: 0, scale: 1 }}
                                  exit={{ opacity: 0, x: -5, scale: 0.95 }}
                                  transition={{ duration: 0.12 }}
                                  className="absolute left-full top-0 ml-1 w-52 rounded-2xl bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(15,37,63,0.08)] py-2 z-50 text-left"
                                >
                                  <button
                                    onClick={() => {
                                      handleLinkClick("product-cts-a100");
                                      setIsProductsOpen(false);
                                      setIsSurveyingSubmenuOpen(false);
                                    }}
                                    className="w-full px-4 py-2 text-xs sm:text-sm text-slate-600 hover:text-brand-orange hover:bg-slate-50 transition-colors font-sans font-normal text-left cursor-pointer"
                                  >
                                    Total Stations
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleLinkClick("products");
                                      setIsProductsOpen(false);
                                      setIsSurveyingSubmenuOpen(false);
                                    }}
                                    className="w-full px-4 py-2 text-xs sm:text-sm text-slate-600 hover:text-brand-orange hover:bg-slate-50 transition-colors font-sans font-normal text-left cursor-pointer"
                                  >
                                    GNSS Receivers
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleLinkClick("products");
                                      setIsProductsOpen(false);
                                      setIsSurveyingSubmenuOpen(false);
                                    }}
                                    className="w-full px-4 py-2 text-xs sm:text-sm text-slate-600 hover:text-brand-orange hover:bg-slate-50 transition-colors font-sans font-normal text-left cursor-pointer"
                                  >
                                    3D Scanners
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-4 py-2 rounded-full font-display text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    activeSection === link.id
                      ? "text-brand-orange bg-blue-50/80 shadow-[inset_0_1px_1px_rgba(59,130,246,0.1)]"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-brand-orange rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action Block */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search Box Trigger */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-slate-500 hover:text-slate-900 rounded-full bg-slate-100/80 border border-slate-200/50 transition-colors"
                aria-label="Search catalog"
              >
                <Search className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute right-0 mt-2 w-64 p-2 glass-card rounded-2xl z-50 border border-slate-200"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Search products/specs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-white rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:border-brand-orange"
                      />
                      <button
                        onClick={() => {
                          onNavigate("products");
                          setSearchOpen(false);
                        }}
                        className="p-1.5 bg-brand-orange text-white rounded-xl hover:bg-brand-orange/95"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => handleLinkClick("contact")}
              className="px-5 py-2.5 bg-gradient-to-r from-brand-orange to-amber-500 hover:to-orange-500 text-white rounded-full font-display text-sm font-semibold tracking-wide shadow-[0_4px_20px_rgba(241,142,28,0.3)] hover:shadow-[0_6px_25px_rgba(241,142,28,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-xl bg-slate-100 border border-slate-200/40"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Screen Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden w-full bg-white overflow-hidden border-t border-slate-200"
              id="mobile-navigation-drawer"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => {
                  if (link.id === "products") {
                    return (
                      <div key={link.id} className="w-full flex flex-col gap-1">
                        <button
                          onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                          className={`w-full text-left py-3 px-4 rounded-xl font-display text-base font-semibold transition-all flex items-center justify-between ${
                            activeSection === link.id
                              ? "text-brand-orange bg-blue-50/50 border-l-4 border-brand-orange"
                              : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                          }`}
                        >
                          <span>{link.label}</span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${isMobileProductsOpen ? "rotate-180" : ""}`} />
                        </button>
                        
                        <AnimatePresence>
                          {isMobileProductsOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-4 flex flex-col gap-1 overflow-hidden border-l border-slate-100 ml-4"
                            >
                              <div className="py-2 flex flex-col gap-1">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-3 py-1">
                                  Surveying and Construction
                                </span>
                                <button
                                  onClick={() => {
                                    handleLinkClick("product-cts-a100");
                                    setIsMobileMenuOpen(false);
                                  }}
                                  className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-all font-medium"
                                >
                                  Total Stations
                                </button>
                                <button
                                  onClick={() => {
                                    handleLinkClick("products");
                                    setIsMobileMenuOpen(false);
                                  }}
                                  className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-all font-medium"
                                >
                                  GNSS Receivers
                                </button>
                                <button
                                  onClick={() => {
                                    handleLinkClick("products");
                                    setIsMobileMenuOpen(false);
                                  }}
                                  className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-all font-medium"
                                >
                                  3D Scanners
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={link.id}
                      onClick={() => handleLinkClick(link.id)}
                      className={`w-full text-left py-3 px-4 rounded-xl font-display text-base font-semibold transition-all ${
                        activeSection === link.id
                          ? "text-brand-orange bg-blue-50/50 border-l-4 border-brand-orange"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
                
                <div className="h-[1px] bg-slate-200/60 my-2" />
                
                <div className="flex flex-col gap-3 px-4">
                  <a
                    href="mailto:sales@oessoman.com"
                    className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-brand-orange transition-colors"
                  >
                    <Mail className="w-4 h-4 text-brand-orange" />
                    <span>sales@oessoman.com</span>
                  </a>
                  <a
                    href="tel:0560604670"
                    className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-brand-green transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-green" />
                    <span>+968 0560604670</span>
                  </a>
                </div>

                <button
                  onClick={() => handleLinkClick("contact")}
                  className="w-full mt-2 py-3 bg-gradient-to-r from-brand-orange to-amber-500 text-white rounded-xl font-display text-center font-bold shadow-lg"
                >
                  Request Callback
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
