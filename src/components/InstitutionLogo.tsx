import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface InstitutionLogoProps {
  institutionKey: 'itb' | 'uopeople' | 'pmi';
  alt: string;
}

export function InstitutionLogo({ institutionKey, alt }: InstitutionLogoProps) {
  const [imgError, setImgError] = useState(false);

  const customUrl =
    institutionKey === 'itb'
      ? SITE_CONFIG.assets.itbLogoUrl
      : institutionKey === 'pmi'
        ? SITE_CONFIG.assets.pmiLogoUrl
        : SITE_CONFIG.assets.uopeopleLogoUrl;

  if (customUrl && !imgError) {
    return (
      <div className="w-12 h-12 rounded-xl bg-white border border-[#E5EAF0] p-1 flex items-center justify-center shrink-0 overflow-hidden">
        <img
          src={customUrl}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (institutionKey === 'itb') {
    return (
      <div
        className="w-12 h-12 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] p-1 flex items-center justify-center shrink-0"
        title="Institut Teknologi Bandung (ITB)"
      >
        {/* Stylized ITB Circular Crest in Deep Cobalt Blue (#004B9B) */}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          role="img"
          aria-label={alt}
        >
          <circle cx="32" cy="32" r="29" fill="#004B9B" />
          <circle
            cx="32"
            cy="32"
            r="25"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <circle
            cx="32"
            cy="32"
            r="19.5"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          {/* Stylized Ganesha Crown & Silhouette Seated on Open Book */}
          <path
            d="M32 15.5L35 20.5H29L32 15.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M25.5 23.5C25.5 20.5 28.4 18.8 32 18.8C35.6 18.8 38.5 20.5 38.5 23.5C38.5 25.5 37.3 27 35.8 28.1C34.8 28.8 34.4 29.8 34.8 31.2C35.2 32.5 36.2 33.2 37.4 33.2C38.2 33.2 38.8 32.7 39 32.1C39.6 33.4 39.2 35.2 37.5 35.8C35.5 36.5 33.4 35.4 32.5 33.2C31.9 31.7 31.7 30.2 31.4 29.2C30.4 30.2 29.5 32.2 29.5 34.2H26.2C26.2 31.4 27.6 29.2 29 28.1C27.1 27.1 25.5 25.6 25.5 23.5Z"
            fill="#FFFFFF"
          />
          {/* Open Book Base */}
          <path
            d="M21 37.5C24.5 36 28.5 36.4 32 38.2C35.5 36.4 39.5 36 43 37.5V41C39.5 39.5 35.5 39.9 32 41.7C28.5 39.9 24.5 39.5 21 41V37.5Z"
            fill="#FFFFFF"
          />
          {/* ITB 1920 Monogram */}
          <text
            x="32"
            y="49.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.5"
            fontWeight="700"
            fontFamily="Manrope, sans-serif"
            letterSpacing="0.8"
          >
            ITB
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="w-12 h-12 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] p-1 flex items-center justify-center shrink-0"
      title="University of the People"
    >
      {/* Stylized UoPeople Heraldic Shield & Ribbon in Brand Purple/Magenta (#99016C) */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        role="img"
        aria-label={alt}
      >
        {/* Heraldic Shield */}
        <path
          d="M14 11H50V31C50 43.2 41.6 51.6 32 55C22.4 51.6 14 43.2 14 31V11Z"
          fill="#99016C"
        />
        <path
          d="M17.5 14.5H46.5V30.8C46.5 40.9 39.6 47.9 32 51C24.4 47.9 17.5 40.9 17.5 30.8V14.5Z"
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        {/* Academic Crest / Globe Lines */}
        <circle cx="32" cy="24" r="6.5" stroke="#FFFFFF" strokeWidth="1.4" />
        <path
          d="M25.5 24H38.5M32 17.5C34 19.6 34 28.4 32 30.5M32 17.5C30 19.6 30 28.4 32 30.5"
          stroke="#FFFFFF"
          strokeWidth="1.1"
        />
        {/* Ribbon Banner Across Shield */}
        <rect x="10" y="33" width="44" height="11.5" rx="2.5" fill="#FFFFFF" />
        <rect
          x="10"
          y="33"
          width="44"
          height="11.5"
          rx="2.5"
          stroke="#99016C"
          strokeWidth="1.4"
        />
        <text
          x="32"
          y="40.8"
          textAnchor="middle"
          fill="#99016C"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="Manrope, sans-serif"
          letterSpacing="-0.2"
        >
          UoPeople
        </text>
      </svg>
    </div>
  );
}
