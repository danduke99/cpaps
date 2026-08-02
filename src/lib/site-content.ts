import type { Metadata } from 'next'

export const locales = ['en', 'es'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const serviceIds = [
  'bookkeeping',
  'tax-preparation',
  'payroll-support',
  'financial-statements',
  'business-advisory',
  'administrative-services',
] as const

export type ServiceId = (typeof serviceIds)[number]

export type ServiceIcon =
  | 'book-open'
  | 'calculator'
  | 'users'
  | 'file-text'
  | 'briefcase'
  | 'clipboard-list'

export interface Service {
  id: ServiceId
  title: string
  description: string
  icon: ServiceIcon
  features: string[]
}

interface StepItem {
  step: number
  title: string
  description: string
}

interface ValueItem {
  title: string
  description: string
}

interface HeroStep {
  id: string
  title: string
  subtitle: string
  description: string
}

interface TestimonialItem {
  id: number
  name: string
  role: string
  content: string
  rating: number
  isPlaceholder?: boolean
}

interface ThemeLabels {
  toggle: string
  light: string
  dark: string
  system: string
}

interface LanguageSwitcherContent {
  label: string
  locales: Record<Locale, string>
}

interface ContactMethodLabels {
  phone: string
  email: string
  office: string
  hours: string
  phoneDescription: string
  emailDescription: string
  officeDescription: string
  hoursDescription: string
}

interface FormContent {
  title: string
  description: string
  labels: {
    name: string
    email: string
    phone: string
    service: string
    appointmentType: string
    message: string
  }
  placeholders: {
    name: string
    email: string
    phone: string
    message: string
    service: string
  }
  appointmentOptions: {
    office: string
    remote: string
    noPreference: string
  }
  serviceFallback: string
  submit: string
  submitting: string
  reset: string
  successTitle: string
  successMessage: string
  successCta: string
  errorTitle: string
  genericError: string
  rateLimitError: string
  honeypotLabel: string
}

export interface SiteContent {
  locale: Locale
  metadata: {
    siteTitle: string
    siteDescription: string
    keywords: string[]
    homeTitle: string
    homeDescription: string
    aboutTitle: string
    aboutDescription: string
    servicesTitle: string
    servicesDescription: string
    contactTitle: string
    contactDescription: string
  }
  nav: {
    home: string
    about: string
    services: string
    contact: string
    allServices: string
  }
  heroBadge: string
  ctas: {
    primary: string
    secondaryEmail: string
    secondaryWhatsapp: string
    viewAllServices: string
    learnMore: string
    getStarted: string
    adjust: string
  }
  home: {
    founderEyebrow: string
    founderTitle: string
    founderBody: string[]
    stats: Array<{ value: string; label: string }>
  }
  homeHero: {
    eyebrow: string
    title: string
    description: string
  }
  about: {
    heroSubtitle: string
    heroTitle: string
    heroDescription: string
    founderEyebrow: string
    founderBody: string[]
    missionEyebrow: string
    missionTitle: string
    missionDescription: string
    valuesEyebrow: string
    valuesTitle: string
  }
  servicesPage: {
    heroSubtitle: string
    heroTitle: string
    heroDescription: string
    eyebrow: string
    processTitle: string
    processDescription: string
  }
  contactPage: {
    heroSubtitle: string
    heroTitle: string
    heroDescription: string
    eyebrow: string
    title: string
    description: string
    consultationCardTitle: string
    consultationCardDescription: string
    officeAvailability: string
    remoteAvailability: string
    marketCoverage: string
    quickEmail: string
  }
  contactMethods: ContactMethodLabels
  ctaSection: {
    title: string
    description: string
  }
  servicesSection: {
    eyebrow: string
    title: string
    description: string
  }
  testimonialsSection: {
    eyebrow: string
    title: string
    description: string
    placeholderBadge: string
  }
  footer: {
    quickLinks: string
    services: string
    contact: string
    markets: string
    consultations: string
    languages: string
    rights: string
    founder: string
    temporaryNote: string
  }
  brand: {
    founderTitle: string
    experienceLabel: string
    marketLabel: string
    languageLabel: string
    consultationLabel: string
    portraitLabel: string
    temporaryBrandLabel: string
  }
  estimator: {
    title: string
    reset: string
    servicesPrompt: string
    sizePrompt: string
    resultTitle: string
    hoursLabel: string
    frequencyLabel: string
    servicesLabel: string
    note: string
    sizeOptions: Record<'solo' | 'small' | 'medium' | 'large', string>
    scopeLabels: Record<'Light' | 'Standard' | 'Comprehensive', string>
    frequencyLabels: Record<'Monthly' | 'Bi-weekly' | 'Weekly', string>
  }
  theme: ThemeLabels
  languageSwitcher: LanguageSwitcherContent
  form: FormContent
  values: ValueItem[]
  howItWorks: StepItem[]
  services: Service[]
  testimonials: TestimonialItem[]
  heroSteps: HeroStep[]
}

export const businessConfig = {
  shortName: 'Caribbean Premier',
  fullName: 'Caribbean Premier Accounting & Professional Services',
  founder: {
    name: "D'Arcy Duffis Duke",
    title: 'Accountant & Founder',
    experienceYears: 7,
    portraitSrc: '/placeholder-user.jpg',
  },
  market: 'Sint Maarten',
  supportedMarkets: ['Sint Maarten'],
  languages: ['English', 'Spanish'],
  consultations: ['In-office', 'Remote'],
  description:
    'Professional accounting support for individuals and businesses that need clarity, structure, and confidence.',
  contact: {
    email: 'info@carib-premier.com',
    phone: '',
    officeAddress: '',
    whatsapp: '',
    officeHours: '',
  },
  social: {
    linkedin: '',
    facebook: '',
  },
  assets: {
    heroBackground: '/images/hero-bg.jpg',
    founderPortrait: '/placeholder-user.jpg',
  },
} as const

const localizedContent: Record<Locale, Omit<SiteContent, 'locale'>> = {
  en: {
    metadata: {
      siteTitle: 'Caribbean Premier | Accounting & Professional Services',
      siteDescription:
        'Accounting support for individuals and businesses in Sint Maarten, with consultations available in office or remotely.',
      keywords: [
        'Sint Maarten accountant',
        'bookkeeping Sint Maarten',
        'tax support Sint Maarten',
        'Caribbean accounting services',
        'professional services',
      ],
      homeTitle: 'Book a Consultation',
      homeDescription:
        'Caribbean Premier helps individuals and businesses in Sint Maarten stay organized, compliant, and confident.',
      aboutTitle: 'About Caribbean Premier',
      aboutDescription:
        "Learn more about D'Arcy Duffis Duke and the client-first approach behind Caribbean Premier.",
      servicesTitle: 'Services',
      servicesDescription:
        'Explore accounting and professional support for individuals and businesses in Sint Maarten.',
      contactTitle: 'Book a Consultation',
      contactDescription:
        'Reach Caribbean Premier by email or request a consultation through the contact form.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
      allServices: 'All Services',
    },
    heroBadge: 'Accounting support in Sint Maarten',
    ctas: {
      primary: 'Book a Consultation',
      secondaryEmail: 'Email Us',
      secondaryWhatsapp: 'WhatsApp Us',
      viewAllServices: 'View All Services',
      learnMore: 'Learn More',
      getStarted: 'Book a Consultation',
      adjust: 'Adjust',
    },
    home: {
      founderEyebrow: 'Meet the Founder',
      founderTitle: 'Practical accounting support with a personal approach',
      founderBody: [
        "Caribbean Premier was built to support individuals and businesses in Sint Maarten with thoughtful, dependable accounting service.",
        "D'Arcy works with clients in office or remotely, helping them stay organized, prepared, and confident without overpromising or overcomplicating the process.",
      ],
      stats: [
        { value: '7', label: 'Years of experience' },
        { value: 'EN / ES', label: 'English and Spanish support' },
        { value: 'SXM', label: 'Focused on Sint Maarten' },
        { value: 'Office / Remote', label: 'Consultations available' },
      ],
    },
    homeHero: {
      eyebrow: 'Accounting support in Sint Maarten',
      title: 'Financial clarity for your next move.',
      description:
        'Practical accounting support for individuals and businesses, in office or remotely.',
    },
    about: {
      heroSubtitle: 'About',
      heroTitle: 'A clear, approachable accounting partner',
      heroDescription:
        'Caribbean Premier brings a professional, calm, and client-focused approach to accounting support in Sint Maarten.',
      founderEyebrow: 'Founder',
      founderBody: [
        "D'Arcy Duffis Duke founded Caribbean Premier to make accounting support feel more accessible, more organized, and more useful for real day-to-day decisions.",
        'The firm is designed for individuals and businesses who want thoughtful guidance, practical communication, and a consultation process that respects their time.',
      ],
      missionEyebrow: 'Mission',
      missionTitle: 'Bring structure and confidence to every client conversation',
      missionDescription:
        'The goal is simple: provide reliable accounting and professional support that helps clients make informed decisions, stay prepared, and move forward with clarity.',
      valuesEyebrow: 'Values',
      valuesTitle: 'How Caribbean Premier works',
    },
    servicesPage: {
      heroSubtitle: 'Services',
      heroTitle: 'Support designed around real client needs',
      heroDescription:
        'Services are structured for individuals and businesses in Sint Maarten and can be adapted for in-office or remote consultations.',
      eyebrow: 'Process',
      processTitle: 'What to expect',
      processDescription:
        'A consultation starts with understanding your needs and recommending the right level of support.',
    },
    contactPage: {
      heroSubtitle: 'Contact',
      heroTitle: 'Book a consultation',
      heroDescription:
        'Tell us what you need and whether you prefer an in-office or remote appointment.',
      eyebrow: 'Reach Out',
      title: "We're here to help",
      description:
        'Use the form to request a consultation, ask a question, or outline the support you need. Email is ready now, and final phone and office details can be added before launch.',
      consultationCardTitle: 'Consultation options',
      consultationCardDescription:
        'Appointments can be arranged in office or remotely depending on your needs.',
      officeAvailability: 'In-office consultations available',
      remoteAvailability: 'Remote consultations available',
      marketCoverage: 'Serving Sint Maarten clients at launch',
      quickEmail: 'Prefer email? Reach us directly.',
    },
    contactMethods: {
      phone: 'Phone',
      email: 'Email',
      office: 'Office',
      hours: 'Hours',
      phoneDescription: 'Launch phone number to be added',
      emailDescription: 'Send us a message anytime',
      officeDescription: 'Final office address to be added',
      hoursDescription: 'Consultations by appointment',
    },
    ctaSection: {
      title: 'Ready to talk through your needs?',
      description:
        'Book a consultation to discuss your situation, your priorities, and the support that makes sense for you.',
    },
    servicesSection: {
      eyebrow: 'What We Do',
      title: 'Professional support for everyday accounting needs',
      description:
        'A polished starting service list is in place and remains easy to refine as launch details are finalized.',
    },
    testimonialsSection: {
      eyebrow: 'Client Experience',
      title: 'This section is ready for final testimonials',
      description:
        'We have kept the testimonial layout in place while avoiding invented client claims before launch.',
      placeholderBadge: 'Replace before publishing',
    },
    footer: {
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      markets: 'Launch Market',
      consultations: 'Consultations',
      languages: 'Languages',
      rights: 'All rights reserved.',
      founder: 'Founded by',
      temporaryNote: 'Temporary launch placeholders remain for phone, address, testimonials, and social links.',
    },
    brand: {
      founderTitle: 'Accountant & Founder',
      experienceLabel: 'Years of experience',
      marketLabel: 'Launch market',
      languageLabel: 'Languages',
      consultationLabel: 'Consultations',
      portraitLabel: 'Founder portrait placeholder',
      temporaryBrandLabel: 'Temporary brand mark',
    },
    estimator: {
      title: 'Consultation Helper',
      reset: 'Reset',
      servicesPrompt: 'Select the support you may need:',
      sizePrompt: 'Select the client profile that fits best:',
      resultTitle: 'Suggested consultation scope',
      hoursLabel: 'Estimated monthly effort',
      frequencyLabel: 'Suggested cadence',
      servicesLabel: 'Selected services',
      note: 'This is a planning aid only. Final scope is confirmed during consultation.',
      sizeOptions: {
        solo: 'Individual / Solo',
        small: 'Small Business (1-10)',
        medium: 'Growing Business (11-50)',
        large: 'Larger Operation (50+)',
      },
      scopeLabels: {
        Light: 'Light',
        Standard: 'Standard',
        Comprehensive: 'Comprehensive',
      },
      frequencyLabels: {
        Monthly: 'Monthly',
        'Bi-weekly': 'Bi-weekly',
        Weekly: 'Weekly',
      },
    },
    theme: {
      toggle: 'Toggle theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    languageSwitcher: {
      label: 'Language',
      locales: {
        en: 'English',
        es: 'Español',
      },
    },
    form: {
      title: 'Request a consultation',
      description:
        'Share a little context so we can follow up appropriately.',
      labels: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        service: 'Service needed',
        appointmentType: 'Appointment preference',
        message: 'Message',
      },
      placeholders: {
        name: 'Your full name',
        email: 'you@example.com',
        phone: 'Phone number to be added if you prefer a call',
        message: 'Tell us about your needs, timeline, or questions.',
        service: 'Select a service',
      },
      appointmentOptions: {
        office: 'In-office',
        remote: 'Remote',
        noPreference: 'No preference',
      },
      serviceFallback: 'Other / Not sure yet',
      submit: 'Book a Consultation',
      submitting: 'Sending request...',
      reset: 'Send another request',
      successTitle: 'Consultation request sent',
      successMessage:
        "Thanks for reaching out. We'll review your message and follow up soon.",
      successCta: 'Send Another Request',
      errorTitle: 'Please review the form',
      genericError: 'Something went wrong. Please try again in a moment.',
      rateLimitError: 'Too many submissions in a short time. Please wait a few minutes and try again.',
      honeypotLabel: 'Leave this field empty',
    },
    values: [
      {
        title: 'Clear Communication',
        description:
          'Straightforward explanations and practical next steps, without making the process feel overwhelming.',
      },
      {
        title: 'Dependable Support',
        description:
          'A calm, professional standard of service for individuals and businesses who need steady follow-through.',
      },
      {
        title: 'Bilingual Access',
        description:
          'Support in English and Spanish to help clients communicate comfortably and clearly.',
      },
      {
        title: 'Thoughtful Process',
        description:
          'Consultations are built around understanding your situation before recommending the right support.',
      },
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Initial contact',
        description:
          'Share your needs, business context, or questions through the consultation form.',
      },
      {
        step: 2,
        title: 'Consultation planning',
        description:
          'We review the request and confirm whether an in-office or remote meeting fits best.',
      },
      {
        step: 3,
        title: 'Recommended support',
        description:
          'You receive a clear direction on the services that match your current needs.',
      },
      {
        step: 4,
        title: 'Ongoing follow-through',
        description:
          'If it is a fit, support continues with a steady, organized working relationship.',
      },
    ],
    services: [
      {
        id: 'bookkeeping',
        title: 'Bookkeeping',
        description:
          'Organized recordkeeping support to help clients stay current and prepared.',
        icon: 'book-open',
        features: [
          'Transaction organization',
          'Monthly reconciliations',
          'Record maintenance',
          'Workflow-ready documentation',
        ],
      },
      {
        id: 'tax-preparation',
        title: 'Tax Preparation Support',
        description:
          'Preparation support for filings and documentation without promoting a separate online tax product.',
        icon: 'calculator',
        features: [
          'Personal tax support',
          'Business tax preparation support',
          'Documentation review',
          'Preparation guidance',
        ],
      },
      {
        id: 'payroll-support',
        title: 'Payroll Support',
        description:
          'Payroll coordination support to help teams stay organized and on schedule.',
        icon: 'users',
        features: [
          'Payroll processing support',
          'Payment scheduling',
          'Payroll record organization',
          'Reporting support',
        ],
      },
      {
        id: 'financial-statements',
        title: 'Financial Statements',
        description:
          'Clear reporting to help clients understand where they stand and what needs attention.',
        icon: 'file-text',
        features: [
          'Income statements',
          'Balance sheets',
          'Cash flow visibility',
          'Decision-ready summaries',
        ],
      },
      {
        id: 'business-advisory',
        title: 'Business Advisory',
        description:
          'Practical financial guidance for business owners who want a clearer planning conversation.',
        icon: 'briefcase',
        features: [
          'Business planning support',
          'Financial organization strategy',
          'Operational discussion',
          'Growth-minded guidance',
        ],
      },
      {
        id: 'administrative-services',
        title: 'Administrative Services',
        description:
          'Administrative support that keeps key documents and follow-up processes in better order.',
        icon: 'clipboard-list',
        features: [
          'Document organization',
          'Process support',
          'Administrative coordination',
          'Information readiness',
        ],
      },
    ],
    testimonials: [
      {
        id: 1,
        name: 'Client testimonial placeholder',
        role: 'Replace before publishing',
        content:
          'A real client testimonial can be added here once approved for launch. The structure is intentionally ready without inventing claims or outcomes.',
        rating: 5,
        isPlaceholder: true,
      },
      {
        id: 2,
        name: 'Client testimonial placeholder',
        role: 'Replace before publishing',
        content:
          'This space is reserved for a final approved testimonial that reflects the brand accurately and responsibly.',
        rating: 5,
        isPlaceholder: true,
      },
      {
        id: 3,
        name: 'Client testimonial placeholder',
        role: 'Replace before publishing',
        content:
          'The layout is in place for launch, but the final client voice should be supplied before the site is published.',
        rating: 5,
        isPlaceholder: true,
      },
    ],
    heroSteps: [
      {
        id: 'intro',
        title: 'Caribbean Premier',
        subtitle: 'Accounting & Professional Services',
        description:
          'Accounting support for individuals and businesses in Sint Maarten, with a calm and professional consultation experience.',
      },
      {
        id: 'organization',
        title: 'Stay organized',
        subtitle: 'Support that keeps records, questions, and next steps clear.',
        description:
          'From bookkeeping to general administrative support, the focus is on helping clients move forward with structure.',
      },
      {
        id: 'tax',
        title: 'Plan with confidence',
        subtitle: 'Professional support for preparation, compliance, and reporting.',
        description:
          'Clients can request help for tax preparation support, financial statements, and advisory conversations.',
      },
      {
        id: 'cta',
        title: 'Book a consultation',
        subtitle: 'Meet in office or remotely.',
        description:
          'Use the contact form to request a consultation and share the kind of support you are looking for.',
      },
    ],
  },
  es: {
    metadata: {
      siteTitle: 'Caribbean Premier | Servicios Contables y Profesionales',
      siteDescription:
        'Apoyo contable para personas y empresas en Sint Maarten, con consultas presenciales o remotas.',
      keywords: [
        'contador Sint Maarten',
        'contabilidad Sint Maarten',
        'apoyo tributario Sint Maarten',
        'servicios contables Caribe',
        'servicios profesionales',
      ],
      homeTitle: 'Reserve una consulta',
      homeDescription:
        'Caribbean Premier ayuda a personas y empresas en Sint Maarten a mantenerse organizadas, preparadas y tranquilas.',
      aboutTitle: 'Sobre Caribbean Premier',
      aboutDescription:
        'Conozca a D’Arcy Duffis Duke y el enfoque cercano al cliente de Caribbean Premier.',
      servicesTitle: 'Servicios',
      servicesDescription:
        'Conozca el apoyo contable y profesional disponible para personas y empresas en Sint Maarten.',
      contactTitle: 'Reserve una consulta',
      contactDescription:
        'Comuníquese con Caribbean Premier por correo o solicite una consulta mediante el formulario.',
    },
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      services: 'Servicios',
      contact: 'Contacto',
      allServices: 'Todos los Servicios',
    },
    heroBadge: 'Apoyo contable en Sint Maarten',
    ctas: {
      primary: 'Reserve una Consulta',
      secondaryEmail: 'Escríbanos',
      secondaryWhatsapp: 'Escríbanos por WhatsApp',
      viewAllServices: 'Ver Todos los Servicios',
      learnMore: 'Más Información',
      getStarted: 'Reserve una Consulta',
      adjust: 'Ajustar',
    },
    home: {
      founderEyebrow: 'Conozca al Fundador',
      founderTitle: 'Apoyo contable práctico con un trato cercano',
      founderBody: [
        'Caribbean Premier fue creado para apoyar a personas y empresas en Sint Maarten con un servicio contable confiable y bien pensado.',
        'D’Arcy trabaja con clientes en la oficina o de forma remota, ayudándoles a mantenerse organizados, preparados y tranquilos sin promesas exageradas ni procesos complicados.',
      ],
      stats: [
        { value: '7', label: 'Años de experiencia' },
        { value: 'EN / ES', label: 'Atención en inglés y español' },
        { value: 'SXM', label: 'Enfoque en Sint Maarten' },
        { value: 'Oficina / Remoto', label: 'Consultas disponibles' },
      ],
    },
    homeHero: {
      eyebrow: 'Apoyo contable en Sint Maarten',
      title: 'Claridad financiera para su próximo paso.',
      description:
        'Apoyo contable práctico para personas y empresas, en oficina o de forma remota.',
    },
    about: {
      heroSubtitle: 'Nosotros',
      heroTitle: 'Un aliado contable claro y accesible',
      heroDescription:
        'Caribbean Premier ofrece un enfoque profesional, cercano y orientado al cliente para el apoyo contable en Sint Maarten.',
      founderEyebrow: 'Fundador',
      founderBody: [
        'D’Arcy Duffis Duke fundó Caribbean Premier para que el apoyo contable sea más accesible, más organizado y más útil para las decisiones del día a día.',
        'La firma está pensada para personas y empresas que valoran una guía práctica, una comunicación clara y un proceso de consulta que respete su tiempo.',
      ],
      missionEyebrow: 'Misión',
      missionTitle: 'Aportar estructura y confianza en cada conversación',
      missionDescription:
        'El objetivo es simple: brindar apoyo contable y profesional confiable para que cada cliente pueda tomar decisiones informadas y avanzar con claridad.',
      valuesEyebrow: 'Valores',
      valuesTitle: 'La manera de trabajar de Caribbean Premier',
    },
    servicesPage: {
      heroSubtitle: 'Servicios',
      heroTitle: 'Apoyo diseñado para necesidades reales',
      heroDescription:
        'Los servicios están organizados para personas y empresas en Sint Maarten y pueden adaptarse a consultas presenciales o remotas.',
      eyebrow: 'Proceso',
      processTitle: 'Qué puede esperar',
      processDescription:
        'La consulta comienza con entender su situación y recomendar el nivel de apoyo adecuado.',
    },
    contactPage: {
      heroSubtitle: 'Contacto',
      heroTitle: 'Reserve una consulta',
      heroDescription:
        'Cuéntenos lo que necesita e indíquenos si prefiere una cita en oficina o remota.',
      eyebrow: 'Contáctenos',
      title: 'Estamos para ayudarle',
      description:
        'Use el formulario para solicitar una consulta, hacer una pregunta o explicar el apoyo que necesita. El correo ya está listo y los datos finales de teléfono y oficina pueden añadirse antes del lanzamiento.',
      consultationCardTitle: 'Opciones de consulta',
      consultationCardDescription:
        'Las citas pueden coordinarse en oficina o de forma remota según sus necesidades.',
      officeAvailability: 'Consultas presenciales disponibles',
      remoteAvailability: 'Consultas remotas disponibles',
      marketCoverage: 'Atención en Sint Maarten para el lanzamiento',
      quickEmail: '¿Prefiere correo? Escríbanos directamente.',
    },
    contactMethods: {
      phone: 'Teléfono',
      email: 'Correo',
      office: 'Oficina',
      hours: 'Horario',
      phoneDescription: 'Número de lanzamiento por añadir',
      emailDescription: 'Envíenos un mensaje en cualquier momento',
      officeDescription: 'Dirección final por añadir',
      hoursDescription: 'Consultas con cita previa',
    },
    ctaSection: {
      title: '¿Listo para conversar sobre sus necesidades?',
      description:
        'Reserve una consulta para hablar de su situación, sus prioridades y el apoyo que tenga más sentido para usted.',
    },
    servicesSection: {
      eyebrow: 'Qué Hacemos',
      title: 'Apoyo profesional para necesidades contables del día a día',
      description:
        'La lista inicial de servicios está preparada y sigue siendo fácil de ajustar mientras se confirman los detalles finales del lanzamiento.',
    },
    testimonialsSection: {
      eyebrow: 'Experiencia del Cliente',
      title: 'Esta sección está lista para testimonios finales',
      description:
        'Hemos mantenido la estructura de testimonios sin inventar resultados ni afirmaciones de clientes antes del lanzamiento.',
      placeholderBadge: 'Reemplazar antes de publicar',
    },
    footer: {
      quickLinks: 'Enlaces',
      services: 'Servicios',
      contact: 'Contacto',
      markets: 'Mercado Inicial',
      consultations: 'Consultas',
      languages: 'Idiomas',
      rights: 'Todos los derechos reservados.',
      founder: 'Fundado por',
      temporaryNote: 'Aún hay marcadores temporales para teléfono, dirección, testimonios y redes sociales.',
    },
    brand: {
      founderTitle: 'Contador y Fundador',
      experienceLabel: 'Años de experiencia',
      marketLabel: 'Mercado inicial',
      languageLabel: 'Idiomas',
      consultationLabel: 'Consultas',
      portraitLabel: 'Imagen temporal del fundador',
      temporaryBrandLabel: 'Marca temporal',
    },
    estimator: {
      title: 'Guía de Consulta',
      reset: 'Reiniciar',
      servicesPrompt: 'Seleccione el apoyo que podría necesitar:',
      sizePrompt: 'Seleccione el perfil que mejor le representa:',
      resultTitle: 'Alcance sugerido para la consulta',
      hoursLabel: 'Esfuerzo mensual estimado',
      frequencyLabel: 'Frecuencia sugerida',
      servicesLabel: 'Servicios seleccionados',
      note: 'Esto solo sirve como guía inicial. El alcance final se confirma durante la consulta.',
      sizeOptions: {
        solo: 'Persona / Independiente',
        small: 'Empresa pequeña (1-10)',
        medium: 'Empresa en crecimiento (11-50)',
        large: 'Operación más grande (50+)',
      },
      scopeLabels: {
        Light: 'Ligero',
        Standard: 'Estándar',
        Comprehensive: 'Integral',
      },
      frequencyLabels: {
        Monthly: 'Mensual',
        'Bi-weekly': 'Quincenal',
        Weekly: 'Semanal',
      },
    },
    theme: {
      toggle: 'Cambiar tema',
      light: 'Claro',
      dark: 'Oscuro',
      system: 'Sistema',
    },
    languageSwitcher: {
      label: 'Idioma',
      locales: {
        en: 'English',
        es: 'Español',
      },
    },
    form: {
      title: 'Solicite una consulta',
      description:
        'Comparta un poco de contexto para que podamos responder adecuadamente.',
      labels: {
        name: 'Nombre',
        email: 'Correo',
        phone: 'Teléfono',
        service: 'Servicio de interés',
        appointmentType: 'Preferencia de cita',
        message: 'Mensaje',
      },
      placeholders: {
        name: 'Su nombre completo',
        email: 'usted@ejemplo.com',
        phone: 'Agregue su número si prefiere una llamada',
        message: 'Cuéntenos sus necesidades, tiempos o preguntas.',
        service: 'Seleccione un servicio',
      },
      appointmentOptions: {
        office: 'En oficina',
        remote: 'Remota',
        noPreference: 'Sin preferencia',
      },
      serviceFallback: 'Otro / Aún no estoy seguro',
      submit: 'Reserve una Consulta',
      submitting: 'Enviando solicitud...',
      reset: 'Enviar otra solicitud',
      successTitle: 'Solicitud enviada',
      successMessage:
        'Gracias por escribirnos. Revisaremos su mensaje y le responderemos pronto.',
      successCta: 'Enviar Otra Solicitud',
      errorTitle: 'Revise el formulario',
      genericError: 'Ocurrió un problema. Inténtelo de nuevo en un momento.',
      rateLimitError: 'Se enviaron demasiadas solicitudes en poco tiempo. Espere unos minutos e inténtelo nuevamente.',
      honeypotLabel: 'Deje este campo vacío',
    },
    values: [
      {
        title: 'Comunicación Clara',
        description:
          'Explicaciones directas y pasos prácticos sin hacer que el proceso se sienta abrumador.',
      },
      {
        title: 'Apoyo Confiable',
        description:
          'Un estándar de servicio profesional y constante para personas y empresas que valoran el seguimiento.',
      },
      {
        title: 'Atención Bilingüe',
        description:
          'Apoyo en inglés y español para que cada cliente se comunique con mayor comodidad y claridad.',
      },
      {
        title: 'Proceso Cuidadoso',
        description:
          'Las consultas se basan en entender la situación del cliente antes de recomendar el apoyo adecuado.',
      },
    ],
    howItWorks: [
      {
        step: 1,
        title: 'Primer contacto',
        description:
          'Comparta sus necesidades, el contexto de su negocio o sus preguntas mediante el formulario.',
      },
      {
        step: 2,
        title: 'Planificación de la consulta',
        description:
          'Revisamos su solicitud y confirmamos si le conviene una reunión presencial o remota.',
      },
      {
        step: 3,
        title: 'Apoyo recomendado',
        description:
          'Recibirá una orientación clara sobre los servicios que mejor responden a su situación actual.',
      },
      {
        step: 4,
        title: 'Seguimiento continuo',
        description:
          'Si existe un buen encaje, el apoyo continúa con una relación de trabajo organizada y constante.',
      },
    ],
    services: [
      {
        id: 'bookkeeping',
        title: 'Contabilidad General',
        description:
          'Apoyo organizado para mantener registros al día y listos para trabajar con mayor tranquilidad.',
        icon: 'book-open',
        features: [
          'Organización de transacciones',
          'Conciliaciones mensuales',
          'Mantenimiento de registros',
          'Documentación lista para seguimiento',
        ],
      },
      {
        id: 'tax-preparation',
        title: 'Apoyo para Preparación de Impuestos',
        description:
          'Apoyo para declaraciones y documentación sin promocionar un producto digital separado de preparación tributaria.',
        icon: 'calculator',
        features: [
          'Apoyo para impuestos personales',
          'Apoyo para impuestos empresariales',
          'Revisión de documentos',
          'Orientación de preparación',
        ],
      },
      {
        id: 'payroll-support',
        title: 'Apoyo de Nómina',
        description:
          'Apoyo para coordinar la nómina y ayudar a que los procesos internos sigan un buen ritmo.',
        icon: 'users',
        features: [
          'Apoyo de procesamiento',
          'Programación de pagos',
          'Organización de registros',
          'Apoyo en reportes',
        ],
      },
      {
        id: 'financial-statements',
        title: 'Estados Financieros',
        description:
          'Reportes claros para entender la situación actual y tomar decisiones con más seguridad.',
        icon: 'file-text',
        features: [
          'Estados de resultados',
          'Balances generales',
          'Visibilidad del flujo de caja',
          'Resúmenes útiles para decisiones',
        ],
      },
      {
        id: 'business-advisory',
        title: 'Asesoría Empresarial',
        description:
          'Orientación financiera práctica para propietarios que desean una conversación más clara sobre planificación.',
        icon: 'briefcase',
        features: [
          'Apoyo en planificación',
          'Estrategia de organización financiera',
          'Conversación operativa',
          'Orientación hacia el crecimiento',
        ],
      },
      {
        id: 'administrative-services',
        title: 'Servicios Administrativos',
        description:
          'Apoyo administrativo para mantener documentos clave y procesos de seguimiento en mejor orden.',
        icon: 'clipboard-list',
        features: [
          'Organización documental',
          'Apoyo de procesos',
          'Coordinación administrativa',
          'Preparación de información',
        ],
      },
    ],
    testimonials: [
      {
        id: 1,
        name: 'Espacio para testimonio',
        role: 'Reemplazar antes de publicar',
        content:
          'Aquí se puede agregar un testimonio real cuando esté aprobado para el lanzamiento. La estructura ya está lista sin inventar afirmaciones.',
        rating: 5,
        isPlaceholder: true,
      },
      {
        id: 2,
        name: 'Espacio para testimonio',
        role: 'Reemplazar antes de publicar',
        content:
          'Este espacio queda reservado para una opinión final aprobada que represente la marca de forma responsable.',
        rating: 5,
        isPlaceholder: true,
      },
      {
        id: 3,
        name: 'Espacio para testimonio',
        role: 'Reemplazar antes de publicar',
        content:
          'El diseño está preparado para el lanzamiento, pero la voz final del cliente debe añadirse antes de publicar el sitio.',
        rating: 5,
        isPlaceholder: true,
      },
    ],
    heroSteps: [
      {
        id: 'intro',
        title: 'Caribbean Premier',
        subtitle: 'Servicios Contables y Profesionales',
        description:
          'Apoyo contable para personas y empresas en Sint Maarten, con una experiencia de consulta profesional y tranquila.',
      },
      {
        id: 'organization',
        title: 'Manténgase organizado',
        subtitle: 'Apoyo para dar claridad a registros, preguntas y próximos pasos.',
        description:
          'Desde contabilidad general hasta apoyo administrativo, el enfoque es ayudarle a avanzar con estructura.',
      },
      {
        id: 'tax',
        title: 'Planifique con confianza',
        subtitle: 'Apoyo profesional para preparación, cumplimiento y reportes.',
        description:
          'Los clientes pueden solicitar ayuda para preparación tributaria, estados financieros y conversaciones de asesoría.',
      },
      {
        id: 'cta',
        title: 'Reserve una consulta',
        subtitle: 'En oficina o de forma remota.',
        description:
          'Use el formulario para solicitar una consulta y explicar el tipo de apoyo que necesita.',
      },
    ],
  },
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function withLocale(locale: Locale, path = '/') {
  const normalized = path === '/' ? '' : path
  return `/${locale}${normalized}`
}

