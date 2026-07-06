import React from "react";

interface LogoProps {
  className?: string;
  size?: number; // width/height of the icon
  showText?: boolean;
  stacked?: boolean;
  lightText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  size = 48,
  showText = true,
  stacked = false,
  lightText = false,
}) => {
  return (
    <div
      className={`flex ${
        stacked ? "flex-col items-center text-center" : "items-center gap-3"
      } ${className}`}
      id="oess-logo-wrapper"
    >
      {/* Image of the OESS Logo (logo.png) */}
      <img
        src="/logo.png"
        alt="Onsite Engineering Solution & Services Logo"
        width={size}
        height={size}
        id="oess-logo-svg"
        className="shrink-0 drop-shadow-[0_4px_12px_rgba(15,37,63,0.15)] object-contain"
        referrerPolicy="no-referrer"
      />

      {/* Brand Text Content matching the logo typography and structure */}
      {showText && (
        <div className={`flex flex-col ${stacked ? "items-center" : "items-start"}`}>
          <span
            className={`font-display font-bold leading-tight select-none ${
              stacked ? "text-lg mt-2" : "text-base tracking-tight"
            } ${lightText ? "text-white" : "text-brand-navy"}`}
          >
            Onsite Engineering
          </span>
          <span
            className={`font-sans text-xs leading-none tracking-wide font-medium select-none ${
              lightText ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Solution and Services (OESS) SPC
          </span>
          
          <div className="flex items-center gap-1.5 mt-1 select-none">
            <span className="text-[9px] font-display font-bold tracking-[0.18em] text-brand-green">
              RELIABILITY
            </span>
            <span className="text-[9px] text-slate-400 font-bold">•</span>
            <span className="text-[9px] font-display font-bold tracking-[0.18em] text-brand-orange">
              RESULTS
            </span>
            <span className="text-[9px] text-slate-400 font-bold">•</span>
            <span
              className={`text-[9px] font-display font-bold tracking-[0.18em] ${
                lightText ? "text-white" : "text-slate-700"
              }`}
            >
              ON TIME.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
