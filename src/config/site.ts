export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export type BentoTabKey = 'Implants & RCT' | 'Cosmetic & Veneers' | 'Aligners & Kids';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface BentoMatrixTabContent {
  tab: BentoTabKey;
  flagship: {
    badge: string;
    title: string;
    outcomes: string[];
    price: string;
    slug: string;
    image: string;
  };
  highlight: {
    badge: string;
    title: string;
    summary: string;
    price: string;
    slug: string;
  };
}

export interface SpaceGalleryTab {
  id: string;
  label: string;
  caption: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  treatment: string;
  highlight: string;
  rating: number;
  date: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  hero: {
    livePill: string;
    headline: string;
    subtext: string;
    image: string;
    imageCaption: string;
    openStatus: string;
    openHoursShort: string;
  };
  bentoMatrixTabs: BentoMatrixTabContent[];
  bentoBottomTiles: {
    title: string;
    benefit: string;
    slug: string;
    icon: 'ShieldCheck' | 'Sparkles' | 'Smile';
  }[];
  bentoMetrics: {
    value: string;
    label: string;
    sublabel: string;
    kind: 'progress' | 'clock' | 'trend' | 'shield';
  }[];
  spaceTabs: SpaceGalleryTab[];
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane',
  subtitle: 'MODERN DENTAL STUDIO',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Dental Clinic',
  tagline: 'Smarter, zero-wait dental care built for your schedule in Jaipur.',
  description:
    'Digital-first dental studio in Raja Park, Jaipur led by Dr. Aian Khan. 3D intraoral scanning, painless root canals, clear aligners, and zirconia implants.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (By Appointment)',
    },
  ],
  hero: {
    livePill: 'Slots Open • Same-Day Visits',
    headline: 'Smarter, zero-wait dental care built for your schedule.',
    subtext:
      '3D digital scanning, painless single-sitting RCT, and clear aligners in Raja Park. Zero waiting room clutter.',
    image: '/images/hero-studio.jpg',
    imageCaption: 'Raja Park Studio • 3Shape 3D Digital Lab',
    openStatus: 'Open Today',
    openHoursShort: 'Till 8:00 PM',
  },
  bentoMatrixTabs: [
    {
      tab: 'Implants & RCT',
      flagship: {
        badge: 'FLAGSHIP PROTOCOL',
        title: 'Keyhole Zirconia Dental Implants',
        outcomes: [
          '3D CBCT digital jaw scan with zero guesswork',
          'Keyhole placement in under 45 minutes',
          'US-FDA approved Swiss & Nobel implants',
        ],
        price: '₹22,000 – ₹45,000',
        slug: 'dental-implants-jaipur',
        image: '/images/after-implant.jpg',
      },
      highlight: {
        badge: 'MOST REQUESTED',
        title: 'Single-Sitting Painless RCT',
        summary: 'Save infected teeth in 45 minutes using topical numbing gel and rotary endodontics.',
        price: '₹4,500 – ₹7,500',
        slug: 'painless-root-canal-jaipur',
      },
    },
    {
      tab: 'Cosmetic & Veneers',
      flagship: {
        badge: 'DIGITAL SMILE DESIGN',
        title: 'Ultra-Thin E-Max Porcelain Veneers',
        outcomes: [
          'Preview your new smile digitally before prep',
          'Conservative 0.3mm enamel preservation',
          'Custom-shaded natural translucency in 2 visits',
        ],
        price: '₹12,000 – ₹18,000 / tooth',
        slug: 'smile-makeover-veneers-jaipur',
        image: '/images/after-veneers.jpg',
      },
      highlight: {
        badge: '45-MIN BRIGHTENING',
        title: 'Biolase Laser Whitening',
        summary: 'Lift 4–6 shades in one visit with protective mineral desensitising gel.',
        price: '₹7,500 – ₹12,000',
        slug: 'laser-teeth-whitening-jaipur',
      },
    },
    {
      tab: 'Aligners & Kids',
      flagship: {
        badge: 'ZERO METAL WIRES',
        title: '3D-Scanned Clear Aligners',
        outcomes: [
          '60-second 3Shape digital scan, zero messy putty',
          'Invisible removable trays for work & college',
          'Predictable 6–14 month alignment timeline',
        ],
        price: '₹45,000 – ₹1,10,000',
        slug: 'clear-aligners-braces-jaipur',
        image: '/images/after-aligners.jpg',
      },
      highlight: {
        badge: 'FEAR-FREE VISITS',
        title: 'Kids & Preventive Care',
        summary: 'Gentle fluoride varnish, painless sealants, and calm 30-minute checkups.',
        price: '₹800 – ₹2,500',
        slug: 'kids-preventive-dentistry-jaipur',
      },
    },
  ],
  bentoBottomTiles: [
    {
      title: '7-Step Class-B Sterilisation',
      benefit: 'Sealed autoclave pouches opened fresh in front of every patient.',
      slug: 'painless-root-canal-jaipur',
      icon: 'ShieldCheck',
    },
    {
      title: '3D Digital Smile Preview',
      benefit: 'See your aligned or veneered smile before treatment begins.',
      slug: 'smile-makeover-veneers-jaipur',
      icon: 'Sparkles',
    },
    {
      title: 'Zero-Putty Intraoral Scan',
      benefit: '3,000 frames/sec digital accuracy in 60 comfortable seconds.',
      slug: 'clear-aligners-braces-jaipur',
      icon: 'Smile',
    },
  ],
  bentoMetrics: [
    {
      value: '98%',
      label: 'On-Time Appointments',
      sublabel: 'Dedicated slot scheduling',
      kind: 'progress',
    },
    {
      value: '< 10 Min',
      label: 'Average Wait Time',
      sublabel: 'No crowded waiting room',
      kind: 'clock',
    },
    {
      value: '10,000+',
      label: 'Jaipur Patients Treated',
      sublabel: 'Across 10+ clinical years',
      kind: 'trend',
    },
    {
      value: '100%',
      label: 'Written Upfront Pricing',
      sublabel: 'Zero surprise bills',
      kind: 'shield',
    },
  ],
  spaceTabs: [
    {
      id: 'studio',
      label: 'Main Studio',
      caption: 'Calm, daylight-lit treatment suite in Raja Park, Jaipur',
      image: '/images/hero-studio.jpg',
    },
    {
      id: 'implants',
      label: 'Implant Suite',
      caption: '3D CBCT-guided zirconia & titanium implant restorations',
      image: '/images/after-implant.jpg',
    },
    {
      id: 'veneers',
      label: 'Smile Lab',
      caption: 'Hand-layered E-Max porcelain veneers & laser whitening',
      image: '/images/after-veneers.jpg',
    },
    {
      id: 'aligners',
      label: 'Aligner Tech',
      caption: '3Shape digital intraoral scanning & clear aligner care',
      image: '/images/after-aligners.jpg',
    },
  ],
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Chief Implantologist & Cosmetic Dentist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years',
    locationBadge: 'Raja Park, Jaipur',
    quote:
      'Clear diagnostics, zero waiting room friction, and written treatment pricing before we start.',
    bio: 'Dr. Aian Khan leads Arvane Dental Clinic with a digital-first workflow—combining 3D scanning, painless anaesthesia, and minimally invasive care.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      '10+ years & 2,400+ documented implant and smile cases',
      'Class-B vacuum autoclave sterilisation for every visit',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Raghavendra Singh',
      initials: 'RS',
      treatment: 'Root Canal & Crown',
      highlight: 'Zero waiting time and single-sitting painless RCT.',
      rating: 5,
      date: '2 weeks ago',
      text: 'Bahut dar lagta tha dentist se, par Arvane Dental Clinic me single sitting me bilkul painless root canal hua.',
    },
    {
      id: 'rev-2',
      name: 'Meera Khandelwal',
      initials: 'MK',
      treatment: 'Clear Aligners',
      highlight: '3D scan made clear aligners effortless.',
      rating: 5,
      date: '1 month ago',
      text: 'Dr. Aian Khan ne clear aligners ke saath mera smile alignment kiya. Results bilkul natural hain.',
    },
    {
      id: 'rev-3',
      name: 'Ankur Agarwal',
      initials: 'AA',
      treatment: 'Dental Implant',
      highlight: 'Upfront written pricing and smooth recovery.',
      rating: 5,
      date: '3 weeks ago',
      text: 'Mere father ka dental implant bohot smoothly aur bina pain ke hua. Pehle hi din clear cost bata di gayi thi.',
    },
  ],
  services: [
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Dental Implants',
      category: 'Implants',
      shortDescription:
        'Missing teeth ko permanent, natural-feeling titanium & zirconia implants se replace karein.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning for rapid healing and lifelike strength at Arvane Dental Clinic.',
      priceRange: '₹22,000 – ₹45,000',
      duration: 'From 1-Day Loading',
      badge: 'From 1-Day Loading',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan & bone density assessment',
        'Painless keyhole placement under local anaesthesia',
        'Custom shade-matched zirconia crown fixation',
      ],
      faqs: [
        {
          question: 'Kya Dental Implant lagwane me dard hota hai?',
          answer:
            'Bilkul nahi. Hum digital keyhole technique aur effective local anaesthesia use karte hain.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Smile Makeover & Veneers',
      category: 'Cosmetic',
      shortDescription:
        'Ultra-thin porcelain veneers se gaps, stains aur chipped teeth ko natural symmetry dein.',
      fullDescription:
        'Preview your new smile digitally before we touch a single tooth. Minimally invasive E-max porcelain crafted for natural facial harmony.',
      priceRange: '₹12,000 – ₹18,000 / tooth',
      duration: '2–3 Visits',
      badge: 'Most Requested',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        '3D Digital Smile Design & trial smile preview',
        'Minimal enamel preparation & digital intraoral scan',
        'Precision bonding of handcrafted E-max porcelain veneers',
      ],
      faqs: [
        {
          question: 'Kya veneers natural lagte hain?',
          answer:
            'Hum natural enamel translucency aur aapke skin tone ke hisaab se custom shade match karte hain.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligners & Braces',
      category: 'Cosmetic',
      shortDescription:
        'Invisible, removable trays se bina metal wires ke teeth align karein.',
      fullDescription:
        'Custom 3D-printed clear aligners designed for working professionals and teens who want discreet orthodontic care.',
      priceRange: '₹45,000 – ₹1,10,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        'Zero-mess 3D intraoral scan & alignment simulation',
        'Custom sequential aligner trays delivered',
        'Bi-monthly progress checks & retainers',
      ],
      faqs: [
        {
          question: 'Kya aligners pehen kar baat karne me dikkat hoti hai?',
          answer:
            'Pehle 2–3 din halka feel hota hai, uske baad bilkul normal speech rehti hai.',
        },
      ],
    },
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Painless Root Canal',
      category: 'General',
      shortDescription:
        'Save your natural tooth in a single, pain-free visit with rotary endodontics.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with painless numbing gel and biocompatible sealing.',
      priceRange: '₹4,500 – ₹7,500',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & topical numbing gel before anaesthesia',
        'Rotary automated cleaning in a single 45-minute sitting',
        'Protective ceramic/zirconia crown placement',
      ],
      faqs: [
        {
          question: 'Kya Root Canal ek hi sitting me ho jata hai?',
          answer:
            'Haan, 90% cases me single sitting (45 mins) me complete ho jata hai.',
        },
      ],
    },
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Laser Teeth Whitening',
      category: 'Cosmetic',
      shortDescription:
        '45 minutes me 4–6 shades brighter smile, zero enamel sensitivity ke saath.',
      fullDescription:
        'Desensitising-infused Diode laser whitening ideal before weddings, shoots, or special occasions.',
      priceRange: '₹7,500 – ₹12,000',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'Sun',
      procedureSteps: [
        'Shade assessment & gentle ultrasonic scaling/polishing',
        'Gum barrier protection & desensitising gel',
        '3 cycles of cold-light laser activation',
      ],
      faqs: [
        {
          question: 'Whitening ke baad thanda-garam lagta hai kya?',
          answer:
            'Hum desensitising mineral paste apply karte hain jisse sensitivity minimal ya zero rehti hai.',
        },
      ],
    },
    {
      id: 'kids-preventive',
      slug: 'kids-preventive-dentistry-jaipur',
      title: 'Kids & Preventive Care',
      category: 'General',
      shortDescription:
        'Gentle fluoride protection, painless fillings & cavity-free habits for children.',
      fullDescription:
        'Calm, fear-free paediatric dental visits designed so kids actually enjoy their checkups.',
      priceRange: '₹800 – ₹2,500',
      duration: '30 Mins',
      featuredTier: 'standard',
      iconName: 'Baby',
      procedureSteps: [
        'Tell-Show-Do gentle introduction for the child',
        'Painless checkup, fluoride varnish or pit-and-fissure sealants',
        'Fun brushing & nutrition guidance for parents',
      ],
      faqs: [
        {
          question: 'Bachche ka pehla dental checkup kab karwana chahiye?',
          answer: 'Har 6 mahine me preventive checkup best rehta hai.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: [
        'Behind Ramada Hotel, Lane No. 1',
        '2 mins from Bees Dukaan',
        'Easy access from M.D. Road & JLN Marg',
      ],
      description:
        'Located at 362/1, Lane No. 1 behind Ramada Hotel in Raja Park, Arvane Dental Clinic brings modern implantology, clear aligners, and painless dental care by Dr. Aian Khan.',
      highlights: [
        'Led by Dr. Aian Khan (BDS, MDS)',
        'Clear Aligners, Veneers & Zirconia Dental Implants',
        'Morning & Evening slots + Sunday mornings',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Clinic located in Raja Park?',
          answer:
            'We are located at 362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Patients from Adarsh Nagar and Jawahar Nagar trust Arvane Dental Clinic for clear aligners, painless root canals, and permanent dental implants.',
      highlights: [
        'MDS Specialist Care by Dr. Aian Khan',
        'Class-B autoclave sterilisation',
        'Zero-wait dedicated slots',
      ],
      faqs: [
        {
          question: 'Do you offer Clear Aligners near Adarsh Nagar?',
          answer:
            'Yes, just 2 minutes from Bees Dukaan, Adarsh Nagar.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'Malviya Nagar Corridor'],
      description:
        'Same-day emergency dental care and single-sitting painless RCT for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        'Single-sitting painless root canal',
        'Direct WhatsApp coordination at 63772732XX',
        'Easy parking outside our Raja Park studio',
      ],
      faqs: [
        {
          question: 'Can I get a same-day appointment from Tilak Nagar?',
          answer: 'Yes. Call or WhatsApp 63772732XX for priority same-day care.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kya consultation se pehle total cost bata di jati hai?',
      answer:
        'Haan, 3D scan aur checkup ke baad aapko written session count aur exact total cost mil jati hai—koi hidden charge nahi.',
    },
    {
      question: 'Average waiting time kitna hota hai?',
      answer:
        'Hum dedicated slot system follow karte hain jisse average wait time 10 minutes se kam rehta hai.',
    },
    {
      question: 'Kya Root Canal ek hi sitting me ho jata hai?',
      answer:
        '90% cases me topical numbing gel aur rotary endodontics ke saath single 45-minute sitting me complete ho jata hai.',
    },
    {
      question: 'Clinic timings kya hain aur Sunday ko open hai?',
      answer:
        'Mon–Sat: 9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM. Sunday: 11:00 AM – 1:30 PM (by appointment).',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 620,
  },
};
