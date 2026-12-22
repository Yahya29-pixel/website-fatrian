import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export type CareerLogoKey =
  | 'nira'
  | 'idwa'
  | 'sunenergy'
  | 'gradiant'
  | 'suez'
  | 'gewater'
  | 'tetrapak'
  | 'nalco'
  | 'basf';

interface CareerCompanyLogoProps {
  logoKey: CareerLogoKey;
  organization: string;
}

const IMAGE_LOGOS: Partial<Record<CareerLogoKey, string>> = {
  nira: SITE_CONFIG.assets.niraLogoUrl,
  idwa: SITE_CONFIG.assets.idwaLogoUrl,
  sunenergy: SITE_CONFIG.assets.sunEnergyLogoUrl,
  gradiant: SITE_CONFIG.assets.gradiantLogoUrl,
  suez: SITE_CONFIG.assets.suezLogoUrl,
  gewater: SITE_CONFIG.assets.geWaterLogoUrl,
  tetrapak: SITE_CONFIG.assets.tetraPakLogoUrl,
  nalco: SITE_CONFIG.assets.nalcoLogoUrl,
};

const MONOGRAM_STYLES: Partial<
  Record<CareerLogoKey, { label: string; bg: string; text: string }>
> = {
  basf: { label: 'BASF', bg: '#F5F8FA', text: '#0B2545' },
};

export function CareerCompanyLogo({
  logoKey,
  organization,
}: CareerCompanyLogoProps) {
  const [imgError, setImgError] = useState(false);
  const imageSrc = IMAGE_LOGOS[logoKey];

  if (imageSrc && !imgError) {
    return (
      <div
        className="w-11 h-11 rounded-xl bg-white border border-[#E5EAF0] p-1 flex items-center justify-center shrink-0 overflow-hidden"
        title={organization}
      >
        <img
          src={imageSrc}
          alt={`${organization} logo`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const monogram = MONOGRAM_STYLES[logoKey] ?? {
    label: organization.slice(0, 2).toUpperCase(),
    bg: '#F5F8FA',
    text: '#0B2545',
  };

  return (
    <div
      className="w-11 h-11 rounded-xl border border-[#E5EAF0] flex items-center justify-center shrink-0 font-[family-name:var(--font-display)] text-[10px] font-extrabold tracking-tight"
      style={{ backgroundColor: monogram.bg, color: monogram.text }}
      title={organization}
      aria-label={`${organization} mark`}
    >
      {monogram.label}
    </div>
  );
}
