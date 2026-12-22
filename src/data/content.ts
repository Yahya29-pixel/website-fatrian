export type Language = 'id' | 'en';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  context: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  topics?: string[];
  duration?: string;
  priceLabel: string;
  priceValue: string;
  ctaLabel: string;
  whatsappMessage: string;
  isCommunity?: boolean;
}

export interface CareerEntry {
  period: string;
  role: string;
  organization: string;
  logoKey?:
    | 'nira'
    | 'idwa'
    | 'sunenergy'
    | 'gradiant'
    | 'suez'
    | 'gewater'
    | 'tetrapak'
    | 'nalco'
    | 'basf';
  isCurrent?: boolean;
}

export interface CredentialEntry {
  type: 'education' | 'certification';
  logoKey?: 'itb' | 'uopeople';
  category: string;
  institution: string;
  title: string;
  period?: string;
}

export interface PortfolioItem {
  id: string;
  filterKey: 'events' | 'industrial';
  category: string;
  title: string;
  organizer: string;
  locationDate: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  isPlaceholderNote?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface TestimonialItem {
  id: string;
  category: string;
  author: string;
  role: string;
  organization?: string;
  avatarUrl?: string;
  paragraphs: string[];
  featured?: boolean;
}

export interface InsightTrack {
  id: string;
  tag: string;
  title: string;
  summary: string;
  focusTopics: string[];
  ctaLabel: string;
}

export interface ContentDictionary {
  meta: {
    langName: string;
    title: string;
  };
  nav: {
    items: NavItem[];
    connectCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    positioning: string;
    tagline: string;
    quote: string;
    roles: string[];
    primaryCta: string;
    primaryCtaMessage: string;
    secondaryCta: string;
    portraitSlotLabel: string;
    portraitCaptionRole: string;
    highlights: HighlightMetric[];
  };
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    profileCardTitle: string;
    profileDetails: { label: string; value: string; logoKey?: 'nira' | 'idwa' }[];
  };
  visionMission: {
    kicker: string;
    heading: string;
    visionLabel: string;
    visionStatement: string;
    missionLabel: string;
    missions: { number: string; text: string }[];
    visualCaption: string;
  };
  expertise: {
    kicker: string;
    heading: string;
    intro: string;
    technical: {
      title: string;
      description: string;
      items: string[];
    };
    strategic: {
      title: string;
      description: string;
      items: string[];
    };
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    pricingNote: string;
    items: ServiceItem[];
  };
  experience: {
    kicker: string;
    heading: string;
    timelineTitle: string;
    credentialsTitle: string;
    career: CareerEntry[];
    credentials: CredentialEntry[];
  };
  portfolio: {
    kicker: string;
    heading: string;
    highlightNumber: string;
    highlightTitle: string;
    highlightDescription: string;
    filters: { key: 'all' | 'events' | 'industrial'; label: string }[];
    items: PortfolioItem[];
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
  };
  testimonials: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  insights: {
    kicker: string;
    heading: string;
    intro: string;
    campaignTitle: string;
    campaignDescription: string;
    campaignCta: string;
    tracks: InsightTrack[];
  };
  nusawater: {
    kicker: string;
    heading: string;
    positioning: string;
    description: string;
    pillarsTitle: string;
    pillars: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    topicsLabel: string;
    topics: { id: string; label: string; message: string }[];
    whatsappButtonLabel: string;
    directChannelsLabel: string;
    whatsappTitle: string;
    socialLabel: string;
    availabilityNote: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    navigationTitle: string;
    connectTitle: string;
  };
  floatingWhatsapp: {
    label: string;
    defaultMessage: string;
  };
}

