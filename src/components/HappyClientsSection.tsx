import musimMasLogo from '../assets/clients/musim_mas.png';
import nestleLogo from '../assets/clients/nestle.png';
import icaLogo from '../assets/clients/ica.png';
import chandraAsriLogo from '../assets/clients/chandra_asri.png';
import bayanLogo from '../assets/clients/bayan.png';
import plnBatamLogo from '../assets/clients/pln_batam.png';
import wilmarLogo from '../assets/clients/wilmar.png';
import berauCoalLogo from '../assets/clients/berau_coal.png';
import tirtaBhagasasiLogo from '../assets/clients/tirta_bhagasasi.png';
import { Language } from '../data/content';

interface HappyClientsSectionProps {
  lang: Language;
}

interface ClientLogo {
  id: string;
  name: string;
  src: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { id: 'musim-mas', name: 'Musim Mas', src: musimMasLogo },
  { id: 'nestle', name: 'Nestlé', src: nestleLogo },
  { id: 'ica', name: 'Indonesia Chemical Alumina (ICA)', src: icaLogo },
  { id: 'chandra-asri', name: 'Chandra Asri Petrochemical', src: chandraAsriLogo },
  { id: 'bayan', name: 'Bayan Resources', src: bayanLogo },
  { id: 'pln-batam', name: 'PLN Batam', src: plnBatamLogo },
  { id: 'wilmar', name: 'Wilmar', src: wilmarLogo },
  { id: 'berau-coal', name: 'Berau Coal', src: berauCoalLogo },
  { id: 'tirta-bhagasasi', name: 'Tirta Bhagasasi', src: tirtaBhagasasiLogo },
  {
    id: 'idwa',
    name: 'Indonesian Water Association (IdWA)',
    src: '/assets/aistudio/idwa-indonesia-water-association-logo_8bfae058.png',
  },
  {
    id: 'universitas-sahid',
    name: 'Universitas Sahid (USAHID)',
    src: '/assets/aistudio/Logo_Universitas_Sahid_8a23ca25.png',
  },
];

export function HappyClientsSection({ lang }: HappyClientsSectionProps) {
  const heading = lang === 'id' ? 'Happy Client' : 'Happy Clients';
  const kicker =
    lang === 'id' ? 'Kepercayaan Industri & Mitra' : 'Trusted Across Industries';
  const subtitle =
    lang === 'id'
      ? 'Organisasi industri, energi, petrokimia, FMCG, pertambangan, dan utilitas air yang pernah bekerja sama.'
      : 'Industrial, energy, petrochemical, FMCG, mining, and water utility organizations we have collaborated with.';

  return (
    <section
      id="happy-clients"
      aria-label={heading}
      className="bg-white border-b border-[#E5EAF0] py-12 sm:py-16 lg:py-18 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold text-[#0B7A72]">
            {kicker}
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2545]">
            {heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Seamless infinite horizontal marquee */}
      <div className="relative mt-8 sm:mt-10 w-full overflow-hidden group">
        {/* Soft left & right edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="client-marquee-track flex w-max items-center group-hover:[animation-play-state:paused]">
          {[0, 1].map((duplicateIndex) => (
            <div
              key={duplicateIndex}
              aria-hidden={duplicateIndex === 1}
              className="flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
            >
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={`${duplicateIndex}-${client.id}`}
                  title={client.name}
                  className="flex h-14 sm:h-16 w-[132px] sm:w-[156px] shrink-0 items-center justify-center transition-transform duration-200 hover:scale-105"
                >
                  <img
                    src={client.src}
                    alt={duplicateIndex === 0 ? client.name : ''}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain mix-blend-multiply select-none"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