export function stripLocaleFromPath(pathname: string) {
  const segments = pathname.split('/')
  const maybeLocale = segments[1]

  if (isLocale(maybeLocale)) {
    const remainder = segments.slice(2).join('/')
    return remainder ? `/${remainder}` : '/'
  }

  return pathname || '/'
}

export function getSiteContent(locale: Locale): SiteContent {
  return {
    locale,
    ...localizedContent[locale],
  }
}

export function getContactValue(type: 'phone' | 'officeAddress' | 'whatsapp'): string | null {
  const value = businessConfig.contact[type]
  return value.trim() ? value : null
}

export function buildMetadata(locale: Locale, page: 'home' | 'about' | 'services' | 'contact'): Metadata {
  const content = getSiteContent(locale)
  const titleMap = {
    home: content.metadata.homeTitle,
    about: content.metadata.aboutTitle,
    services: content.metadata.servicesTitle,
    contact: content.metadata.contactTitle,
  }
  const descriptionMap = {
    home: content.metadata.homeDescription,
    about: content.metadata.aboutDescription,
    services: content.metadata.servicesDescription,
    contact: content.metadata.contactDescription,
  }

  return {
    title: titleMap[page],
    description: descriptionMap[page],
    alternates: {
      canonical: withLocale(locale, page === 'home' ? '/' : `/${page}`),
      languages: {
        en: withLocale('en', page === 'home' ? '/' : `/${page}`),
        es: withLocale('es', page === 'home' ? '/' : `/${page}`),
      },
    },
    openGraph: {
      title: `${titleMap[page]} | ${businessConfig.shortName}`,
      description: descriptionMap[page],
      siteName: businessConfig.shortName,
      locale: locale === 'es' ? 'es_SX' : 'en_SX',
      type: 'website',
    },
  }
}
