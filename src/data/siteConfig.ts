import heroPortrait from '../assets/images/fatrian_hero_portrait_1798528120560.jpg';

/**
 * Central configuration for external links, contact channels, and replaceable real photo assets.
 * When uploading Fatrian's official headshot or real event/site photos, place them in /public/assets/
 * and set the corresponding URL below (e.g., '/assets/fatrian-portrait.webp').
 */
export const SITE_CONFIG = {
  brand: {
    name: 'FATRIAN RUSYDY',
    monogram: 'FR',
    domain: 'https://fatrianrusydy.id',
    location: 'Jakarta, Indonesia',
  },
  contact: {
    whatsappNumber: '628119932859',
    whatsappDisplay: '0811-9932-859',
    linkedinUrl: 'https://www.linkedin.com/in/fatrian-rubiansyah-rusydy/',
    linkedinArticlesUrl:
      'https://www.linkedin.com/in/fatrian-rubiansyah-rusydy/recent-activity/articles/',
    instagramUrl: 'https://www.instagram.com/fatrian.rusydy/',
    facebookUrl: 'https://www.facebook.com/fatrian.rusydy/',
    idwaUrl: 'https://idwa.or.id/',
    /** Replace with official Nusawater community invite link when ready */
    nusawaterCommunityUrl: null as string | null,
  },
  assets: {
    /** Uploaded portrait of Fatrian Rusydy with cleaned neutral studio backdrop */
    portraitUrl: heroPortrait as string | null,
    /** Uploaded banner visual for Arah Kontribusi untuk Ketahanan Air Indonesia */
    visionIllustrationUrl: '/assets/aistudio/image_b9d04449.png',
    /** Replace with real event photo from Water Indonesia 2025 once uploaded */
    waterIndonesia2025Url: '/src/assets/images/conference_forum_stage_1797305907560.jpg',
    /** Replace with real IdWA activity documentation once uploaded */
    idwaActivityUrl: '/src/assets/images/membrane_engineering_detail_1797305908305.jpg',
    /** Replace with approved industrial site visit photo once available */
    industrialSiteUrl: '/src/assets/images/industrial_ro_facility_1797305906826.jpg',
    /** Uploaded official ITB logo */
    itbLogoUrl: '/assets/aistudio/image_1f2e615d.png' as string | null,
    /** Uploaded official University of the People logo */
    uopeopleLogoUrl: '/assets/aistudio/image_3d589bf1.png' as string | null,
    /** Uploaded official PMI logo for Project Management credential */
    pmiLogoUrl: '/assets/aistudio/image_e174f1fb.png' as string | null,
    /** Extracted career logos from LinkedIn Experience */
    niraLogoUrl: '/assets/logos/logo-nira.png',
    idwaLogoUrl: '/assets/logos/logo-idwa.png',
    sunEnergyLogoUrl: '/assets/logos/logo-sunenergy.png',
    gradiantLogoUrl: '/assets/logos/logo-gradiant.png',
    suezLogoUrl: '/assets/logos/logo-suez.png',
    geWaterLogoUrl: '/assets/logos/logo-gewater.png',
    tetraPakLogoUrl: '/assets/logos/logo-tetrapak.png',
    nalcoLogoUrl: '/assets/logos/logo-nalco.png',
  },
} as const;
