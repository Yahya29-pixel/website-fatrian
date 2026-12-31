export type Language = 'id' | 'en';
export type PageRoute = 'home' | 'about';

export interface NavItem {
  id: string;
  label: string;
  target: 'home' | 'about';
  sectionId?: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  context: string;
}

export interface CredibilityLogoItem {
  key: 'nira' | 'idwa' | 'gradiant' | 'suez' | 'gewater' | 'tetrapak' | 'nalco' | 'itb' | 'uopeople';
  label: string;
  kind: 'company' | 'institution';
}

export interface ProductItem {
  id: string;
  level: 'Free' | 'Entry' | 'Individual' | 'Premium' | 'Corporate';
  levelLabel: string;
  title: string;
  subtitle: string;
  description: string;
  format?: string;
  highlights?: string[];
  priceLabel: string;
  priceValue: string;
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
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
  logoKey?: 'itb' | 'uopeople' | 'pmi';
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
  imagePositionClass?: string;
  caption?: string;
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
    aboutTitle: string;
  };
  nav: {
    items: NavItem[];
    drawerExtraItems: NavItem[];
    connectCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    persona: string;
    authority: string;
    name: string;
    tagline: string;
    mission: string;
    roles: string[];
    primaryCta: string;
    secondaryCta: string;
    portraitSlotLabel: string;
    portraitCaptionRole: string;
  };
  credibility: {
    kicker: string;
    heading: string;
    description: string;
    logosLabel: string;
    highlights: HighlightMetric[];
    logos: CredibilityLogoItem[];
    aboutLinkLabel: string;
  };
  roadmap: {
    kicker: string;
    priceLabel: string;
    heading: string;
    description: string;
    insideTitle: string;
    insideItems: string[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    stageLabel: string;
    stageOptions: { value: string; label: string }[];
    submitLabel: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    downloadAgainLabel: string;
    whatsappShareLabel: string;
    whatsappMessagePrefix: string;
    privacyNote: string;
  };
  nusawater: {
    kicker: string;
    priceLabel: string;
    heading: string;
    positioning: string;
    description: string;
    pillarsTitle: string;
    pillars: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  story: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    missionLabel: string;
    missionStatement: string;
    visualCaption: string;
    aboutCtaLabel: string;
  };
  learn: {
    kicker: string;
    heading: string;
    intro: string;
    pilotNote: string;
    tierHeadings: {
      entry: string;
      individual: string;
      premium: string;
    };
    entryItems: ProductItem[];
    individualItems: ProductItem[];
    premiumItem: ProductItem;
  };
  speaking: {
    kicker: string;
    heading: string;
    intro: string;
    pilotNote: string;
    items: ProductItem[];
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
  insights: {
    kicker: string;
    heading: string;
    intro: string;
    campaignTitle: string;
    campaignDescription: string;
    campaignCta: string;
    tracks: InsightTrack[];
  };
  testimonials: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: TestimonialItem[];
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
  aboutPage: {
    backLabel: string;
    kicker: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    profileCardTitle: string;
    profileDetails: { label: string; value: string; logoKey?: 'nira' | 'idwa' }[];
    visionLabel: string;
    visionStatement: string;
    missionLabel: string;
    longTermMission: string;
    missions: { number: string; text: string }[];
    ctaHeading: string;
    ctaDescription: string;
    ctaPrimary: string;
    ctaSecondary: string;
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
  experience: {
    kicker: string;
    heading: string;
    timelineTitle: string;
    credentialsTitle: string;
    career: CareerEntry[];
    credentials: CredentialEntry[];
  };
  footer: {
    tagline: string;
    mission: string;
    copyright: string;
    navigationTitle: string;
    connectTitle: string;
  };
  floatingWhatsapp: {
    label: string;
    defaultMessage: string;
  };
}

const SHARED_CREDIBILITY_LOGOS: CredibilityLogoItem[] = [
  { key: 'nira', label: 'NIRA', kind: 'company' },
  { key: 'idwa', label: 'IdWA', kind: 'company' },
  { key: 'gradiant', label: 'Gradiant', kind: 'company' },
  { key: 'suez', label: 'SUEZ', kind: 'company' },
  { key: 'gewater', label: 'GE Water', kind: 'company' },
  { key: 'tetrapak', label: 'Tetra Pak', kind: 'company' },
  { key: 'nalco', label: 'Nalco Indonesia', kind: 'company' },
  { key: 'itb', label: 'ITB', kind: 'institution' },
  { key: 'uopeople', label: 'University of the People', kind: 'institution' },
];

export const CONTENT: Record<Language, ContentDictionary> = {
  id: {
    meta: {
      langName: 'Bahasa Indonesia',
      title: 'Fatrian Rusydy — The Water Career Guy | Building Careers and Businesses in Water',
      aboutTitle: 'Tentang Fatrian Rusydy — Rekam Jejak & Kompetensi Teknis',
    },
    nav: {
      items: [
        { id: 'home', label: 'Home', target: 'home', sectionId: 'home' },
        { id: 'about', label: 'About', target: 'about' },
        { id: 'learn', label: 'Learn', target: 'home', sectionId: 'learn' },
        { id: 'speaking', label: 'Speaking', target: 'home', sectionId: 'speaking' },
        { id: 'projects', label: 'Projects', target: 'home', sectionId: 'projects' },
      ],
      drawerExtraItems: [
        { id: 'roadmap', label: 'Roadmap', target: 'home', sectionId: 'roadmap' },
        { id: 'nusawater', label: 'Nusawater', target: 'home', sectionId: 'nusawater' },
        { id: 'story', label: 'My Story', target: 'home', sectionId: 'my-story' },
        { id: 'insights', label: 'Insights', target: 'home', sectionId: 'insights' },
        { id: 'testimonials', label: 'Testimonials', target: 'home', sectionId: 'testimonials' },
        { id: 'contact', label: 'Contact', target: 'home', sectionId: 'contact' },
      ],
      connectCta: "Let's Connect",
      openMenuLabel: 'Buka menu navigasi',
      closeMenuLabel: 'Tutup menu navigasi',
    },
    hero: {
      persona: 'The Water Career Guy',
      authority: 'Industrial Water Business Leader',
      name: 'Fatrian Rusydy',
      tagline: 'Building Careers and Businesses in Water.',
      mission:
        'Mengembangkan talenta dan bisnis yang akan membentuk masa depan industri air.',
      roles: [
        'CEO, NIRA (PT Energi Jaya Inovasi)',
        'Strategic Communication & Digital, IdWA (2025–2029)',
        'Founder, Nusawater',
      ],
      primaryCta: 'Unduh Roadmap Gratis',
      secondaryCta: 'Program & Layanan',
      portraitSlotLabel: 'Foto Profil Profesional',
      portraitCaptionRole: 'The Water Career Guy · CEO NIRA · Founder Nusawater',
    },
    credibility: {
      kicker: 'Kredibilitas Industri',
      heading: 'Berpengalaman dari Lapangan Teknik hingga Kepemimpinan Bisnis',
      description:
        'Lebih dari 17 tahun membangun karier dan proyek air industri lintas perusahaan multinasional, nasional, serta asosiasi profesi di Asia Tenggara.',
      logosLabel: 'Pernah berkontribusi & belajar di',
      highlights: [
        {
          value: '17+',
          label: 'Tahun Pengalaman',
          context: 'Rekayasa pengolahan air & komersial',
        },
        {
          value: '80+',
          label: 'Proyek Air Industri',
          context: 'Lintas fasilitas manufaktur & utilitas',
        },
        {
          value: '10',
          label: 'Organisasi',
          context: 'Multinasional, nasional & asosiasi',
        },
        {
          value: 'Asia Tenggara',
          label: 'Jangkauan Regional',
          context: 'Proyek & kepemimpinan lintas negara',
        },
      ],
      logos: SHARED_CREDIBILITY_LOGOS,
      aboutLinkLabel: 'Lihat riwayat karier, pendidikan & kompetensi teknis',
    },
    roadmap: {
      kicker: 'Free Resource · PDF',
      priceLabel: 'Gratis',
      heading: 'Free Water Career Roadmap',
      description:
        'Peta jalan praktis untuk mahasiswa teknik, engineer lapangan, maupun profesional yang ingin naik level ke peran spesialis, komersial, hingga kepemimpinan di industri air.',
      insideTitle: 'Apa yang Anda dapatkan di dalam PDF:',
      insideItems: [
        '4 tahap perjalanan karier: Fondasi, Spesialis, Komersial, dan Kepemimpinan.',
        'Daftar kompetensi teknis inti (WTP, WWTP, RO, SWRO, UF, MBR) dan keterampilan bisnis.',
        'Strategi transisi dari peran teknis menuju peran komersial dan manajemen proyek.',
        'Checklist tindakan praktis minggu ini dan akses ekosistem Nusawater.',
      ],
      formTitle: 'Dapatkan Water Career Roadmap PDF',
      formSubtitle: 'Isi nama dan email untuk langsung mengunduh file PDF gratis.',
      nameLabel: 'Nama lengkap',
      namePlaceholder: 'Contoh: Budi Santoso',
      emailLabel: 'Alamat email',
      emailPlaceholder: 'nama@email.com',
      stageLabel: 'Tahap karier saat ini',
      stageOptions: [
        { value: 'student', label: 'Mahasiswa / Fresh Graduate' },
        { value: 'early', label: '0–3 tahun di industri air / teknik' },
        { value: 'mid', label: '3–8 tahun (Engineer / Sales / Project)' },
        { value: 'switch', label: 'Profesional lintas industri yang ingin masuk ke sektor air' },
      ],
      submitLabel: 'Unduh Roadmap PDF Gratis',
      validationError: 'Mohon masukkan nama lengkap dan alamat email yang valid.',
      successTitle: 'PDF Roadmap siap digunakan',
      successMessage:
        'File Water-Career-Roadmap-Fatrian-Rusydy.pdf telah mulai diunduh. Simpan panduan ini dan mulai dari satu langkah aksi minggu ini.',
      downloadAgainLabel: 'Unduh Ulang PDF',
      whatsappShareLabel: 'Gabung Nusawater via WhatsApp',
      whatsappMessagePrefix: 'Halo Pak Fatrian, saya sudah mengunduh Water Career Roadmap PDF. Nama saya',
      privacyNote: 'Tanpa spam. Digunakan untuk membagikan panduan karier dan pembaruan Nusawater.',
    },
    nusawater: {
      kicker: 'Community Platform · Gratis',
      priceLabel: 'Gratis',
      heading: 'Nusawater Community',
      positioning: 'Connecting Indonesia’s Water Professionals.',
      description:
        'Platform komunitas gratis untuk bertukar pengalaman lapangan, memperluas jejaring industri, dan tumbuh bersama para praktisi, akademisi, serta talenta muda sektor air Indonesia.',
      pillarsTitle: 'Fokus Kolaborasi Komunitas',
      pillars: [
        'Knowledge sharing lintas disiplin',
        'Professional networking industri air',
        'Water career development',
        'Industrial water insights',
        'Collaboration opportunities',
      ],
      ctaLabel: 'Gabung Nusawater – Gratis',
      whatsappMessage:
        'Halo Pak Fatrian, saya ingin bergabung dengan komunitas Nusawater (Gratis). Mohon informasi link atau cara bergabungnya.',
    },
    story: {
      kicker: 'My Story',
      heading: 'Mengapa Saya Mendedikasikan Karier untuk Talenta & Bisnis Air',
      paragraphs: [
        'Perjalanan saya dimulai dari Teknik Kimia ITB dan peran utility engineer di lapangan—melihat langsung bagaimana setiap keputusan teknis memengaruhi keberlanjutan operasional pabrik dan lingkungan.',
        'Selama lebih dari 17 tahun di organisasi global dan nasional seperti Nalco, GE Water, SUEZ, Gradiant, hingga memimpin NIRA hari ini, saya menyaksikan satu pola yang berulang: tantangan air Indonesia tidak hanya soal teknologi, tetapi juga kesiapan manusianya dan ketajaman strategi bisnisnya.',
        'Dari keyakinan itulah lahir persona The Water Career Guy dan komunitas Nusawater—agar lebih banyak engineer, sales engineer, dan pemimpin muda tidak berjalan sendiri saat membangun karier bermakna di sektor air.',
      ],
      missionLabel: 'Long-Term Mission',
      missionStatement:
        'Developing the people and businesses that will shape the future of water.',
      visualCaption: 'Arah Kontribusi untuk Ketahanan Air Indonesia',
      aboutCtaLabel: 'Baca Profil Lengkap, Timeline & Kompetensi Teknis',
    },
    learn: {
      kicker: 'Learn With Me',
      heading: 'Program Pengembangan Karier Industri Air',
      intro:
        'Pilih format belajar yang sesuai dengan tahap perjalanan karier Anda—mulai dari kelas pengantar dan toolkit praktis hingga pendampingan intensif 4 minggu.',
      pilotNote:
        'Catatan: Harga yang tercantum adalah tarif pilot yang diusulkan untuk menguji kebutuhan pasar. Jadwal dan ketersediaan dikonfirmasi langsung melalui WhatsApp.',
      tierHeadings: {
        entry: 'Entry · Mulai dari Dasar',
        individual: 'Individual · Pendampingan 1-on-1',
        premium: 'Premium · Transformasi Intensif',
      },
      entryItems: [
        {
          id: 'masterclass',
          level: 'Entry',
          levelLabel: 'Entry · Kelas Terarah',
          title: 'Water Career Masterclass',
          subtitle: 'Peta jalan lengkap masuk & berkembang di industri air',
          description:
            'Sesi kelas ringkas dan aplikatif yang membedah lanskap perusahaan air, jalur engineering vs. komersial, serta keterampilan yang paling dicari perekrut.',
          format: 'Online Masterclass',
          priceLabel: 'Harga pilot',
          priceValue: 'Rp99–199K',
          ctaLabel: 'Daftar Interest',
          whatsappMessage:
            'Halo Pak Fatrian, saya tertarik mengikuti Water Career Masterclass (Rp99–199K). Mohon informasi jadwal batch berikutnya.',
        },
        {
          id: 'toolkit',
          level: 'Entry',
          levelLabel: 'Entry · Panduan Praktis',
          title: 'CV and Interview Toolkit',
          subtitle: 'Template & panduan siap pakai untuk posisi sektor air',
          description:
            'Paket referensi penulisan CV berorientasi dampak, daftar pertanyaan wawancara teknis maupun komersial, dan kerangka menjawab studi kasus.',
          format: 'Digital Toolkit',
          priceLabel: 'Harga pilot',
          priceValue: 'Rp149K',
          ctaLabel: 'Pesan Toolkit',
          whatsappMessage:
            'Halo Pak Fatrian, saya tertarik memesan CV and Interview Toolkit (Rp149K). Mohon informasi cara pembeliannya.',
        },
      ],
      individualItems: [
        {
          id: 'mentoring',
          level: 'Individual',
          levelLabel: 'Individual · 1-on-1',
          title: 'Career Mentoring',
          subtitle: 'Diskusi strategis 60 menit untuk arah karier Anda',
          description:
            'Pemetaan karier personal—baik Anda ingin masuk ke sektor air, berpindah dari teknis ke komersial, atau mempersiapkan langkah menuju peran kepemimpinan.',
          format: 'Durasi: 60 menit',
          priceLabel: 'Harga pilot',
          priceValue: 'Rp500K',
          ctaLabel: 'Booking Mentoring',
          whatsappMessage:
            'Halo Pak Fatrian, saya tertarik menjadwalkan sesi Career Mentoring 1-on-1 (Rp500K).',
        },
        {
          id: 'interview-prep',
          level: 'Individual',
          levelLabel: 'Individual · 1-on-1',
          title: 'Interview Preparation',
          subtitle: 'Simulasi wawancara intensif & umpan balik terukur',
          description:
            'Latihan wawancara terstruktur untuk peran process engineering, project management, sales engineering, hingga posisi manajerial di perusahaan air.',
          format: 'Durasi: 60 menit',
          priceLabel: 'Harga pilot',
          priceValue: 'Rp750K',
          ctaLabel: 'Jadwalkan Simulasi',
          whatsappMessage:
            'Halo Pak Fatrian, saya ingin menjadwalkan sesi Interview Preparation 1-on-1 (Rp750K).',
        },
      ],
      premiumItem: {
        id: 'accelerator',
        level: 'Premium',
        levelLabel: 'Premium · Cohort / Intensif',
        title: 'Four-week Water Career Accelerator',
        subtitle: 'Program akselerasi 4 minggu untuk membangun posisi & kesiapan karier di industri air',
        description:
          'Pendampingan terstruktur selama empat minggu yang menggabungkan fondasi industri air, positioning personal brand LinkedIn, perbaikan CV & wawancara, hingga strategi jejaring bersama pemimpin industri.',
        format: 'Durasi: 4 minggu terstruktur',
        highlights: [
          'Minggu 1: Peta ekosistem air, pemilihan jalur karier & positioning',
          'Minggu 2: Audit CV, portofolio proyek & optimasi profil LinkedIn',
          'Minggu 3: Simulasi wawancara teknis, komersial & studi kasus',
          'Minggu 4: Rencana aksi 90 hari & strategi networking profesional',
        ],
        priceLabel: 'Harga pilot',
        priceValue: 'Rp2,5–4 juta',
        ctaLabel: 'Daftar Waitlist Accelerator',
        whatsappMessage:
          'Halo Pak Fatrian, saya tertarik dengan Four-week Water Career Accelerator (Rp2,5–4 juta). Mohon informasi silabus dan jadwal cohort berikutnya.',
        featured: true,
      },
    },
    speaking: {
      kicker: 'Speaking & Corporate Training',
      heading: 'Kolaborasi untuk Organisasi, Forum & Tim Industri',
      intro:
        'Mendukung perusahaan manufaktur, utilitas, asosiasi, dan penyelenggara konferensi dengan perspektif praktis dari lapangan rekayasa sekaligus ruang rapat direksi.',
      pilotNote:
        'Nilai investasi merupakan tarif awal yang diusulkan. Ruang lingkup materi, durasi, dan jadwal disesuaikan melalui diskusi langsung.',
      items: [
        {
          id: 'speaking',
          level: 'Corporate',
          levelLabel: 'Corporate · Forum & Konferensi',
          title: 'Speaking Engagement',
          subtitle: 'Keynote Speaker, Panelis & Moderator',
          description:
            'Topik mencakup ketahanan air industri, kepemimpinan karier teknik, transformasi komersial sektor air, serta pembangunan ekosistem industri air Indonesia.',
          format: 'Seminar · Konferensi · Forum Industri',
          highlights: [
            'Keynote & panel discussion berbasis pengalaman lapangan',
            'Moderasi forum nasional maupun internasional',
            'Sesi kepemimpinan & karier untuk kampus atau perusahaan',
          ],
          priceLabel: 'Mulai dari',
          priceValue: 'Rp5 juta+',
          ctaLabel: 'Undang sebagai Narasumber',
          whatsappMessage:
            'Halo Pak Fatrian, saya ingin mengundang Bapak sebagai Speaker/Moderator untuk acara organisasi kami (mulai Rp5 juta+). Berikut detail singkat acaranya:',
          featured: true,
        },
        {
          id: 'corporate-training',
          level: 'Corporate',
          levelLabel: 'Corporate · In-House Program',
          title: 'Technical and Commercial Training',
          subtitle: 'Pelatihan tim engineering, operasi & komersial',
          description:
            'Kurikulum yang disesuaikan untuk meningkatkan pemahaman teknis sistem pengolahan air sekaligus ketajaman komersial dalam menjual dan mengelola solusi air industri.',
          format: 'In-house Workshop · Online / Offline',
          highlights: [
            'Modul teknis: RO, SWRO, UF, MBR, WTP, WWTP & water reuse',
            'Modul komersial: consultative technical sales & value selling',
            'Studi kasus berbasis tantangan operasional perusahaan Anda',
          ],
          priceLabel: 'Mulai dari',
          priceValue: 'Rp15 juta+',
          ctaLabel: 'Konsultasikan Training',
          whatsappMessage:
            'Halo Pak Fatrian, kami tertarik berdiskusi mengenai program Technical and Commercial Training untuk tim perusahaan kami (mulai Rp15 juta+).',
          featured: true,
        },
      ],
    },
    portfolio: {
      kicker: 'Selected Projects & Impact',
      heading: 'Rekam Jejak Proyek & Kontribusi Industri',
      highlightNumber: '80+',
      highlightTitle: 'Proyek Pengolahan Air Industri di Asia Tenggara',
      highlightDescription:
        'Pengalaman eksekusi meliputi pengolahan air baku, desalinasi, pemurnian air proses, daur ulang air industri, dan pengolahan air limbah di beragam fasilitas manufaktur dan utilitas.',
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
        {
          id: 'careerpreneur-ia-itb',
          filterKey: 'events',
          category: 'Mentorship & Komunitas',
          title: 'Mentorship with Careerpreneur for IA ITB',
          organizer: 'Careerpreneur108 × IA ITB',
          locationDate: 'Online Session · Juni 2021',
          summary:
            'Sesi berbagi dan mentoring karier bersama Careerpreneur108 untuk alumni IA ITB mengenai perjalanan profesional di bidang teknologi pengolahan air, manajemen proyek, serta sales & business development di kawasan ASEAN.',
          imageUrl: '/assets/aistudio/Mentorship_with_Careerpreneur_for_IA_ITB_05e2003e.jfif',
          imageAlt: 'Mentorship with Careerpreneur for IA ITB — Fatrian Rusydy (TK 04)',
          caption: 'mentorship with careerpreneur for IA ITB',
        },
        {
          id: 'asosiasi-chief-engineer',
          filterKey: 'events',
          category: 'Pembicara & Forum Industri',
          title: 'Speaker on Association of Chief Engineer (ACE), Jakarta, 2024',
          organizer: 'Association of Chief Engineer (ACE)',
          locationDate: 'Jakarta · 2024',
          summary:
            'Berbagi wawasan dan pengalaman praktis sebagai pembicara pada kegiatan Association of Chief Engineer (ACE) di Jakarta tahun 2024.',
          imageUrl:
            '/assets/aistudio/Speaker_on_Association_of_Chief_Engineer__ACE___Jakarta__2024_d40382ab.jfif',
          imageAlt:
            'Fatrian Rusydy sebagai pembicara di Association of Chief Engineer (ACE), Jakarta, 2024',
          imagePositionClass: 'object-[50%_15%]',
          caption: 'Speaker on Association of Chief Engineer (ACE), Jakarta, 2024',
        },
        {
          id: 'ipa-pdam-bekasi',
          filterKey: 'industrial',
          category: 'Kunjungan Lapangan & Infrastruktur Air',
          title: 'Fasilitas IPA - PDAM di Kab Bekasi',
          organizer: 'PDAM Kabupaten Bekasi',
          locationDate: 'Kabupaten Bekasi · Instalasi Pengolahan Air',
          summary:
            'Dokumentasi kunjungan lapangan pada fasilitas Instalasi Pengolahan Air (IPA) PDAM di Kabupaten Bekasi.',
          imageUrl: '/assets/aistudio/Fasilitas_IPA_-_PDAM_di_Kab_Bekasi_93fe627d.jfif',
          imageAlt: 'Fatrian Rusydy bersama rekan di fasilitas IPA PDAM Kabupaten Bekasi',
          imagePositionClass: 'object-[50%_38%]',
          caption: 'Fasilitas IPA - PDAM di Kab Bekasi',
        },
        {
          id: 'pak-slamet-nalco',
          filterKey: 'industrial',
          category: 'Kolaborasi & Rekan Lapangan',
          title: 'with Pak Slamet, Project Supervisor at NALCO',
          organizer: 'NALCO',
          locationDate: 'Dokumentasi Lapangan',
          summary:
            'Dokumentasi lapangan bersama Pak Slamet, Project Supervisor di NALCO.',
          imageUrl:
            '/assets/aistudio/with_Pak_Slamet__Project_Supervisor_at_NALCO_b53908ef.jfif',
          imageAlt: 'Fatrian Rusydy bersama Pak Slamet, Project Supervisor at NALCO',
          imagePositionClass: 'object-[50%_46%]',
          caption: 'with Pak Slamet, Project Supervisor at NALCO',
        },
        {
          id: 'suez-gotesco-training',
          filterKey: 'events',
          category: 'Pelatihan & Edukasi Teknis',
          title: 'Trainer for SUEZ Water Technologies & Solutions — GOTESCO Philippines',
          organizer: 'SUEZ Water Technologies & Solutions · GOTESCO',
          locationDate: 'Sesi Pelatihan Regional',
          summary:
            'Membawakan sesi pelatihan teknis teknologi pengolahan air sebagai trainer SUEZ Water Technologies and Solutions untuk tim GOTESCO Philippines.',
          imageUrl:
            '/assets/aistudio/As_a_trainer_for_Suez_Water_Technologies_and_Solutions_for_GOTESCO_Phillippines_4be3648f.jfif',
          imageAlt:
            'Fatrian Rusydy sebagai trainer SUEZ Water Technologies and Solutions untuk GOTESCO Philippines',
          imagePositionClass: 'object-[50%_20%]',
          caption:
            'As a trainer for Suez Water Technologies and Solutions for GOTESCO Philippines',
        },
        {
          id: 'post-mining-kaltim',
          filterKey: 'industrial',
          category: 'Pengolahan Air Industri & Pertambangan',
          title:
            'Containerized Water System — Post-Mining Activity, Kalimantan Timur',
          organizer: 'Site Pertambangan Kalimantan Timur',
          locationDate: 'Kalimantan Timur · Pascatambang',
          summary:
            'Kunjungan dan dokumentasi lapangan sistem pengolahan air terkontainerisasi (Containerized Water System) sebagai bagian dari aktivitas pascatambang di area tambang Kalimantan Timur.',
          imageUrl:
            '/assets/aistudio/Containerized_Water_System_as_part_of_Post-Mining_Activity_at_Mining_Site_at_Kalimantan_Timur_a11fd379.jfif',
          imageAlt:
            'Containerized Water System as part of Post-Mining Activity at Mining Site at Kalimantan Timur',
          imagePositionClass: 'object-[50%_40%]',
          caption:
            'Containerized Water System as part of Post-Mining Activity at Mining Site at Kalimantan Timur',
        },
        {
          id: 'suez-apac-presenter',
          filterKey: 'events',
          category: 'Pembicara & Presentasi Regional',
          title: 'Presenter for SUEZ APAC Region',
          organizer: 'SUEZ · APAC Region',
          locationDate: 'Presentasi Teknis Regional',
          summary:
            'Membawakan presentasi teknis mengenai kontaminan air dan unit proses pengolahan air (ion exchange, reverse osmosis, activated carbon, hingga deaeration) untuk lingkup SUEZ APAC Region.',
          imageUrl: '/assets/aistudio/Presenter_for_SUEZ_APAC_Region_29a695c3.jpg',
          imageAlt: 'Fatrian Rusydy — Presenter for SUEZ APAC Region',
          imagePositionClass: 'object-[50%_20%]',
          caption: 'Presenter for SUEZ APAC Region',
        },
        {
          id: 'usahid-green-tech',
          filterKey: 'events',
          category: 'Pembicara & Talk Show Kampus',
          title:
            'Speaker on Green Tech Revolution Innovating for a Sustainable Future at Usahid',
          organizer: 'Engineering Fair · Universitas Sahid',
          locationDate: 'Universitas Sahid · 2025',
          summary:
            'Menjadi pembicara pada talk show Engineering Fair dalam rangkaian Dies Natalis ke-37 Universitas Sahid bertema Green Tech Revolution: Innovating for a Sustainable Future.',
          imageUrl:
            '/assets/aistudio/Speaker_on_Green_Tech_Revolution_Innovating_for_a_Sustainable_Future_at_Usahid_60210eff.jfif',
          imageAlt:
            'Fatrian Rusydy — Speaker on Green Tech Revolution Innovating for a Sustainable Future at Usahid',
          imagePositionClass: 'object-[50%_25%]',
          caption:
            'Speaker on Green Tech Revolution Innovating for a Sustainable Future at Usahid',
        },
        {
          id: 'halal-bihalal-ia-itb',
          filterKey: 'events',
          category: 'Komunitas & Jejaring Alumni',
          title: 'Halal bihalal IA ITB',
          organizer: 'Ikatan Alumni ITB (IA ITB)',
          locationDate: 'Jakarta · 2022',
          summary:
            'Dokumentasi silaturahmi dan jejaring bersama alumni pada acara Halal bihalal Ikatan Alumni ITB (IA ITB) di SMESCO, Jakarta.',
          imageUrl: '/assets/aistudio/Halal_bihalal_IA_ITB_9570a9e1.jfif',
          imageAlt: 'Fatrian Rusydy bersama rekan di acara Halal bihalal IA ITB',
          imagePositionClass: 'object-[50%_30%]',
          caption: 'Halal bihalal IA ITB',
        },
      ],
      lightboxClose: 'Tutup pratinjau',
      lightboxPrev: 'Dokumentasi sebelumnya',
      lightboxNext: 'Dokumentasi berikutnya',
    },
    insights: {
      kicker: 'Featured Insights',
      heading: 'Gagasan seputar Air, Bisnis & Karier',
      intro:
        'Catatan lapangan, analisis industri, dan panduan pengembangan karier yang dipublikasikan secara berkala di LinkedIn.',
      campaignTitle: 'Kampanye Tulisan #100HariNulis',
      campaignDescription:
        'Inisiatif konsistensi menulis di LinkedIn yang membahas realita teknis pengolahan air industri, ketahanan air nasional, tata kelola utilitas, serta strategi karier profesional teknik di Indonesia.',
      campaignCta: 'Baca Artikel di LinkedIn',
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
          focusTopics: ['Water Security Indonesia', 'Water Governance', 'Sustainability'],
          ctaLabel: 'Read on LinkedIn',
        },
        {
          id: 'strategy-career',
          tag: 'Karier & Kepemimpinan',
          title: 'Business Strategy & Water Career Leadership',
          summary:
            'Menjembatani bahasa engineering ke keputusan direksi, pengembangan bisnis solusi air, serta pembinaan talenta profesional muda.',
          focusTopics: ['Water Career', 'Commercial Strategy', 'Leadership'],
          ctaLabel: 'Read on LinkedIn',
        },
      ],
    },
    testimonials: {
      kicker: 'Testimonials',
      heading: 'Apa Kata Mitra & Rekan Kerja',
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
            'Beyond his technical expertise, Fatrian is a natural mentor. In his session on Becoming a Magnetic Talent, he didn’t just talk about career growth; he made it practical, relatable, and actionable. Working with him on this project, I saw firsthand how committed he is to helping others grow, not just in their careers but also in their confidence and mindset.',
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
            "If you're seeking a speaker on leadership, change management, or someone deeply rooted in the water industry, I couldn’t recommend Pak Fatrian more.",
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
    contact: {
      kicker: 'Contact & Collaboration',
      heading: 'Mari Berkolaborasi Membangun Karier & Bisnis Air',
      subheading:
        'Baik Anda mencari pendampingan karier, pelatihan tim, undangan berbicara, maupun kemitraan strategis industri air—pilih topik untuk langsung terhubung.',
      topicsLabel: 'Pilih topik kebutuhan Anda:',
      topics: [
        {
          id: 'career-program',
          label: 'Masterclass / Accelerator',
          message:
            'Halo Pak Fatrian, saya tertarik dengan program belajar karier industri air (Masterclass / Toolkit / Accelerator). Mohon informasi lebih lanjut.',
        },
        {
          id: 'mentoring',
          label: 'Mentoring / Interview Prep',
          message:
            'Halo Pak Fatrian, saya ingin menjadwalkan sesi 1-on-1 Career Mentoring atau Interview Preparation.',
        },
        {
          id: 'speaking',
          label: 'Speaking Engagement',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai undangan sebagai Speaker/Moderator untuk acara kami.',
        },
        {
          id: 'training',
          label: 'Corporate Training',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai program Technical and Commercial Training untuk tim perusahaan kami.',
        },
        {
          id: 'partnership',
          label: 'Strategic Partnership',
          message:
            'Halo Pak Fatrian, saya ingin berdiskusi mengenai peluang Strategic Partnership atau kolaborasi di sektor air industri.',
        },
      ],
      whatsappButtonLabel: 'Hubungi via WhatsApp',
      directChannelsLabel: 'Kanal Komunikasi Resmi',
      whatsappTitle: 'WhatsApp Direct',
      socialLabel: 'Jejaring Profesional',
      availabilityNote:
        'Tidak perlu mengisi formulir panjang. Pilih topik di atas untuk membuka pesan WhatsApp otomatis.',
    },
    aboutPage: {
      backLabel: 'Kembali ke Beranda',
      kicker: 'About · Industrial Water Business Leader',
      heading: 'Fatrian Rusydy — The Water Career Guy',
      lead: 'Menjembatani rekayasa teknologi air, strategi bisnis industri, dan pengembangan talenta untuk masa depan air Indonesia.',
      paragraphs: [
        'Fatrian Rusydy adalah Insinyur Kimia lulusan Institut Teknologi Bandung (ITB) dan pemegang gelar MBA (University of the People) serta sertifikasi PMP, dengan pengalaman lebih dari 17 tahun di bidang pengolahan air industri.',
        'Sepanjang perjalanan kariernya, Fatrian telah berkontribusi di 10 organisasi—termasuk BASF / Cognis, Nalco Indonesia, Tetra Pak, GE Water, SUEZ, Gradiant, hingga memimpin NIRA (PT Energi Jaya Inovasi) sebagai CEO.',
        'Selain memimpin bisnis air industri, ia aktif memperkuat ekosistem melalui peran Strategic Communication & Digital di Indonesian Water Association (IdWA) periode 2025–2029 serta mendirikan komunitas Nusawater untuk menghubungkan profesional air Indonesia.',
      ],
      profileCardTitle: 'Ringkasan Kepemimpinan',
      profileDetails: [
        {
          label: 'Persona Publik',
          value: 'The Water Career Guy',
        },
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
        {
          label: 'Platform Komunitas',
          value: 'Founder, Nusawater',
        },
        {
          label: 'Pendidikan & Sertifikasi',
          value: 'S.T. Teknik Kimia (ITB) · MBA · PMP',
        },
        {
          label: 'Basis Operasional',
          value: 'Jakarta, Indonesia',
        },
      ],
      visionLabel: 'Visi',
      visionStatement: '"Menjadikan Indonesia pemimpin global dalam ketahanan air."',
      missionLabel: 'Misi Jangka Panjang',
      longTermMission:
        'Developing the people and businesses that will shape the future of water.',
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
      ctaHeading: 'Ingin Belajar atau Berkolaborasi?',
      ctaDescription:
        'Kembali ke beranda untuk mengunduh Free Water Career Roadmap, melihat program mentoring & Accelerator, atau menghubungi langsung untuk undangan berbicara dan training korporat.',
      ctaPrimary: 'Jelajahi Program di Beranda',
      ctaSecondary: 'Diskusi via WhatsApp',
    },
    expertise: {
      kicker: 'Kompetensi Teknis & Bisnis',
      heading: 'Keahlian Inti Industri Air',
      intro:
        'Kombinasi keahlian rekayasa proses pengolahan air dengan kepemimpinan komersial, manajemen proyek, dan pengembangan ekosistem industri.',
      technical: {
        title: 'Kompetensi Teknis',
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
    experience: {
      kicker: 'Rekam Jejak Karier',
      heading: 'Detail Perjalanan Karier & Kredensial',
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
          logoKey: 'pmi',
          category: 'Sertifikasi Profesional',
          institution: 'Project Management',
          title: 'Project Management Professional (PMP)',
        },
      ],
    },
    footer: {
      tagline: 'The Water Career Guy · Industrial Water Business Leader · Building Careers and Businesses in Water.',
      mission: 'Developing the people and businesses that will shape the future of water.',
      copyright: '© 2026 Fatrian Rusydy. Hak cipta dilindungi.',
      navigationTitle: 'Navigasi',
      connectTitle: 'Terhubung',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      defaultMessage:
        'Halo Pak Fatrian, saya ingin berdiskusi mengenai program karier, speaking, training, atau kolaborasi industri air.',
    },
  },
  en: {
    meta: {
      langName: 'English',
      title: 'Fatrian Rusydy — The Water Career Guy | Building Careers and Businesses in Water',
      aboutTitle: 'About Fatrian Rusydy — Career Timeline & Technical Competencies',
    },
    nav: {
      items: [
        { id: 'home', label: 'Home', target: 'home', sectionId: 'home' },
        { id: 'about', label: 'About', target: 'about' },
        { id: 'learn', label: 'Learn', target: 'home', sectionId: 'learn' },
        { id: 'speaking', label: 'Speaking', target: 'home', sectionId: 'speaking' },
        { id: 'projects', label: 'Projects', target: 'home', sectionId: 'projects' },
      ],
      drawerExtraItems: [
        { id: 'roadmap', label: 'Roadmap', target: 'home', sectionId: 'roadmap' },
        { id: 'nusawater', label: 'Nusawater', target: 'home', sectionId: 'nusawater' },
        { id: 'story', label: 'My Story', target: 'home', sectionId: 'my-story' },
        { id: 'insights', label: 'Insights', target: 'home', sectionId: 'insights' },
        { id: 'testimonials', label: 'Testimonials', target: 'home', sectionId: 'testimonials' },
        { id: 'contact', label: 'Contact', target: 'home', sectionId: 'contact' },
      ],
      connectCta: "Let's Connect",
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    hero: {
      persona: 'The Water Career Guy',
      authority: 'Industrial Water Business Leader',
      name: 'Fatrian Rusydy',
      tagline: 'Building Careers and Businesses in Water.',
      mission:
        'Developing the people and businesses that will shape the future of water.',
      roles: [
        'CEO, NIRA (PT Energi Jaya Inovasi)',
        'Strategic Communication & Digital, IdWA (2025–2029)',
        'Founder, Nusawater',
      ],
      primaryCta: 'Get Free Career Roadmap',
      secondaryCta: 'Explore Programs',
      portraitSlotLabel: 'Professional Portrait',
      portraitCaptionRole: 'The Water Career Guy · CEO NIRA · Founder Nusawater',
    },
    credibility: {
      kicker: 'Career Credibility',
      heading: 'Proven From Field Engineering to Executive Business Leadership',
      description:
        'Over 17 years building careers and delivering industrial water projects across multinational corporations, national firms, and industry associations in Southeast Asia.',
      logosLabel: 'Career & academic affiliation across',
      highlights: [
        {
          value: '17+',
          label: 'Years of Experience',
          context: 'Industrial water engineering & commercial leadership',
        },
        {
          value: '80+',
          label: 'Industrial Water Projects',
          context: 'Delivered across manufacturing & utility facilities',
        },
        {
          value: '10',
          label: 'Organizations',
          context: 'Multinational, national firms & associations',
        },
        {
          value: 'Southeast Asia',
          label: 'Regional Experience',
          context: 'Cross-border project & commercial leadership',
        },
      ],
      logos: SHARED_CREDIBILITY_LOGOS,
      aboutLinkLabel: 'View career timeline, education & technical competencies',
    },
    roadmap: {
      kicker: 'Free Resource · PDF',
      priceLabel: 'Free',
      heading: 'Free Water Career Roadmap',
      description:
        'A practical roadmap for engineering students, field engineers, and mid-career professionals aiming to move into specialist, commercial, or leadership roles in water.',
      insideTitle: 'What is inside the PDF:',
      insideItems: [
        '4 career stages: Foundation, Specialist, Commercial, and Leadership.',
        'Core technical competencies (WTP, WWTP, RO, SWRO, UF, MBR) paired with business skills.',
        'How to transition from engineering roles into commercial & project leadership.',
        'Immediate weekly action checklist and Nusawater community access.',
      ],
      formTitle: 'Download the Water Career Roadmap PDF',
      formSubtitle: 'Enter your name and email to download your free PDF immediately.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Budi Santoso',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@email.com',
      stageLabel: 'Current career stage',
      stageOptions: [
        { value: 'student', label: 'Student / Fresh Graduate' },
        { value: 'early', label: '0–3 years in water / engineering' },
        { value: 'mid', label: '3–8 years (Engineer / Sales / Project)' },
        { value: 'switch', label: 'Transitioning from another industry into water' },
      ],
      submitLabel: 'Download Free Roadmap PDF',
      validationError: 'Please enter your full name and a valid email address.',
      successTitle: 'Your Roadmap PDF is ready',
      successMessage:
        'Water-Career-Roadmap-Fatrian-Rusydy.pdf has started downloading. Save it and commit to one action step this week.',
      downloadAgainLabel: 'Download PDF Again',
      whatsappShareLabel: 'Join Nusawater via WhatsApp',
      whatsappMessagePrefix: 'Hello Fatrian, I just downloaded the Water Career Roadmap PDF. My name is',
      privacyNote: 'No spam. Used only for water career resources and Nusawater updates.',
    },
    nusawater: {
      kicker: 'Community Platform · Free',
      priceLabel: 'Free',
      heading: 'Nusawater Community',
      positioning: 'Connecting Indonesia’s Water Professionals.',
      description:
        'A free community platform to exchange field insights, expand professional networks, and grow alongside practitioners, academics, and emerging leaders in Indonesia’s water sector.',
      pillarsTitle: 'Community Pillars',
      pillars: [
        'Cross-disciplinary knowledge sharing',
        'Water industry professional networking',
        'Water career development',
        'Industrial water insights',
        'Collaboration opportunities',
      ],
      ctaLabel: 'Join Nusawater – Free',
      whatsappMessage:
        'Hello Fatrian, I would like to join the Nusawater community (Free). Please share how I can get started.',
    },
    story: {
      kicker: 'My Story',
      heading: 'Why I Focus on Building Both Careers and Businesses in Water',
      paragraphs: [
        'My journey began in Chemical Engineering at ITB and hands-on utility engineering—seeing firsthand how technical decisions shape plant reliability and environmental outcomes.',
        'Across 17+ years at Nalco, GE Water, SUEZ, Gradiant, and now leading NIRA as CEO, one truth kept repeating: Indonesia’s water challenges are not solved by technology alone—they depend on capable people and sound commercial strategy.',
        'That conviction led to The Water Career Guy and Nusawater—so engineers, commercial professionals, and future leaders do not have to navigate water careers alone.',
      ],
      missionLabel: 'Long-Term Mission',
      missionStatement:
        'Developing the people and businesses that will shape the future of water.',
      visualCaption: 'Strategic Direction for Indonesia’s Water Security',
      aboutCtaLabel: 'Read Full Profile, Career Timeline & Technical Competencies',
    },
    learn: {
      kicker: 'Learn With Me',
      heading: 'Structured Programs for Water Industry Careers',
      intro:
        'Choose the format that fits your current stage—from entry-level classes and toolkits to 1-on-1 coaching and the four-week accelerator.',
      pilotNote:
        'Note: These are proposed pilot prices to test demand. Schedules and availability are confirmed directly via WhatsApp.',
      tierHeadings: {
        entry: 'Entry · Build Your Foundation',
        individual: 'Individual · 1-on-1 Advisory',
        premium: 'Premium · Intensive Cohort',
      },
      entryItems: [
        {
          id: 'masterclass',
          level: 'Entry',
          levelLabel: 'Entry · Guided Session',
          title: 'Water Career Masterclass',
          subtitle: 'Clear roadmap for breaking into and growing in water',
          description:
            'A focused masterclass mapping water industry employers, engineering vs. commercial tracks, and the exact skills hiring managers look for.',
          format: 'Online Masterclass',
          priceLabel: 'Proposed pilot price',
          priceValue: 'Rp99–199K',
          ctaLabel: 'Join Next Class',
          whatsappMessage:
            'Hello Fatrian, I am interested in the Water Career Masterclass (Rp99–199K). Please share upcoming batch details.',
        },
        {
          id: 'toolkit',
          level: 'Entry',
          levelLabel: 'Entry · Practical Resource',
          title: 'CV and Interview Toolkit',
          subtitle: 'Ready-to-use templates and interview prep guide',
          description:
            'An actionable toolkit covering impact-driven CV templates, technical & commercial interview questions, and structured case frameworks.',
          format: 'Digital Toolkit',
          priceLabel: 'Proposed pilot price',
          priceValue: 'Rp149K',
          ctaLabel: 'Get the Toolkit',
          whatsappMessage:
            'Hello Fatrian, I would like to purchase the CV and Interview Toolkit (Rp149K). Please share how to proceed.',
        },
      ],
      individualItems: [
        {
          id: 'mentoring',
          level: 'Individual',
          levelLabel: 'Individual · 1-on-1',
          title: 'Career Mentoring',
          subtitle: '60-minute focused strategy session for your career',
          description:
            'Personalized career mapping whether you are entering water, transitioning from technical to commercial roles, or preparing for leadership.',
          format: 'Duration: 60 minutes',
          priceLabel: 'Proposed pilot price',
          priceValue: 'Rp500K',
          ctaLabel: 'Book Mentoring',
          whatsappMessage:
            'Hello Fatrian, I would like to book a 1-on-1 Career Mentoring session (Rp500K).',
        },
        {
          id: 'interview-prep',
          level: 'Individual',
          levelLabel: 'Individual · 1-on-1',
          title: 'Interview Preparation',
          subtitle: 'Targeted mock interview & actionable feedback',
          description:
            'Intensive practice covering process engineering, project management, technical sales, and commercial leadership interviews.',
          format: 'Duration: 60 minutes',
          priceLabel: 'Proposed pilot price',
          priceValue: 'Rp750K',
          ctaLabel: 'Prepare Interview',
          whatsappMessage:
            'Hello Fatrian, I would like to book a 1-on-1 Interview Preparation session (Rp750K).',
        },
      ],
      premiumItem: {
        id: 'accelerator',
        level: 'Premium',
        levelLabel: 'Premium · Four-Week Program',
        title: 'Four-week Water Career Accelerator',
        subtitle: 'Comprehensive four-week sprint to accelerate your water industry career',
        description:
          'A structured program combining water industry positioning, LinkedIn personal branding, CV & interview mastery, and direct networking strategy for ambitious water professionals.',
        format: 'Duration: 4 weeks structured',
        highlights: [
          'Week 1: Water ecosystem map, career track selection & positioning',
          'Week 2: CV overhaul, project storytelling & LinkedIn profile optimization',
          'Week 3: Technical, commercial & case-based mock interviews',
          'Week 4: 90-day career action plan & industry networking playbook',
        ],
        priceLabel: 'Proposed pilot price',
        priceValue: 'Rp2.5–4 million',
        ctaLabel: 'Join Accelerator Waitlist',
        whatsappMessage:
          'Hello Fatrian, I am interested in the Four-week Water Career Accelerator (Rp2.5–4 million). Please share the syllabus and next cohort dates.',
        featured: true,
      },
    },
    speaking: {
      kicker: 'Speaking & Corporate Training',
      heading: 'Commercial Engagements for Companies & Industry Forums',
      intro:
        'Equipping manufacturing firms, utilities, associations, and conferences with grounded insight from both field engineering and boardroom commercial leadership.',
      pilotNote:
        'Listed rates represent proposed pilot starting fees. Final curriculum, scope, and scheduling are tailored via direct inquiry.',
      items: [
        {
          id: 'speaking',
          level: 'Corporate',
          levelLabel: 'Corporate · Conferences & Forums',
          title: 'Speaking Engagement',
          subtitle: 'Keynote Speaker, Panelist & Moderator',
          description:
            'Talks covering industrial water security, engineering-to-business career leadership, commercial transformation in water, and ecosystem building.',
          format: 'Seminars · Conferences · Forums',
          highlights: [
            'Field-grounded keynotes & executive panel discussions',
            'National and regional forum moderation',
            'Leadership & career talks for universities and enterprises',
          ],
          priceLabel: 'Proposed starting price',
          priceValue: 'Rp5 million+',
          ctaLabel: 'Invite as Speaker',
          whatsappMessage:
            'Hello Fatrian, I would like to invite you for a Speaking Engagement (Rp5 million+). Here are the event details:',
          featured: true,
        },
        {
          id: 'corporate-training',
          level: 'Corporate',
          levelLabel: 'Corporate · In-House Workshop',
          title: 'Technical and Commercial Training',
          subtitle: 'Tailored training for engineering, plant & commercial teams',
          description:
            'Structured in-house workshops blending industrial water treatment fundamentals with consultative commercial capabilities.',
          format: 'In-house Workshop · Online / Onsite',
          highlights: [
            'Technical tracks: RO, SWRO, UF, MBR, WTP, WWTP & water reuse',
            'Commercial tracks: technical sales & value-based solutioning',
            'Practical case discussions aligned to your facility goals',
          ],
          priceLabel: 'Proposed starting price',
          priceValue: 'Rp15 million+',
          ctaLabel: 'Consult Training',
          whatsappMessage:
            'Hello Fatrian, we would like to discuss a Technical and Commercial Training program for our team (Rp15 million+).',
          featured: true,
        },
      ],
    },
    portfolio: {
      kicker: 'Selected Projects & Impact',
      heading: 'Executive Track Record & Industry Impact',
      highlightNumber: '80+',
      highlightTitle: 'Industrial Water Treatment Projects Across Southeast Asia',
      highlightDescription:
        'Project execution spans raw water treatment, desalination, process water purification, industrial reuse, and wastewater treatment solutions.',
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
        {
          id: 'careerpreneur-ia-itb',
          filterKey: 'events',
          category: 'Mentorship & Community',
          title: 'Mentorship with Careerpreneur for IA ITB',
          organizer: 'Careerpreneur108 × IA ITB',
          locationDate: 'Online Session · June 2021',
          summary:
            'Career mentoring and knowledge-sharing session with Careerpreneur108 for IA ITB alumni covering water treatment technology, project management, and sales & business development across ASEAN.',
          imageUrl: '/assets/aistudio/Mentorship_with_Careerpreneur_for_IA_ITB_05e2003e.jfif',
          imageAlt: 'Mentorship with Careerpreneur for IA ITB — Fatrian Rusydy (TK 04)',
          caption: 'mentorship with careerpreneur for IA ITB',
        },
        {
          id: 'asosiasi-chief-engineer',
          filterKey: 'events',
          category: 'Speaker & Industry Forum',
          title: 'Speaker on Association of Chief Engineer (ACE), Jakarta, 2024',
          organizer: 'Association of Chief Engineer (ACE)',
          locationDate: 'Jakarta · 2024',
          summary:
            'Sharing practical insights and industry experience as a guest speaker at the Association of Chief Engineer (ACE) event in Jakarta, 2024.',
          imageUrl:
            '/assets/aistudio/Speaker_on_Association_of_Chief_Engineer__ACE___Jakarta__2024_d40382ab.jfif',
          imageAlt:
            'Fatrian Rusydy speaking at the Association of Chief Engineer (ACE), Jakarta, 2024',
          imagePositionClass: 'object-[50%_15%]',
          caption: 'Speaker on Association of Chief Engineer (ACE), Jakarta, 2024',
        },
        {
          id: 'ipa-pdam-bekasi',
          filterKey: 'industrial',
          category: 'Field Visit & Water Infrastructure',
          title: 'Fasilitas IPA - PDAM di Kab Bekasi',
          organizer: 'PDAM Kabupaten Bekasi',
          locationDate: 'Bekasi Regency · Water Treatment Plant',
          summary:
            'On-site field documentation at the PDAM water treatment plant (IPA) facility in Bekasi Regency.',
          imageUrl: '/assets/aistudio/Fasilitas_IPA_-_PDAM_di_Kab_Bekasi_93fe627d.jfif',
          imageAlt: 'Fatrian Rusydy with colleagues at the PDAM IPA facility in Bekasi Regency',
          imagePositionClass: 'object-[50%_38%]',
          caption: 'Fasilitas IPA - PDAM di Kab Bekasi',
        },
        {
          id: 'pak-slamet-nalco',
          filterKey: 'industrial',
          category: 'Field Collaboration',
          title: 'with Pak Slamet, Project Supervisor at NALCO',
          organizer: 'NALCO',
          locationDate: 'Field Documentation',
          summary:
            'Field documentation alongside Pak Slamet, Project Supervisor at NALCO.',
          imageUrl:
            '/assets/aistudio/with_Pak_Slamet__Project_Supervisor_at_NALCO_b53908ef.jfif',
          imageAlt: 'Fatrian Rusydy with Pak Slamet, Project Supervisor at NALCO',
          imagePositionClass: 'object-[50%_46%]',
          caption: 'with Pak Slamet, Project Supervisor at NALCO',
        },
        {
          id: 'suez-gotesco-training',
          filterKey: 'events',
          category: 'Technical Training & Enablement',
          title: 'Trainer for SUEZ Water Technologies & Solutions — GOTESCO Philippines',
          organizer: 'SUEZ Water Technologies & Solutions · GOTESCO',
          locationDate: 'Regional Training Session',
          summary:
            'Delivering industrial water treatment technical training as a trainer for SUEZ Water Technologies and Solutions for GOTESCO Philippines.',
          imageUrl:
            '/assets/aistudio/As_a_trainer_for_Suez_Water_Technologies_and_Solutions_for_GOTESCO_Phillippines_4be3648f.jfif',
          imageAlt:
            'Fatrian Rusydy training GOTESCO Philippines for SUEZ Water Technologies and Solutions',
          imagePositionClass: 'object-[50%_20%]',
          caption:
            'As a trainer for Suez Water Technologies and Solutions for GOTESCO Philippines',
        },
        {
          id: 'post-mining-kaltim',
          filterKey: 'industrial',
          category: 'Industrial & Mining Water Systems',
          title:
            'Containerized Water System — Post-Mining Activity, Kalimantan Timur',
          organizer: 'East Kalimantan Mining Site',
          locationDate: 'Kalimantan Timur · Post-Mining',
          summary:
            'Site visit and field documentation for a containerized water system supporting post-mining activities at a mining site in East Kalimantan.',
          imageUrl:
            '/assets/aistudio/Containerized_Water_System_as_part_of_Post-Mining_Activity_at_Mining_Site_at_Kalimantan_Timur_a11fd379.jfif',
          imageAlt:
            'Containerized Water System as part of Post-Mining Activity at Mining Site at Kalimantan Timur',
          imagePositionClass: 'object-[50%_40%]',
          caption:
            'Containerized Water System as part of Post-Mining Activity at Mining Site at Kalimantan Timur',
        },
        {
          id: 'suez-apac-presenter',
          filterKey: 'events',
          category: 'Regional Speaker & Technical Presentation',
          title: 'Presenter for SUEZ APAC Region',
          organizer: 'SUEZ · APAC Region',
          locationDate: 'Regional Technical Presentation',
          summary:
            'Presenting water contaminants and treatment plant unit processes (ion exchange, reverse osmosis, activated carbon, evaporation, and deaeration) for the SUEZ APAC Region.',
          imageUrl: '/assets/aistudio/Presenter_for_SUEZ_APAC_Region_29a695c3.jpg',
          imageAlt: 'Fatrian Rusydy — Presenter for SUEZ APAC Region',
          imagePositionClass: 'object-[50%_20%]',
          caption: 'Presenter for SUEZ APAC Region',
        },
        {
          id: 'usahid-green-tech',
          filterKey: 'events',
          category: 'Speaker & University Talk Show',
          title:
            'Speaker on Green Tech Revolution Innovating for a Sustainable Future at Usahid',
          organizer: 'Engineering Fair · Universitas Sahid',
          locationDate: 'Universitas Sahid · 2025',
          summary:
            'Guest speaker at the Engineering Fair talk show during Universitas Sahid’s 37th anniversary, themed Green Tech Revolution: Innovating for a Sustainable Future.',
          imageUrl:
            '/assets/aistudio/Speaker_on_Green_Tech_Revolution_Innovating_for_a_Sustainable_Future_at_Usahid_60210eff.jfif',
          imageAlt:
            'Fatrian Rusydy — Speaker on Green Tech Revolution Innovating for a Sustainable Future at Usahid',
          imagePositionClass: 'object-[50%_25%]',
          caption:
            'Speaker on Green Tech Revolution Innovating for a Sustainable Future at Usahid',
        },
        {
          id: 'halal-bihalal-ia-itb',
          filterKey: 'events',
          category: 'Community & Alumni Network',
          title: 'Halal bihalal IA ITB',
          organizer: 'Ikatan Alumni ITB (IA ITB)',
          locationDate: 'Jakarta · 2022',
          summary:
            'Networking and gathering with fellow alumni at the Halal bihalal Ikatan Alumni ITB (IA ITB) event in SMESCO, Jakarta.',
          imageUrl: '/assets/aistudio/Halal_bihalal_IA_ITB_9570a9e1.jfif',
          imageAlt: 'Fatrian Rusydy with colleagues at Halal bihalal IA ITB',
          imagePositionClass: 'object-[50%_30%]',
          caption: 'Halal bihalal IA ITB',
        },
      ],
      lightboxClose: 'Close preview',
      lightboxPrev: 'Previous item',
      lightboxNext: 'Next item',
    },
    insights: {
      kicker: 'Featured Insights',
      heading: 'Insights on Water, Business & Careers',
      intro:
        'Field notes, commercial perspectives, and water career guidance published regularly on LinkedIn.',
      campaignTitle: '#100HariNulis Writing Campaign',
      campaignDescription:
        'A dedicated LinkedIn writing series exploring industrial water treatment realities, Indonesia’s water security, utility governance, and career leadership for engineers.',
      campaignCta: 'Read Articles on LinkedIn',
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
          focusTopics: ['Water Security Indonesia', 'Water Governance', 'Sustainability'],
          ctaLabel: 'Read on LinkedIn',
        },
        {
          id: 'strategy-career',
          tag: 'Careers & Leadership',
          title: 'Business Strategy & Water Career Leadership',
          summary:
            'Translating engineering capabilities into boardroom value, industrial commercial strategy, and mentoring the next generation of water talent.',
          focusTopics: ['Water Career', 'Commercial Strategy', 'Leadership'],
          ctaLabel: 'Read on LinkedIn',
        },
      ],
    },
    testimonials: {
      kicker: 'Testimonials',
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
            'Beyond his technical expertise, Fatrian is a natural mentor. In his session on Becoming a Magnetic Talent, he didn’t just talk about career growth; he made it practical, relatable, and actionable. Working with him on this project, I saw firsthand how committed he is to helping others grow, not just in their careers but also in their confidence and mindset.',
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
            "If you're seeking a speaker on leadership, change management, or someone deeply rooted in the water industry, I couldn’t recommend Pak Fatrian more.",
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
    contact: {
      kicker: 'Contact & Collaboration',
      heading: 'Let’s Build Careers and Businesses in Water Together',
      subheading:
        'Whether you are looking for career mentoring, team training, speaking engagements, or strategic partnerships—select a topic to start the conversation.',
      topicsLabel: 'Select an inquiry topic:',
      topics: [
        {
          id: 'career-program',
          label: 'Masterclass / Accelerator',
          message:
            'Hello Fatrian, I am interested in your water career programs (Masterclass / Toolkit / Accelerator). Please share more details.',
        },
        {
          id: 'mentoring',
          label: 'Mentoring / Interview Prep',
          message:
            'Hello Fatrian, I would like to book a 1-on-1 Career Mentoring or Interview Preparation session.',
        },
        {
          id: 'speaking',
          label: 'Speaking Engagement',
          message:
            'Hello Fatrian, I would like to discuss inviting you as a Speaker/Moderator for our upcoming event.',
        },
        {
          id: 'training',
          label: 'Corporate Training',
          message:
            'Hello Fatrian, I would like to discuss a Technical and Commercial Training program for our company team.',
        },
        {
          id: 'partnership',
          label: 'Strategic Partnership',
          message:
            'Hello Fatrian, I would like to explore Strategic Partnership opportunities in the industrial water sector.',
        },
      ],
      whatsappButtonLabel: 'Message via WhatsApp',
      directChannelsLabel: 'Official Channels',
      whatsappTitle: 'WhatsApp Direct',
      socialLabel: 'Professional Networks',
      availabilityNote:
        'No lengthy forms required. Select a topic above to open a tailored WhatsApp message immediately.',
    },
    aboutPage: {
      backLabel: 'Back to Home',
      kicker: 'About · Industrial Water Business Leader',
      heading: 'Fatrian Rusydy — The Water Career Guy',
      lead: 'Bridging water technology engineering, commercial business leadership, and talent development for the future of water.',
      paragraphs: [
        'Fatrian Rusydy is an ITB-trained Chemical Engineer, MBA graduate (University of the People), and PMP-certified water leader with 17+ years of experience in industrial water treatment.',
        'Throughout his career, he has contributed to 10 organizations—including BASF / Cognis, Nalco Indonesia, Tetra Pak, GE Water, SUEZ, Gradiant, and currently leading NIRA (PT Energi Jaya Inovasi) as CEO.',
        'Beyond corporate leadership, he actively strengthens Indonesia’s water ecosystem as Strategic Communication & Digital at the Indonesian Water Association (IdWA, 2025–2029) and as the Founder of Nusawater.',
      ],
      profileCardTitle: 'Leadership Snapshot',
      profileDetails: [
        {
          label: 'Public Persona',
          value: 'The Water Career Guy',
        },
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
        {
          label: 'Community Platform',
          value: 'Founder, Nusawater',
        },
        {
          label: 'Academic & Credential',
          value: 'B.Eng. Chemical Engineering (ITB) · MBA · PMP',
        },
        {
          label: 'Location',
          value: 'Jakarta, Indonesia',
        },
      ],
      visionLabel: 'Vision',
      visionStatement: '"Making Indonesia a global leader in water security."',
      missionLabel: 'Long-Term Mission',
      longTermMission:
        'Developing the people and businesses that will shape the future of water.',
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
      ctaHeading: 'Ready to Learn or Collaborate?',
      ctaDescription:
        'Head back to the homepage to grab the Free Water Career Roadmap, explore mentoring & the Accelerator, or reach out for speaking and corporate training.',
      ctaPrimary: 'Explore Programs on Home',
      ctaSecondary: 'Message via WhatsApp',
    },
    expertise: {
      kicker: 'Technical & Business Competencies',
      heading: 'Areas of Expertise',
      intro:
        'Combining process engineering depth across water and wastewater treatment with commercial leadership, project delivery, and ecosystem building.',
      technical: {
        title: 'Technical Competencies',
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
    experience: {
      kicker: 'Career Track Record',
      heading: 'Detailed Career Timeline & Credentials',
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
          logoKey: 'pmi',
          category: 'Professional Credential',
          institution: 'Project Management',
          title: 'Project Management Professional (PMP)',
        },
      ],
    },
    footer: {
      tagline: 'The Water Career Guy · Industrial Water Business Leader · Building Careers and Businesses in Water.',
      mission: 'Developing the people and businesses that will shape the future of water.',
      copyright: '© 2026 Fatrian Rusydy. All rights reserved.',
      navigationTitle: 'Navigation',
      connectTitle: 'Connect',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      defaultMessage:
        'Hello Fatrian, I would like to discuss water career programs, speaking, corporate training, or collaboration.',
    },
  },
};
