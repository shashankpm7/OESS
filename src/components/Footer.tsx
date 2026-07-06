import React from "react";
import { Facebook, Twitter, Youtube } from "lucide-react";
import { Logo } from "./Logo";

export const Footer: React.FC = () => {
  const handleLinkClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-50 text-slate-600 py-16 px-4 md:px-8 border-t border-slate-200/80 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-84 h-84 rounded-full bg-brand-orange/10 filter blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-84 h-84 rounded-full bg-brand-green/10 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Brand column */}
        <div className="md:col-span-6 flex flex-col items-start gap-4 text-left">
          <Logo size={46} />
          <p className="font-sans font-light text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed mt-2">
            The Sultanate of Oman's trusted provider of advanced CHCNAV GNSS receivers, total stations, 3D laser scanners, water line products, and engineering trading solutions.
          </p>
          <div className="flex gap-2 mt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all text-slate-600 border border-slate-200 shadow-sm"
              aria-label="Facebook link"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all text-slate-600 border border-slate-200 shadow-sm"
              aria-label="Twitter link"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all text-slate-600 border border-slate-200 shadow-sm"
              aria-label="Youtube link"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Categories column */}
        <div className="md:col-span-3 flex flex-col items-start gap-3 text-left md:pl-4">
          <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-800">
            Categories
          </span>
          <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-600">
            <button onClick={() => handleLinkClick("products")} className="hover:text-brand-orange transition-colors text-left cursor-pointer">
              GNSS Receivers
            </button>
            <button onClick={() => handleLinkClick("products")} className="hover:text-brand-orange transition-colors text-left cursor-pointer">
              Total Stations
            </button>
            <button onClick={() => handleLinkClick("products")} className="hover:text-brand-orange transition-colors text-left cursor-pointer">
              3D Scanners
            </button>
          </div>
        </div>

        {/* Shortcuts column */}
        <div className="md:col-span-3 flex flex-col items-start gap-3 text-left">
          <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-800">
            Customer Services
          </span>
          <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-600">
            <button onClick={() => handleLinkClick("contact")} className="hover:text-brand-orange transition-colors text-left cursor-pointer">
              Contact US
            </button>
            <button onClick={() => handleLinkClick("about")} className="hover:text-brand-orange transition-colors text-left cursor-pointer">
              Our Story
            </button>
            <button onClick={() => handleLinkClick("services")} className="hover:text-brand-orange transition-colors text-left cursor-pointer">
              Guarantees
            </button>
          </div>
        </div>
      </div>

      {/* Corporate Copyright sub-bar */}
      <div className="max-w-7xl mx-auto w-full border-t border-slate-200/60 mt-12 pt-8 flex justify-center items-center text-xs text-slate-400">
        <span>
          &copy; {new Date().getFullYear()} Onsite Engineering Solution and Services SPC. All rights reserved.
        </span>
      </div>
    </footer>
  );
};
