import React, { useState, useEffect, useRef } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { Services } from "./components/Services";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CtsA100Detail } from "./components/CtsA100Detail";
import Lenis from "lenis";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeProductPage, setActiveProductPage] = useState<string | null>(null);
  const [prefilledProduct, setPrefilledProduct] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll on scroll across all sections
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
    } as any);

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smooth Navigation Trigger
  const handleNavigate = (sectionId: string) => {
    if (sectionId === "product-cts-a100") {
      setActiveProductPage("cts-a100");
      setActiveSection("products");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setActiveProductPage(null);
    setActiveSection(sectionId);
    
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(element);
        } else {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }, 50);
  };

  // Inquiry Pre-fill Hook
  const handleInquireProduct = (productName: string) => {
    setActiveProductPage(null);
    setPrefilledProduct(productName);
    setTimeout(() => {
      const element = document.getElementById("contact");
      if (element) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(element);
        } else {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }, 50);
  };

  // Clear Inquiry pre-fill
  const handleClearPrefill = () => {
    setPrefilledProduct(null);
  };

  // Section Observer to update navbar state on scrolling
  useEffect(() => {
    if (activeProductPage) return; // Disable observer when on product details page

    const sections = ["home", "about", "products", "services", "contact"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // triggers when section dominates viewport center
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [activeProductPage]);

  return (
    <div className="min-h-screen flex flex-col w-full bg-transparent text-slate-800 overflow-x-hidden selection:bg-brand-orange selection:text-white" id="oess-corporate-application">
      
      {/* Dynamic Header Block */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Corporate Sections */}
      <main className="flex-grow w-full relative pt-[128px] sm:pt-[102px]" id="oess-content-main">
        {activeProductPage === "cts-a100" ? (
          <CtsA100Detail
            onBack={() => {
              setActiveProductPage(null);
              setTimeout(() => {
                handleNavigate("products");
              }, 50);
            }}
            onInquire={(prod) => {
              handleInquireProduct(prod);
            }}
          />
        ) : (
          <>
            {/* Hero Banner Section */}
            <Hero
              onExploreProducts={() => handleNavigate("products")}
              onContactUs={() => handleNavigate("contact")}
            />

            {/* Company Overview Section */}
            <About />

            {/* Dynamic Instruments & Catalog Section */}
            <Products
              onInquireProduct={handleInquireProduct}
              onViewProductDetail={(productId) => {
                if (productId === "cts-a100") {
                  handleNavigate("product-cts-a100");
                }
              }}
            />

            {/* Guarantees Section */}
            <Services />

            {/* Interactive Query/Message Center */}
            <Contact
              prefilledProduct={prefilledProduct}
              onClearPrefill={handleClearPrefill}
            />
          </>
        )}
      </main>

      {/* Corporate Summary & Footer */}
      <Footer />
      
    </div>
  );
}
