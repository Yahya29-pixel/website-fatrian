import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MonogramFR } from './MonogramFR';

interface ExecutivePortraitFrameProps {
  slotLabel: string;
  captionRole: string;
}

export function ExecutivePortraitFrame({
  slotLabel,
  captionRole,
}: ExecutivePortraitFrameProps) {
  const [imageError, setImageError] = useState(false);
  const portraitSrc = SITE_CONFIG.assets.portraitUrl;

  if (portraitSrc && !imageError) {
    return (
      <div className="relative w-full aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#ECEFF3] to-[#DDE2E8] border border-[#E5EAF0]">
        <img
          src={portraitSrc}
          alt="Fatrian Rusydy — The Water Career Guy & Industrial Water Business Leader"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-[50%_28%]"
        />
        <div
          className="absolute inset-x-0 bottom-0 p-6 pt-16 bg-gradient-to-t from-[#0B2545]/92 via-[#0B2545]/55 to-transparent"
          aria-hidden="true"
        >
          <p className="text-xs font-medium tracking-wide text-[#5EEAD4]">
            {SITE_CONFIG.brand.location}
          </p>
          <p className="text-sm font-semibold text-white mt-0.5">{captionRole}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#0B2545] border border-[#0B2545] flex flex-col justify-between p-6 sm:p-8">
      {/* Subtle architectural linework representing water membranes & grid precision */}
      <svg
        viewBox="0 0 400 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="320" cy="110" r="140" stroke="#13A89E" strokeWidth="1" />
        <circle cx="320" cy="110" r="200" stroke="#13A89E" strokeWidth="0.75" />
        <circle cx="320" cy="110" r="260" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="0.75" />
        <line x1="0" y1="360" x2="400" y2="360" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="48" y1="0" x2="48" y2="500" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs text-white/75">
        <span className="font-medium tracking-wide">{slotLabel}</span>
        <span className="font-[family-name:var(--font-mono)] text-[#5EEAD4]">FR · ID</span>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center my-auto py-8 text-center">
        <div className="p-5 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xs">
          <MonogramFR variant="light" size="lg" />
        </div>
        <p className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
          Fatrian Rusydy
        </p>
        <p className="mt-1 text-xs text-white/70 max-w-[240px]">
          S.T. (ITB) · MBA · PMP
        </p>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between gap-4 text-xs">
        <span className="text-white/85 font-medium">{captionRole}</span>
        <span className="text-[#5EEAD4] whitespace-nowrap shrink-0">
          {SITE_CONFIG.brand.location}
        </span>
      </div>
    </div>
  );
}