export const CONTENT: Record<Language, ContentDictionary> = {
  id: {
    meta: {
      langName: 'Bahasa Indonesia',
      title: 'Fatrian Rusydy | Solution Architect untuk Air Industri Indonesia',
    },
    nav: {
      items: [
        { id: 'home', label: 'Home', href: '#home' },
        { id: 'about', label: 'About', href: '#about' },
        { id: 'expertise', label: 'Expertise', href: '#expertise' },
        { id: 'services', label: 'Services', href: '#services' },
        { id: 'experience', label: 'Experience', href: '#experience' },
        { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
        { id: 'insights', label: 'Insights', href: '#insights' },
        { id: 'contact', label: 'Contact', href: '#contact' },
      ],
      connectCta: "Let's Connect",
      openMenuLabel: 'Buka menu navigasi',
      closeMenuLabel: 'Tutup menu navigasi',
    },
    hero: {
      eyebrow: 'Jakarta, Indonesia · Executive Profile',
      name: 'FATRIAN RUSYDY',
      positioning: 'Solution Architect untuk Air Industri Indonesia',
      tagline: 'Bridging Water Technology, Industrial Solutions & Business Strategy.',
      quote:
        '"Building smarter industrial water solutions for a more water-secure Indonesia."',
      roles: [
        'CEO, NIRA (PT Energi Jaya Inovasi)',
        'Strategic Communication & Digital, Indonesian Water Association (IdWA) 2025–2029',
        'Founder, Nusawater',
      ],
      primaryCta: 'Undang sebagai Narasumber',
      primaryCtaMessage:
        'Halo Pak Fatrian, saya ingin mengundang Bapak sebagai narasumber/moderator untuk acara kami.',
      secondaryCta: 'Jelajahi Profil',
      portraitSlotLabel: 'Foto Profil Profesional',
      portraitCaptionRole: 'CEO NIRA · IdWA · Founder Nusawater',
      highlights: [
        {
          value: '17+',
          label: 'Tahun Pengalaman',
          context: 'Pengolahan air industri & komersial',
        },
        {
          value: '80+',
          label: 'Proyek Air Industri',
          context: 'Implementasi di berbagai sektor industri',
        },
        {
          value: '10',
          label: 'Organisasi',
          context: 'Perusahaan multinasional, nasional & asosiasi',
        },
        {
          value: 'Asia Tenggara',
          label: 'Pengalaman Regional',
          context: 'Proyek & kepemimpinan lintas negara',
        },
      ],
    },
    about: {
      kicker: '01. Profil Profesional',
      heading: 'Menjembatani Rekayasa Teknologi Air dan Strategi Bisnis Industri',
      paragraphs: [
        'Fatrian Rusydy adalah Insinyur Kimia lulusan Institut Teknologi Bandung (ITB) dan pemegang gelar MBA, dengan pengalaman lebih dari 17 tahun di bidang pengolahan air industri.',
        'Sepanjang perjalanan kariernya, Fatrian telah berkontribusi di 10 organisasi, termasuk Nalco, GE Water, SUEZ, dan Gradiant.',
        'Saat ini, ia memimpin NIRA sebagai CEO dan aktif berkontribusi dalam pengembangan ekosistem industri air Indonesia melalui Indonesian Water Association (IdWA).',
        'Dengan pengalaman teknis di bidang Reverse Osmosis (RO), Seawater Reverse Osmosis (SWRO), Ultrafiltration (UF), Membrane Bioreactor (MBR), dan Wastewater Treatment Plant (WWTP), Fatrian menjembatani kompleksitas teknologi dengan kebutuhan bisnis dan keputusan strategis industri.',
      ],
      profileCardTitle: 'Ringkasan Kepemimpinan',
      profileDetails: [
        {
          label: 'Posisi Utama',
          value: 'CEO, NIRA (PT Energi Jaya Inovasi)',
          logoKey: 'nira',
        },
        {
          label: 'Peran Asosiasi',
          value: 'Strategic Communication & Digital, IdWA (2025–2029)',
          logoKey: 'idwa',
        },
        { label: 'Inisiatif Komunitas', value: 'Founder, Nusawater' },
        { label: 'Latar Belakang', value: 'S.T. Teknik Kimia (ITB) · MBA · PMP' },
        { label: 'Basis Operasional', value: 'Jakarta, Indonesia' },
      ],
    },
    visionMission: {
      kicker: '02. Visi & Misi',
      heading: 'Arah Kontribusi untuk Ketahanan Air Indonesia',
      visionLabel: 'Visi',
      visionStatement: '"Menjadikan Indonesia pemimpin global dalam ketahanan air."',
      missionLabel: 'Misi',
      missions: [
        {
          number: '01',
          text: 'Membedah akar masalah tata kelola air dengan data dan pengalaman lapangan.',
        },
        {
          number: '02',
          text: 'Menyebarkan model solusi yang sudah teruji di industri.',
        },
        {
          number: '03',
          text: 'Mencetak generasi profesional air Indonesia berikutnya.',
        },
      ],
      visualCaption: 'Arsitektur Ketahanan Air & Infrastruktur Membran Industri',
    },
    expertise: {
      kicker: '03. Bidang Keahlian',
      heading: 'Areas of Expertise',
      intro:
        'Kombinasi keahlian rekayasa proses pengolahan air dengan kepemimpinan komersial, manajemen proyek, dan pengembangan ekosistem industri.',
      technical: {
        title: 'Keahlian Teknis',
        description:
          'Perancangan, evaluasi, dan implementasi sistem pengolahan air bersih, air proses, desalinasi, daur ulang air, serta pengolahan air limbah industri.',
        items: [
          'Reverse Osmosis (RO)',
          'Seawater Reverse Osmosis (SWRO)',
          'Ultrafiltration (UF)',
          'Membrane Bioreactor (MBR)',
          'Water Treatment Plant (WTP)',
          'Wastewater Treatment Plant (WWTP)',
          'Industrial Water Reuse',
          'Water & Wastewater Management',
        ],
      },
      strategic: {
        title: 'Keahlian Bisnis & Strategis',
        description:
          'Strategi pertumbuhan bisnis, arsitektur solusi komersial, kemitraan strategis, dan tata kelola proyek di sektor air industri regional.',
        items: [
          'Industrial Water Business Development',
          'Strategic Commercial Management',
          'Project Management',
          'Technical Sales & Consulting',
          'Industrial Solution Architecture',
          'Strategic Partnerships',
          'Business Development',
          'Water Industry Ecosystem Development',
        ],
      },
    },
    services: {
      kicker: '04. Layanan & Kolaborasi',
      heading: 'How We Can Work Together',
      intro:
        'Layanan profesional untuk penyelenggara forum industri, perusahaan manufaktur dan utilitas, serta para profesional muda di sektor air.',
      pricingNote:
        'Catatan: Nilai investasi yang tercantum adalah tarif mulai dari. Penawaran final, ruang lingkup materi, dan penjadwalan disepakati langsung melalui WhatsApp.',
      items: [
        {
          id: 'speaker',
          index: '01',
          category: 'Forum & Konferensi',
          title: 'Speaker & Moderator',
          subtitle: 'Narasumber / Moderator',
          description:
            'Seminar, Panel Discussion, Corporate Conference, dan Industry Forum seputar teknologi air, ketahanan air industri, serta strategi transisi keberlanjutan.',
          priceLabel: 'Mulai dari',
          priceValue: 'Rp5.000.000 / sesi',
          ctaLabel: 'Undang sebagai Narasumber',
          whatsappMessage:
            'Halo Pak Fatrian, saya ingin mengundang Bapak sebagai Narasumber/Moderator untuk acara kami. Berikut detail singkat acaranya:',
        },
        {
          id: 'training',
          index: '02',
          category: 'Korporasi & Pabrik',
          title: 'Corporate Training',
          subtitle: 'In-house Training Teknis Pengolahan Air',
          description:
            'Pelatihan teknis terstruktur untuk tim engineering, operasional plant, dan manajemen utilitas yang disesuaikan dengan sistem pengolahan air perusahaan.',
          topics: ['RO', 'UF', 'MBR', 'WTP', 'WWTP', 'Industrial Water Management'],
          priceLabel: 'Mulai dari',
          priceValue: 'Rp15.000.000 / hari',
          ctaLabel: 'Konsultasikan Training',
          whatsappMessage:
            'Halo Pak Fatrian, saya ingin berkonsultasi mengenai program In-house Corporate Training pengolahan air untuk tim perusahaan kami.',
        },
        {
          id: 'mentoring',
          index: '03',
          category: 'Pengembangan Karier',
          title: 'Professional Mentoring',
          subtitle: 'Mentoring Karier Profesional Air',
          description:
            'Sesi diskusi terarah untuk memetakan jalur karier teknik maupun komersial di industri pengolahan air nasional dan multinasional.',
          duration: 'Durasi: 60 menit',
          priceLabel: 'Mulai dari',
          priceValue: 'Rp500.000',
          ctaLabel: 'Booking Mentoring',
          whatsappMessage:
            'Halo Pak Fatrian, saya tertarik untuk menjadwalkan sesi Professional Mentoring (60 menit) terkait karier di industri air.',
        },
        {
          id: 'interview',
          index: '04',
          category: 'Kesiapan Profesional',
          title: 'Interview Preparation',
          subtitle: 'Persiapan Interview Profesional',
          description:
            'Simulasi dan pendampingan intensif menghadapi wawancara peran engineering, sales engineering, project management, maupun kepemimpinan industri.',
          duration: 'Durasi: 60 menit',
          priceLabel: 'Mulai dari',
          priceValue: 'Rp750.000',
          ctaLabel: 'Persiapkan Interview',
          whatsappMessage:
            'Halo Pak Fatrian, saya ingin memesan sesi Interview Preparation (60 menit) untuk persiapan posisi profesional saya.',
        },
        {
          id: 'nusawater',
          index: '05',
          category: 'Ekosistem & Komunitas',
          title: 'Nusawater Community',
          subtitle: 'Komunitas Profesional Air Indonesia',
          description:
            'Ruang kolaborasi, berbagi pengetahuan lapangan, dan jejaring bagi praktisi, akademisi, dan generasi muda industri air Indonesia.',
          priceLabel: 'Keanggotaan',
          priceValue: 'GRATIS',
          ctaLabel: 'Gabung Nusawater',
          whatsappMessage:
            'Halo Pak Fatrian, saya tertarik bergabung dengan komunitas Nusawater. Mohon informasi akses bergabungnya.',
          isCommunity: true,
        },
      ],
    },
    experience: {
      kicker: '05. Rekam Jejak',
      heading: 'Perjalanan Karier & Kredensial Profesional',
      timelineTitle: 'Career Timeline (2009 – Present)',
      credentialsTitle: 'Pendidikan & Sertifikasi',
      career: [
        {
          period: '2026 – Present',
          role: 'CEO',
          organization: 'NIRA (PT Energi Jaya Inovasi)',
          logoKey: 'nira',
          isCurrent: true,
        },
        {
          period: '2023 – 2026',
          role: 'Head of Commercial – Water',
          organization: 'NIRA',
          logoKey: 'sunenergy',
        },
        {
          period: '2021 – 2023',
          role: 'Country Manager, Projects',
          organization: 'Gradiant',
          logoKey: 'gradiant',
        },
        {
          period: '2018 – 2021',
          role: 'Regional Lead & Country Sales Manager',
          organization: 'SUEZ',
          logoKey: 'suez',
        },
        {
          period: '2017 – 2018',
          role: 'Country Sales Manager, Water Engineered Systems',
          organization: 'GE Water & Process Technologies',
          logoKey: 'gewater',
        },
        {
          period: '2016 – 2017',
          role: 'Commercial Project Manager',
          organization: 'Tetra Pak',
          logoKey: 'tetrapak',
        },
        {
          period: '2012 – 2016',
          role: 'Customer Project Engineer',
          organization: 'Nalco Indonesia',
          logoKey: 'nalco',
        },
        {
          period: '2009 – 2012',
          role: 'Project & Utility Engineer',
          organization: 'BASF / Cognis',
          logoKey: 'basf',
        },
      ],
      credentials: [
        {
          type: 'education',
          logoKey: 'itb',
          category: 'Pendidikan Sarjana',
          institution: 'Institut Teknologi Bandung (ITB)',
          title: 'Bachelor of Chemical Engineering (S.T. Teknik Kimia)',
          period: '2004–2009',
        },
        {
          type: 'education',
          logoKey: 'uopeople',
          category: 'Pendidikan Pascasarjana',
          institution: 'University of the People',
          title: 'Master of Business Administration (MBA)',
        },
        {
          type: 'certification',
          category: 'Sertifikasi Profesional',
          institution: 'Project Management',
          title: 'Project Management Professional (PMP)',
        },
      ],
    },
    portfolio: {
      kicker: '06. Portofolio & Pencapaian',
      heading: 'Experience That Makes an Impact',
      highlightNumber: '80+',
      highlightTitle: 'Industrial Water Treatment Projects Across Southeast Asia',
      highlightDescription:
        'Pengalaman proyek mencakup beragam tantangan pengolahan air baku, desalinasi, pemurnian air proses, daur ulang air industri, dan pengolahan air limbah di berbagai fasilitas industri.',
      filters: [
        { key: 'all', label: 'Semua Dokumentasi' },
        { key: 'events', label: 'Forum & IdWA' },
        { key: 'industrial', label: 'Proyek & Lapangan' },
      ],
      items: [
        {
          id: 'water-indonesia-2025',
          filterKey: 'events',
          category: 'Moderator & Forum Industri',
          title: 'Moderator – Water Indonesia 2025',
          organizer: 'IdWA x Global Water Partnership Southeast Asia',
          locationDate: 'JIExpo Kemayoran, Jakarta · 13 September 2025',
          summary:
            'Memandu sesi seminar "Water Security for Indonesia: From Scarcity to Solutions" bersama Indonesian Water Association (IdWA) dan Global Water Partnership Southeast Asia dalam rangkaian pameran dan forum Water Indonesia 2025.',
          imageUrl: '/src/assets/images/conference_forum_stage_1797305907560.jpg',
          imageAlt:
            'Ilustrasi panggung forum seminar Water Indonesia 2025 — slot foto dokumentasi moderator Fatrian Rusydy',
          isPlaceholderNote:
            'Visual representatif panggung forum — foto dokumentasi asli Water Indonesia 2025 akan ditambahkan.',
          externalUrl: 'https://idwa.or.id/',
          externalLabel: 'Lihat Referensi IdWA',
        },
        {
          id: 'idwa-water-engineer',
          filterKey: 'events',
          category: 'Kegiatan Asosiasi IdWA',
          title: 'IdWA Professional Activities — Water Engineer Series',
          organizer: 'Indonesian Water Association (IdWA)',
          locationDate: 'Jakarta · 2025',
          summary:
            'Keterlibatan aktif bersama IdWA dalam penguatan kapasitas profesional air Indonesia, termasuk koordinasi program Water Engineer 3.0 dan komunikasi strategis organisasi periode 2025–2029.',
          imageUrl: '/src/assets/images/membrane_engineering_detail_1797305908305.jpg',
          imageAlt:
            'Modul membran pengolahan air industri yang menjadi fokus pelatihan teknis IdWA Water Engineer Series',
          externalUrl: 'https://idwa.or.id/',
          externalLabel: 'Kunjungi idwa.or.id',
        },
        {
          id: 'industrial-site-experience',
          filterKey: 'industrial',
          category: 'Pengalaman Lapangan & Proyek',
          title: 'Industrial Site Visit & Project Experience',
          organizer: '80+ Proyek Air Industri di Asia Tenggara',
          locationDate: 'RO · SWRO · UF · MBR · WWTP',
          summary:
            'Rangkaian implementasi solusi air industri, evaluasi teknis fasilitas existing, serta optimasi sistem membran dan pengolahan limbah di berbagai sektor manufaktur dan utilitas.',
          imageUrl: '/src/assets/images/industrial_ro_facility_1797305906826.jpg',
          imageAlt:
            'Fasilitas sistem pengolahan air Reverse Osmosis industri — slot foto kunjungan lapangan',
          isPlaceholderNote:
            'Visual fasilitas RO representatif — foto kunjungan lapangan & proyek akan disuplai kemudian.',
        },
      ],
      lightboxClose: 'Tutup pratinjau',
      lightboxPrev: 'Dokumentasi sebelumnya',
      lightboxNext: 'Dokumentasi berikutnya',
    },
    testimonials: {
      kicker: '07. Testimoni',
      heading: 'What People Say',
      subtitle:
        'Perspektif langsung dari mitra kolaborasi, pimpinan global, dan rekan kerja lintas organisasi.',
      items: [
        {
          id: 'dewi-soemanegara',
          category: 'Kolaborasi Program & Mentoring',
          author: 'Dewi Fadhilah Soemanegara',
          role: 'Founder',
          organization: 'Aksa Academy Indonesia',
          avatarUrl: '/assets/aistudio/image_34728631.png',
          featured: true,
          paragraphs: [
            'Working with Fatrian Rusydy on the Aksa Academy x The Srikandi Active webinar project has been such a rewarding experience. From the very start, it was clear that he’s not just an expert in commercial and engineering, but also someone who genuinely cares about sharing knowledge and empowering others.',
            'As the Commercial Head of Water at NIRA, Fatrian brings a unique perspective, having worked across multiple industries before fully stepping into the water sector. His ability to bridge engineering, business, and leadership makes him a strong advocate for sustainable solutions and career growth.',
            'Beyond his technical expertise, Fatrian is a natural mentor. In his session on Becoming a Magnetic Talent, he didn’t just talk about career growth; he made it practical, relatable, and actionable. Working with him on this project, I saw firsthand how committed he is to helping others grow, not just in their careers but also in their confidence and mindset.',
            'If you’re looking for someone who understands water security, leadership, and career transformation, Fatrian is someone worth knowing. His dedication to his field and his generosity in sharing knowledge make him a standout leader and collaborator.',
          ],
        },
        {
          id: 'sampaguita-lamiran',
          category: 'Kolaborasi Kepemimpinan & Personal Branding',
          author: 'Sampaguita Lamiran',
          role: 'Founder',
          organization: 'The Srikandi Active',
          avatarUrl: '/assets/aistudio/image_14948eef.png',
          featured: true,
          paragraphs: [
            'Pak Fatrian’s kinesthetic learning style and quick adaptability helped him build confidence in elevating his personal brand. His thirst for growth—while staying grounded—allowed him to expand with clarity and purpose.',
            'Let’s not keep our lights hidden within.',
            'Beyond our collaboration, I feel honoured to witness his journey, especially his dedication to creating impact through the water industry.',
            'If you\'re seeking a speaker on leadership, change management, or someone deeply rooted in the water industry, I couldn’t recommend Pak Fatrian more.',
            'He’s building more than a presence—he’s creating meaningful influence.',
          ],
        },
        {
          id: 'delroy-hector',
          category: 'Kepemimpinan Komersial Global',
          author: 'Delroy Hector',
          role: 'Commercial Director Caribbean',
          organization: 'Veolia Water Tech',
          avatarUrl: '/assets/aistudio/image_3708f2d5.png',
          paragraphs: [
            'Fatrian, is a real asset in any business. He is both customer and commercially focused and drives results. He is also very personable and a pleasure to work with. To drive and support growth in Water and Waste Water treatment he pro-actively sought customer, colleague, channel partners and market feedback, using this to partner with Sales Leadership, Commercial Engineering, Regional and Global Business Leaders to: develop, deliver and promote profitable propositions and enhance both the customer and business growth through a period of significant market and brand growth.',
          ],
        },
        {
          id: 'pramudito-aw',
          category: 'Rekan Praktisi Teknologi Air',
          author: 'Pramudito A. W.',
          role: 'Water & Process Liquid Purification and Separation Enthusiast | Membrane (UF, NF, RO) & Ion Exchange Resin Technology',
          avatarUrl: '/assets/aistudio/image_4fa371bb.png',
          paragraphs: [
            'Fatrian is a hard worker with high determination. He can think strategically, act technically, open minded, and has a good communication skills. He can work as a team as well as a leader. I believe that he will always do the best for both his career & life.',
          ],
        },
        {
          id: 'jason-haase',
          category: 'Rekan Kepemimpinan SUEZ',
          author: 'Jason Haase',
          role: 'Filters & Spiral Wound Membranes Global Product Line Director',
          organization: 'Veolia',
          avatarUrl: '/assets/aistudio/image_7e726aa0.png',
          paragraphs: [
            'Fatrian was a strong part of the SUEZ team in the time I worked with him - greatly appreciated his consistent professionalism, work ethic, and ability to learn quickly!',
          ],
        },
      ],
    },
    insights: {
      kicker: '08. Gagasan & Tulisan',
      heading: 'Insights on Water, Industry & Leadership',
      intro:
        'Catatan lapangan, analisis bisnis industri air, dan refleksi kepemimpinan yang dipublikasikan secara berkala di LinkedIn.',
      campaignTitle: 'Kampanye Tulisan #100HariNulis',
      campaignDescription:
        'Inisiatif konsistensi menulis di LinkedIn yang membahas realita teknis pengolahan air industri, ketahanan air nasional, tata kelola utilitas, serta strategi karier profesional teknik di Indonesia.',
      campaignCta: 'Ikuti #100HariNulis di LinkedIn',
      tracks: [
        {
          id: 'tech-water',
          tag: 'Teknologi & Operasi',
          title: 'Industrial Water Treatment & Membrane Systems',
          summary:
            'Pembahasan praktis seputar desain, keandalan operasi, dan optimasi biaya siklus hidup sistem RO, SWRO, UF, MBR, dan WWTP di lingkungan pabrik.',
          focusTopics: ['RO & SWRO', 'UF & MBR', 'WWTP & Water Reuse'],
          ctaLabel: 'Read on LinkedIn',
        },
        {
          id: 'security-governance',
          tag: 'Ketahanan Air',
          title: 'Water Security & Industrial Governance',
          summary:
            'Perspektif tata kelola air Indonesia, risiko kelangkaan air bagi sektor industri, dan peran kolaborasi lintas pemangku kepentingan.',
          focusTopics: ['Water Security Indonesia', 'Water Governance', 'Industrial Sustainability'],
          ctaLabel: 'Read on LinkedIn',
        },
        {
          id: 'strategy-career',
          tag: 'Strategi & Kepemimpinan',
          title: 'Business Strategy & Water Career Leadership',
          summary:
            'Menjembatani bahasa engineering ke keputusan direksi, pengembangan bisnis solusi air, serta pembinaan talenta profesional muda.',
          focusTopics: ['Business Strategy', 'Leadership', 'Career Development'],
          ctaLabel: 'Read on LinkedIn',
        },
      ],
    },
    nusawater: {
      kicker: '09. Inisiatif Komunitas',
      heading: 'Nusawater Community',
      positioning: 'Connecting Indonesia’s Water Professionals.',
      description:
        'Nusawater adalah inisiatif untuk menghubungkan para profesional, praktisi, akademisi, dan generasi muda yang memiliki kepedulian terhadap masa depan industri air Indonesia.',
      pillarsTitle: 'Fokus Kolaborasi Komunitas',
      pillars: [
        'Knowledge sharing',
        'Professional networking',
        'Career development',
        'Industrial water insights',
        'Collaboration opportunities',
      ],
      ctaLabel: 'Join Nusawater – Free',
      whatsappMessage:
        'Halo Pak Fatrian, saya ingin bergabung dengan komunitas Nusawater (Free). Mohon informasi link atau cara bergabungnya.',
    },
    contact: {
      kicker: '10. Hubungi & Kolaborasi',
      heading: "Let's Build a Water-Secure Future Together.",
      subheading:
        'Mari berkolaborasi untuk membangun masa depan industri air Indonesia yang lebih baik.',
      topicsLabel: 'Pilih kebutuhan kerja sama untuk pesan WhatsApp otomatis:',
      topics: [
        {
          id: 'speaker',
          label: 'Speaker & Moderator Invitation',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai undangan sebagai Speaker/Moderator untuk acara kami.',
        },
        {
          id: 'training',
          label: 'Corporate Training',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai kebutuhan Corporate Training pengolahan air industri di perusahaan kami.',
        },
        {
          id: 'mentoring',
          label: 'Professional Mentoring',
          message:
            'Halo Pak Fatrian, saya ingin menjadwalkan sesi Professional Mentoring terkait pengembangan karier di industri air.',
        },
        {
          id: 'partnership',
          label: 'Strategic Partnership',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai peluang Strategic Partnership di sektor air industri.',
        },
        {
          id: 'collaboration',
          label: 'Industry Collaboration',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai peluang Industry Collaboration dan ekosistem air Indonesia.',
        },
      ],
      whatsappButtonLabel: 'Diskusi via WhatsApp',
      directChannelsLabel: 'Kanal Komunikasi Resmi',
      whatsappTitle: 'WhatsApp Direct',
      socialLabel: 'Jejaring Profesional',
      availabilityNote:
        'Tidak perlu mengisi formulir panjang. Klik topik di atas untuk langsung terhubung via WhatsApp.',
    },
    footer: {
      tagline: "Solution Architect for Indonesia's Industrial Water · Jakarta, Indonesia",
      copyright: '© 2026 Fatrian Rusydy. Hak cipta dilindungi.',
      navigationTitle: 'Navigasi',
      connectTitle: 'Terhubung',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      defaultMessage:
        'Halo Pak Fatrian, saya ingin berdiskusi mengenai peluang kerja sama dan layanan profesional.',
    },
  },
  en: {
    meta: {
      langName: 'English',
      title: "Fatrian Rusydy | Solution Architect for Indonesia's Industrial Water",
    },
    nav: {
      items: [
        { id: 'home', label: 'Home', href: '#home' },
        { id: 'about', label: 'About', href: '#about' },
        { id: 'expertise', label: 'Expertise', href: '#expertise' },
        { id: 'services', label: 'Services', href: '#services' },
        { id: 'experience', label: 'Experience', href: '#experience' },
        { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
        { id: 'insights', label: 'Insights', href: '#insights' },
        { id: 'contact', label: 'Contact', href: '#contact' },
      ],
      connectCta: "Let's Connect",
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Jakarta, Indonesia · Executive Profile',
      name: 'FATRIAN RUSYDY',
      positioning: "Solution Architect for Indonesia's Industrial Water",
      tagline: 'Bridging Water Technology, Industrial Solutions & Business Strategy.',
      quote:
        '"Building smarter industrial water solutions for a more water-secure Indonesia."',
      roles: [
        'CEO, NIRA (PT Energi Jaya Inovasi)',
        'Strategic Communication & Digital, Indonesian Water Association (IdWA) 2025–2029',
        'Founder, Nusawater',
      ],
      primaryCta: 'Invite as Speaker',
      primaryCtaMessage:
        'Hello Fatrian, I would like to invite you as a speaker/moderator for our upcoming event.',
      secondaryCta: 'Explore Profile',
      portraitSlotLabel: 'Professional Portrait',
      portraitCaptionRole: 'CEO NIRA · IdWA · Founder Nusawater',
      highlights: [
        {
          value: '17+',
          label: 'Years of Experience',
          context: 'Industrial water engineering & commercial leadership',
        },
        {
          value: '80+',
          label: 'Industrial Water Projects',
          context: 'Delivered across diverse industrial facilities',
        },
        {
          value: '10',
          label: 'Organizations',
          context: 'Multinational corporations, national firms & associations',
        },
        {
          value: 'Southeast Asia',
          label: 'Regional Experience',
          context: 'Cross-border project & commercial leadership',
        },
      ],
    },
    about: {
      kicker: '01. Executive Profile',
      heading: 'Bridging Water Engineering Complexity with Strategic Business Decisions',
      paragraphs: [
        'Fatrian Rusydy is an ITB-trained Chemical Engineer and MBA graduate with 17+ years of experience in industrial water treatment.',
        'Throughout his career, he has contributed to 10 organizations, including Nalco, GE Water, SUEZ, and Gradiant.',
        "Currently serving as CEO of NIRA, he is also actively contributing to Indonesia's water industry ecosystem through the Indonesian Water Association (IdWA).",
        'Combining technical expertise in Reverse Osmosis (RO), Seawater Reverse Osmosis (SWRO), Ultrafiltration (UF), Membrane Bioreactor (MBR), and Wastewater Treatment Plants (WWTP), Fatrian bridges complex water technologies with business needs and strategic decision-making.',
      ],
      profileCardTitle: 'Leadership Snapshot',
      profileDetails: [
        {
          label: 'Executive Role',
          value: 'CEO, NIRA (PT Energi Jaya Inovasi)',
          logoKey: 'nira',
        },
        {
          label: 'Industry Association',
          value: 'Strategic Communication & Digital, IdWA (2025–2029)',
          logoKey: 'idwa',
        },
        { label: 'Community Initiative', value: 'Founder, Nusawater' },
        { label: 'Academic & Credential', value: 'B.Eng. Chemical Engineering (ITB) · MBA · PMP' },
        { label: 'Location', value: 'Jakarta, Indonesia' },
      ],
    },
    visionMission: {
      kicker: '02. Vision & Mission',
      heading: 'Strategic Direction for Water Security',
      visionLabel: 'Vision',
      visionStatement: '"Making Indonesia a global leader in water security."',
      missionLabel: 'Mission',
      missions: [
        {
          number: '01',
          text: 'Uncovering the root causes of water governance challenges through data and field experience.',
        },
        {
          number: '02',
          text: 'Sharing proven industrial water solutions and practical models.',
        },
        {
          number: '03',
          text: 'Developing the next generation of Indonesian water professionals.',
        },
      ],
      visualCaption: 'Water Security Architecture & Industrial Membrane Infrastructure',
    },
    expertise: {
      kicker: '03. Core Capabilities',
      heading: 'Areas of Expertise',
      intro:
        'Combining process engineering depth across water and wastewater treatment with commercial leadership, project delivery, and ecosystem building.',
      technical: {
        title: 'Technical Expertise',
        description:
          'System architecture, technical evaluation, and execution across raw water treatment, desalination, industrial reuse, and wastewater facilities.',
        items: [
          'Reverse Osmosis (RO)',
          'Seawater Reverse Osmosis (SWRO)',
          'Ultrafiltration (UF)',
          'Membrane Bioreactor (MBR)',
          'Water Treatment Plant (WTP)',
          'Wastewater Treatment Plant (WWTP)',
          'Industrial Water Reuse',
          'Water & Wastewater Management',
        ],
      },
      strategic: {
        title: 'Business & Strategic Expertise',
        description:
          'Commercial strategy, solution architecture, strategic alliances, and regional project leadership across Southeast Asia’s industrial water market.',
        items: [
          'Industrial Water Business Development',
          'Strategic Commercial Management',
          'Project Management',
          'Technical Sales & Consulting',
          'Industrial Solution Architecture',
          'Strategic Partnerships',
          'Business Development',
          'Water Industry Ecosystem Development',
        ],
      },
    },
    services: {
      kicker: '04. Advisory & Engagement',
      heading: 'How We Can Work Together',
      intro:
        'Structured professional engagements for conference organizers, industrial plant teams, corporate leaders, and emerging water professionals.',
      pricingNote:
        'Note: Listed fees represent starting rates. Final scope, custom curriculum, and scheduling are agreed directly via WhatsApp.',
      items: [
        {
          id: 'speaker',
          index: '01',
          category: 'Conferences & Forums',
          title: 'Speaker & Moderator',
          subtitle: 'Keynote / Panel Moderator',
          description:
            'Seminars, Panel Discussions, Corporate Conferences, and Industry Forums covering industrial water technology, water security, and sustainability strategy.',
          priceLabel: 'Starting from',
          priceValue: 'Rp5,000,000 / session',
          ctaLabel: 'Invite as Speaker',
          whatsappMessage:
            'Hello Fatrian, I would like to invite you as a Speaker/Moderator for our upcoming event. Here are the event details:',
        },
        {
          id: 'training',
          index: '02',
          category: 'Enterprise & Plant Teams',
          title: 'Corporate Training',
          subtitle: 'In-house Technical Water Treatment Training',
          description:
            'Tailored technical training for engineering teams, plant operators, and utility managers aligned with your facility’s treatment systems.',
          topics: ['RO', 'UF', 'MBR', 'WTP', 'WWTP', 'Industrial Water Management'],
          priceLabel: 'Starting from',
          priceValue: 'Rp15,000,000 / day',
          ctaLabel: 'Consult Training',
          whatsappMessage:
            'Hello Fatrian, I would like to consult on an in-house Corporate Water Treatment Training program for our company.',
        },
        {
          id: 'mentoring',
          index: '03',
          category: 'Career Advisory',
          title: 'Professional Mentoring',
          subtitle: 'Water Industry Career Mentoring',
          description:
            'Focused 1-on-1 mentoring to navigate engineering, project, and commercial career tracks in the national and multinational water sector.',
          duration: 'Duration: 60 minutes',
          priceLabel: 'Starting from',
          priceValue: 'Rp500,000',
          ctaLabel: 'Book Mentoring',
          whatsappMessage:
            'Hello Fatrian, I would like to book a 60-minute Professional Mentoring session for my career in the water industry.',
        },
        {
          id: 'interview',
          index: '04',
          category: 'Executive Readiness',
          title: 'Interview Preparation',
          subtitle: 'Professional Interview Preparation',
          description:
            'Targeted coaching and mock interview practice for engineering, technical sales, project management, and leadership roles.',
          duration: 'Duration: 60 minutes',
          priceLabel: 'Starting from',
          priceValue: 'Rp750,000',
          ctaLabel: 'Prepare Interview',
          whatsappMessage:
            'Hello Fatrian, I would like to book a 60-minute Interview Preparation session.',
        },
        {
          id: 'nusawater',
          index: '05',
          category: 'Ecosystem & Network',
          title: 'Nusawater Community',
          subtitle: 'Indonesian Water Professionals Community',
          description:
            'A collaborative network connecting practitioners, academics, and young professionals committed to advancing Indonesia’s water sector.',
          priceLabel: 'Membership',
          priceValue: 'FREE',
          ctaLabel: 'Join Nusawater',
          whatsappMessage:
            'Hello Fatrian, I would like to join the Nusawater community. Please share the community access details.',
          isCommunity: true,
        },
      ],
    },
    experience: {
      kicker: '05. Track Record',
      heading: 'Professional Journey & Credentials',
      timelineTitle: 'Career Timeline (2009 – Present)',
      credentialsTitle: 'Education & Certifications',
      career: [
        {
          period: '2026 – Present',
          role: 'CEO',
          organization: 'NIRA (PT Energi Jaya Inovasi)',
          logoKey: 'nira',
          isCurrent: true,
        },
        {
          period: '2023 – 2026',
          role: 'Head of Commercial – Water',
          organization: 'NIRA',
          logoKey: 'sunenergy',
        },
        {
          period: '2021 – 2023',
          role: 'Country Manager, Projects',
          organization: 'Gradiant',
          logoKey: 'gradiant',
        },
        {
          period: '2018 – 2021',
          role: 'Regional Lead & Country Sales Manager',
          organization: 'SUEZ',
          logoKey: 'suez',
        },
        {
          period: '2017 – 2018',
          role: 'Country Sales Manager, Water Engineered Systems',
          organization: 'GE Water & Process Technologies',
          logoKey: 'gewater',
        },
        {
          period: '2016 – 2017',
          role: 'Commercial Project Manager',
          organization: 'Tetra Pak',
          logoKey: 'tetrapak',
        },
        {
          period: '2012 – 2016',
          role: 'Customer Project Engineer',
          organization: 'Nalco Indonesia',
          logoKey: 'nalco',
        },
        {
          period: '2009 – 2012',
          role: 'Project & Utility Engineer',
          organization: 'BASF / Cognis',
          logoKey: 'basf',
        },
      ],
      credentials: [
        {
          type: 'education',
          logoKey: 'itb',
          category: 'Undergraduate Degree',
          institution: 'Institut Teknologi Bandung (ITB)',
          title: 'Bachelor of Chemical Engineering (S.T. Teknik Kimia)',
          period: '2004–2009',
        },
        {
          type: 'education',
          logoKey: 'uopeople',
          category: 'Graduate Degree',
          institution: 'University of the People',
          title: 'Master of Business Administration (MBA)',
        },
        {
          type: 'certification',
          category: 'Professional Credential',
          institution: 'Project Management',
          title: 'Project Management Professional (PMP)',
        },
      ],
    },
    portfolio: {
      kicker: '06. Portfolio & Impact',
      heading: 'Experience That Makes an Impact',
      highlightNumber: '80+',
      highlightTitle: 'Industrial Water Treatment Projects Across Southeast Asia',
      highlightDescription:
        'Project execution spans complex industrial water treatment challenges, desalination, process water purification, industrial reuse, and wastewater treatment solutions.',
      filters: [
        { key: 'all', label: 'All Documentation' },
        { key: 'events', label: 'Forums & IdWA' },
        { key: 'industrial', label: 'Field & Projects' },
      ],
      items: [
        {
          id: 'water-indonesia-2025',
          filterKey: 'events',
          category: 'Moderator & Industry Forum',
          title: 'Moderator – Water Indonesia 2025',
          organizer: 'IdWA x Global Water Partnership Southeast Asia',
          locationDate: 'JIExpo Kemayoran, Jakarta · September 13, 2025',
          summary:
            'Moderated the seminar session "Water Security for Indonesia: From Scarcity to Solutions" organized by the Indonesian Water Association (IdWA) in collaboration with Global Water Partnership Southeast Asia at Water Indonesia 2025.',
          imageUrl: '/src/assets/images/conference_forum_stage_1797305907560.jpg',
          imageAlt:
            'Representative Water Indonesia 2025 conference stage — documentation slot for Fatrian Rusydy moderator photo',
          isPlaceholderNote:
            'Representative forum stage visual — official Water Indonesia 2025 documentation photo to be uploaded.',
          externalUrl: 'https://idwa.or.id/',
          externalLabel: 'View IdWA Reference',
        },
        {
          id: 'idwa-water-engineer',
          filterKey: 'events',
          category: 'IdWA Association Activities',
          title: 'IdWA Professional Activities — Water Engineer Series',
          organizer: 'Indonesian Water Association (IdWA)',
          locationDate: 'Jakarta · 2025',
          summary:
            'Active contribution to capability-building programs within IdWA, including coordination for the Water Engineer 3.0 technical series and serving in Strategic Communication & Digital (2025–2029).',
          imageUrl: '/src/assets/images/membrane_engineering_detail_1797305908305.jpg',
          imageAlt:
            'Industrial water membrane modules featured in IdWA Water Engineer technical capacity programs',
          externalUrl: 'https://idwa.or.id/',
          externalLabel: 'Visit idwa.or.id',
        },
        {
          id: 'industrial-site-experience',
          filterKey: 'industrial',
          category: 'Field & Project Experience',
          title: 'Industrial Site Visit & Project Experience',
          organizer: '80+ Industrial Water Projects in Southeast Asia',
          locationDate: 'RO · SWRO · UF · MBR · WWTP',
          summary:
            'Hands-on industrial water project delivery, site engineering assessments, and membrane & wastewater system optimization across manufacturing and utility facilities.',
          imageUrl: '/src/assets/images/industrial_ro_facility_1797305906826.jpg',
          imageAlt:
            'Industrial Reverse Osmosis water treatment facility — representative field visit visual slot',
          isPlaceholderNote:
            'Representative industrial RO visual — approved field & site visit photos to be supplied.',
        },
      ],
      lightboxClose: 'Close preview',
      lightboxPrev: 'Previous item',
      lightboxNext: 'Next item',
    },
    testimonials: {
      kicker: '07. Endorsements',
      heading: 'What People Say',
      subtitle:
        'First-hand perspectives from collaboration partners, global water leaders, and former colleagues.',
      items: [
        {
          id: 'dewi-soemanegara',
          category: 'Program & Mentoring Collaboration',
          author: 'Dewi Fadhilah Soemanegara',
          role: 'Founder',
          organization: 'Aksa Academy Indonesia',
          avatarUrl: '/assets/aistudio/image_34728631.png',
          featured: true,
          paragraphs: [
            'Working with Fatrian Rusydy on the Aksa Academy x The Srikandi Active webinar project has been such a rewarding experience. From the very start, it was clear that he’s not just an expert in commercial and engineering, but also someone who genuinely cares about sharing knowledge and empowering others.',
            'As the Commercial Head of Water at NIRA, Fatrian brings a unique perspective, having worked across multiple industries before fully stepping into the water sector. His ability to bridge engineering, business, and leadership makes him a strong advocate for sustainable solutions and career growth.',
            'Beyond his technical expertise, Fatrian is a natural mentor. In his session on Becoming a Magnetic Talent, he didn’t just talk about career growth; he made it practical, relatable, and actionable. Working with him on this project, I saw firsthand how committed he is to helping others grow, not just in their careers but also in their confidence and mindset.',
            'If you’re looking for someone who understands water security, leadership, and career transformation, Fatrian is someone worth knowing. His dedication to his field and his generosity in sharing knowledge make him a standout leader and collaborator.',
          ],
        },
        {
          id: 'sampaguita-lamiran',
          category: 'Leadership & Personal Brand Collaboration',
          author: 'Sampaguita Lamiran',
          role: 'Founder',
          organization: 'The Srikandi Active',
          avatarUrl: '/assets/aistudio/image_14948eef.png',
          featured: true,
          paragraphs: [
            'Pak Fatrian’s kinesthetic learning style and quick adaptability helped him build confidence in elevating his personal brand. His thirst for growth—while staying grounded—allowed him to expand with clarity and purpose.',
            'Let’s not keep our lights hidden within.',
            'Beyond our collaboration, I feel honoured to witness his journey, especially his dedication to creating impact through the water industry.',
            'If you\'re seeking a speaker on leadership, change management, or someone deeply rooted in the water industry, I couldn’t recommend Pak Fatrian more.',
            'He’s building more than a presence—he’s creating meaningful influence.',
          ],
        },
        {
          id: 'delroy-hector',
          category: 'Global Commercial Leadership',
          author: 'Delroy Hector',
          role: 'Commercial Director Caribbean',
          organization: 'Veolia Water Tech',
          avatarUrl: '/assets/aistudio/image_3708f2d5.png',
          paragraphs: [
            'Fatrian, is a real asset in any business. He is both customer and commercially focused and drives results. He is also very personable and a pleasure to work with. To drive and support growth in Water and Waste Water treatment he pro-actively sought customer, colleague, channel partners and market feedback, using this to partner with Sales Leadership, Commercial Engineering, Regional and Global Business Leaders to: develop, deliver and promote profitable propositions and enhance both the customer and business growth through a period of significant market and brand growth.',
          ],
        },
        {
          id: 'pramudito-aw',
          category: 'Water Technology Practitioner Peer',
          author: 'Pramudito A. W.',
          role: 'Water & Process Liquid Purification and Separation Enthusiast | Membrane (UF, NF, RO) & Ion Exchange Resin Technology',
          avatarUrl: '/assets/aistudio/image_4fa371bb.png',
          paragraphs: [
            'Fatrian is a hard worker with high determination. He can think strategically, act technically, open minded, and has a good communication skills. He can work as a team as well as a leader. I believe that he will always do the best for both his career & life.',
          ],
        },
        {
          id: 'jason-haase',
          category: 'SUEZ Leadership Colleague',
          author: 'Jason Haase',
          role: 'Filters & Spiral Wound Membranes Global Product Line Director',
          organization: 'Veolia',
          avatarUrl: '/assets/aistudio/image_7e726aa0.png',
          paragraphs: [
            'Fatrian was a strong part of the SUEZ team in the time I worked with him - greatly appreciated his consistent professionalism, work ethic, and ability to learn quickly!',
          ],
        },
      ],
    },
    insights: {
      kicker: '08. Thought Leadership',
      heading: 'Insights on Water, Industry & Leadership',
      intro:
        'Field notes, commercial perspectives, and industry reflections published regularly on LinkedIn.',
      campaignTitle: '#100HariNulis Writing Campaign',
      campaignDescription:
        'A dedicated LinkedIn writing series exploring industrial water treatment realities, Indonesia’s water security, utility governance, and career leadership for engineers.',
      campaignCta: 'Follow #100HariNulis on LinkedIn',
      tracks: [
        {
          id: 'tech-water',
          tag: 'Technology & Operations',
          title: 'Industrial Water Treatment & Membrane Systems',
          summary:
            'Practical perspectives on system design, operational reliability, and lifecycle optimization across RO, SWRO, UF, MBR, and WWTP plants.',
          focusTopics: ['RO & SWRO', 'UF & MBR', 'WWTP & Water Reuse'],
          ctaLabel: 'Read on LinkedIn',
        },
        {
          id: 'security-governance',
          tag: 'Water Security',
          title: 'Water Security & Industrial Governance',
          summary:
            'Examining Indonesia’s water governance landscape, industrial water risk mitigation, and cross-sector sustainability collaboration.',
          focusTopics: ['Water Security Indonesia', 'Water Governance', 'Industrial Sustainability'],
          ctaLabel: 'Read on LinkedIn',
        },
        {
          id: 'strategy-career',
          tag: 'Strategy & Leadership',
          title: 'Business Strategy & Water Career Leadership',
          summary:
            'Translating engineering capabilities into boardroom value, industrial commercial strategy, and mentoring the next generation of water talent.',
          focusTopics: ['Business Strategy', 'Leadership', 'Career Development'],
          ctaLabel: 'Read on LinkedIn',
        },
      ],
    },
    nusawater: {
      kicker: '09. Community Initiative',
      heading: 'Nusawater Community',
      positioning: 'Connecting Indonesia’s Water Professionals.',
      description:
        'Nusawater is an initiative designed to connect professionals, practitioners, academics, and young talents who share a commitment to the future of Indonesia’s water industry.',
      pillarsTitle: 'Community Pillars',
      pillars: [
        'Knowledge sharing',
        'Professional networking',
        'Career development',
        'Industrial water insights',
        'Collaboration opportunities',
      ],
      ctaLabel: 'Join Nusawater – Free',
      whatsappMessage:
        'Hello Fatrian, I would like to join the Nusawater community (Free). Please share how I can get started.',
    },
    contact: {
      kicker: '10. Connect & Collaborate',
      heading: "Let's Build a Water-Secure Future Together.",
      subheading:
        "Let's collaborate to build a stronger, more resilient future for Indonesia's industrial water ecosystem.",
      topicsLabel: 'Select an engagement topic to pre-fill your WhatsApp message:',
      topics: [
        {
          id: 'speaker',
          label: 'Speaker & Moderator Invitation',
          message:
            'Hello Fatrian, I would like to discuss inviting you as a Speaker/Moderator for our upcoming event.',
        },
        {
          id: 'training',
          label: 'Corporate Training',
          message:
            'Hello Fatrian, I would like to discuss an in-house Corporate Water Training program for our team.',
        },
        {
          id: 'mentoring',
          label: 'Professional Mentoring',
          message:
            'Hello Fatrian, I would like to schedule a Professional Mentoring session regarding a career in the water industry.',
        },
        {
          id: 'partnership',
          label: 'Strategic Partnership',
          message:
            'Hello Fatrian, I would like to explore Strategic Partnership opportunities in the industrial water sector.',
        },
        {
          id: 'collaboration',
          label: 'Industry Collaboration',
          message:
            "Hello Fatrian, I would like to discuss Industry Collaboration opportunities for Indonesia's water ecosystem.",
        },
      ],
      whatsappButtonLabel: 'Message via WhatsApp',
      directChannelsLabel: 'Official Channels',
      whatsappTitle: 'WhatsApp Direct',
      socialLabel: 'Professional Networks',
      availabilityNote:
        'No lengthy forms required. Select a topic above to open a tailored WhatsApp conversation immediately.',
    },
    footer: {
      tagline: "Solution Architect for Indonesia's Industrial Water · Jakarta, Indonesia",
      copyright: '© 2026 Fatrian Rusydy. All rights reserved.',
      navigationTitle: 'Navigation',
      connectTitle: 'Connect',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      defaultMessage:
        'Hello Fatrian, I would like to discuss collaboration opportunities and your professional services.',
    },
  },
};
