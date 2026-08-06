import React from 'react';

export const LogoTicker: React.FC = () => {
  const logos = [
    {
      name: 'Ramp',
      icon: (
        <svg viewBox="0 0 100 28" fill="none" className="h-7 w-auto text-white">
          <path d="M6 22L18 6H24L12 22H6Z" fill="#22c55e" />
          <text x="28" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5px">ramp</text>
        </svg>
      )
    },
    {
      name: 'Zoft.ai',
      icon: (
        <svg viewBox="0 0 110 28" fill="none" className="h-7 w-auto text-white">
          <rect x="2" y="5" width="18" height="18" rx="5" fill="#ef4444" />
          <path d="M7 14L11 10L15 14L11 18Z" fill="white" />
          <text x="26" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5px">zoft<tspan fill="#ef4444">.ai</tspan></text>
        </svg>
      )
    },
    {
      name: 'Linear',
      icon: (
        <svg viewBox="0 0 100 28" fill="none" className="h-7 w-auto text-white">
          <circle cx="10" cy="14" r="8" stroke="#818cf8" strokeWidth="2.5" strokeDasharray="30 10" />
          <text x="24" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="19" letterSpacing="-0.5px">Linear</text>
        </svg>
      )
    },
    {
      name: 'Vanta',
      icon: (
        <svg viewBox="0 0 100 28" fill="none" className="h-7 w-auto text-white">
          <path d="M12 4L4 8V14C4 18.5 7.5 22.5 12 24C16.5 22.5 20 18.5 20 14V8L12 4Z" fill="#3b82f6" />
          <text x="26" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5px">VANTA</text>
        </svg>
      )
    },
    {
      name: 'Supabase',
      icon: (
        <svg viewBox="0 0 120 28" fill="none" className="h-7 w-auto text-white">
          <path d="M13 3L3 15H11L9 25L19 13H11L13 3Z" fill="#3ecf8e" />
          <text x="24" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="19" letterSpacing="-0.5px">supabase</text>
        </svg>
      )
    },
    {
      name: 'Raycast',
      icon: (
        <svg viewBox="0 0 110 28" fill="none" className="h-7 w-auto text-white">
          <rect x="4" y="6" width="14" height="14" rx="3" fill="#ff6363" transform="rotate(45 11 13)" />
          <text x="26" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="19" letterSpacing="-0.5px">Raycast</text>
        </svg>
      )
    },
    {
      name: 'Cal.com',
      icon: (
        <svg viewBox="0 0 105 28" fill="none" className="h-7 w-auto text-white">
          <rect x="3" y="5" width="16" height="16" rx="4" stroke="white" strokeWidth="2" />
          <circle cx="11" cy="13" r="3" fill="#ef4444" />
          <text x="25" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5px">Cal.com</text>
        </svg>
      )
    },
    {
      name: 'Substack',
      icon: (
        <svg viewBox="0 0 110 28" fill="none" className="h-7 w-auto text-white">
          <path d="M4 6H18V8.5H4V6ZM4 11H18V13.5H4V11ZM4 16L11 20.5L18 16V22L11 17.5L4 22V16Z" fill="#ff6719" />
          <text x="24" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5px">SUBSTACK</text>
        </svg>
      )
    },
    {
      name: 'Midday',
      icon: (
        <svg viewBox="0 0 100 28" fill="none" className="h-7 w-auto text-white">
          <circle cx="11" cy="13" r="7" fill="none" stroke="white" strokeWidth="2.5" />
          <path d="M11 6V13L15 15" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <text x="24" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5px">midday</text>
        </svg>
      )
    },
    {
      name: 'Framer',
      icon: (
        <svg viewBox="0 0 100 28" fill="none" className="h-7 w-auto text-white">
          <path d="M4 4H18V11H11L4 4ZM11 11H18V18L11 25V18L4 11H11V11Z" fill="#0055ff" />
          <text x="24" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="19" letterSpacing="-0.5px">Framer</text>
        </svg>
      )
    },
    {
      name: 'Retool',
      icon: (
        <svg viewBox="0 0 100 28" fill="none" className="h-7 w-auto text-white">
          <path d="M4 6H18V10H8V14H16V18H8V22H18V26H4V6Z" fill="#3b82f6" />
          <text x="24" y="20" fill="currentColor" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-0.5px">Retool</text>
        </svg>
      )
    }
  ];

  // Duplicate for seamless infinite loop scroll
  const marqueeList = [...logos, ...logos, ...logos];

  return (
    <div className="w-full bg-slate-950 border-y border-slate-800/80 py-7 overflow-hidden relative select-none shadow-2xl">
      
      {/* Left & Right Gradient Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <p className="text-xs uppercase tracking-[0.22em] font-extrabold text-slate-400 font-heading flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span>Trusted by <span className="text-white font-black">500+</span> fast-growing brands, VC startups & creators</span>
        </p>
      </div>

      {/* Infinite Scrolling Track */}
      <div className="flex w-max items-center gap-14 sm:gap-20 animate-marquee pt-1">
        {marqueeList.map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center opacity-90 hover:opacity-100 transition-all duration-300 transform hover:scale-110 cursor-pointer"
            title={`Trusted by ${logo.name}`}
          >
            {logo.icon}
          </div>
        ))}
      </div>
    </div>
  );
};
