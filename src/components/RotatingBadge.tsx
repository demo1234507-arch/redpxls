import React from 'react';

export const RotatingBadge: React.FC = () => {
  const text = "• US COMPANY • GLOBAL TEAM ";
  
  return (
    <div className="absolute right-4 sm:right-8 md:right-16 lg:right-24 top-6 sm:top-10 z-20 pointer-events-none select-none hidden sm:block">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        
        {/* SVG Rotating Curved Text */}
        <div className="absolute inset-0 animate-spin-slow">
          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-800 text-[9.5px] font-bold tracking-[0.2em] uppercase">
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text fill="currentColor">
              <textPath href="#circlePath" startOffset="0%">
                {text.repeat(2)}
              </textPath>
            </text>
          </svg>
        </div>

        {/* Center US Flag Container */}
        <div className="w-10 h-7 bg-white rounded-md shadow-sm border border-slate-200/80 flex items-center justify-center overflow-hidden transform hover:scale-110 transition-transform">
          {/* High quality SVG US Flag */}
          <svg viewBox="0 0 640 480" className="w-full h-full object-cover">
            <g fillRule="evenodd" strokeWidth="1pt">
              <path fill="#bd3d44" d="M0 0h640v480H0z"/>
              <path fill="#fff" d="M0 36.9h640v36.9H0zm0 73.8h640v36.9H0zm0 73.9h640v36.9H0zm0 73.8h640v36.9H0zm0 73.9h640v36.9H0zm0 73.8h640v36.9H0z"/>
              <path fill="#192f5d" d="M0 0h280v258.5H0z"/>
              <g fill="#fff">
                <g id="s18">
                  <g id="s9">
                    <g id="s5">
                      <polygon id="s" points="10,0 13,9 20,9 14,13 16,20 10,15 4,20 6,13 0,9 7,9" transform="scale(0.8)"/>
                      <use href="#s" y="40"/>
                      <use href="#s" y="80"/>
                      <use href="#s" y="120"/>
                      <use href="#s" y="160"/>
                    </g>
                    <use href="#s5" x="40" y="20"/>
                  </g>
                  <use href="#s9" x="80"/>
                </g>
                <use href="#s18" x="160"/>
              </g>
            </g>
          </svg>
        </div>

      </div>
    </div>
  );
};
