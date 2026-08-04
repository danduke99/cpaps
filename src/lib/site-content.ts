import type { Locale } from '@/src/lib/i18n'

export interface Service {
  id: string
  icon:
    | 'book-open'
    | 'wallet'
    | 'receipt'
    | 'badge-dollar-sign'
    | 'scale'
    | 'file-text'
    | 'files'
    | 'briefcase'
    | 'line-chart'
    | 'monitor-check'
    | 'building-2'
  title: string
  description: string
}

export interface Testimonial {
  id: string
  content: string
  attribution: string
}

export interface WhyChooseItem {
  title: string
  description: string
}

type LocalizedPageMeta = {
  title: string
  description: string
}

export type SiteContent = {
  metadata: {
    defaultTitle: string
    titleTemplate: string
    description: string
  }
  nav: {
    home: string
    about: string
    services: string
    contact: string
    consultation: string
    theme: string
    language: string
    openMenu: string
    closeMenu: string
  }
  footer: {
    quickLinks: string
    services: string
    contact: string
    rights: string
    founderLabel: string
  }
  business: {
    shortName: string
    fullName: string
    founderName: string
    founderTitle: string
    founderTitleShort: string
    phoneDisplay: string
    phoneHref: string
    email: string
    whatsappUrl: string
    facebookUrl: string
    addressLines: string[]
    hours: string[]
    founderPlaceholderAlt: string
  }
  hero: {
    eyebrow: string
    title: string
    description: string
    primaryCta: string
    secondaryCta: string
    helperTitle: string
    helperPrompt: string
    helperClientPrompt: string
    helperReset: string
    helperContinue: string
    helperNote: string
    helperProfiles: { id: string; label: string }[]
  }
  home: {
    servicesEyebrow: string
    servicesTitle: string
    servicesDescription: string
    servicesCta: string
    whyEyebrow: string
    whyTitle: string
    whyDescription: string
    founderEyebrow: string
    founderTitle: string
    founderBody: string[]
    aboutLogoLabel: string
    testimonialsEyebrow: string
    testimonialsTitle: string
    testimonialsDescription: string
    ctaTitle: string
    ctaDescription: string
  }
  about: {
    meta: LocalizedPageMeta
    heroEyebrow: string
    heroTitle: string
    heroDescription: string
    body: string[]
    founderCardTitle: string
    founderCardDescription: string
  }
  servicesPage: {
    meta: LocalizedPageMeta
    heroEyebrow: string
    heroTitle: string
    heroDescription: string
    cardCta: string
  }
  contactPage: {
    meta: LocalizedPageMeta
    heroEyebrow: string
    heroTitle: string
    heroDescription: string
    reachOutTitle: string
    reachOutDescription: string
    formTitle: string
    phoneLabel: string
    emailLabel: string
    officeLabel: string
    hoursLabel: string
    whatsappLabel: string
    qrTitle: string
    qrDescription: string
    qrDownload: string
  }
  form: {
    name: string
    email: string
    phone: string
    service: string
    clientProfile: string
    preference: string
    message: string
    submit: string
    submitting: string
    successTitle: string
    successMessage: string
    sendAnother: string
    errorMessage: string
    placeholders: {
      name: string
      email: string
      phone: string
      service: string
      clientProfile: string
      preference: string
      message: string
    }
    otherService: string
    preferences: { value: string; label: string }[]
    profiles: { value: string; label: string }[]
    helperText: string
  }
  pageHeroLabels: {
    brandLogoAlt: string
  }
  whyChoose: WhyChooseItem[]
  services: Service[]
  testimonials: Testimonial[]
}

const baseBusiness = {
  shortName: 'Caribbean Premier',
  fullName: 'Caribbean Premier Accounting & Professional Services',
  founderName: "D'Arcy Duffis Duke",
  founderTitle: 'Accountant & Founder',
  founderTitleShort: 'Accountant',
  phoneDisplay: '+1 721 580 7009',
  phoneHref: '+17215807009',
  email: 'info@carib-premier.com',
  whatsappUrl: 'https://wa.me/17215807009',
  facebookUrl: 'https://www.facebook.com/share/1F1Ymt7P4M/',
  addressLines: [
    'Walter J.A. Nisbeth Road #53',
    'Philipsburg, Sint Maarten',
    "Between Office World and Tracy's Nails",
  ],
  hours: [
    'Monday-Thursday: 9:00 AM-4:00 PM',
    'Friday: 9:00 AM-12:00 PM',
  ],
}

const content: Record<Locale, SiteContent> = {
  en: {
    metadata: {
      defaultTitle: 'Caribbean Premier Accounting & Professional Services',
      titleTemplate: '%s | Caribbean Premier',
      description:
        'Bilingual accounting, payroll, tax compliance, and advisory support for individuals and businesses in Sint Maarten.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
      consultation: 'Book a Consultation',
      theme: 'Theme',
      language: 'Language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    footer: {
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      rights: 'All rights reserved.',
      founderLabel: 'Founded by',
    },
    business: {
      ...baseBusiness,
      founderPlaceholderAlt: "Founder portrait placeholder for D'Arcy Duffis Duke",
    },
    hero: {
      eyebrow: 'Accounting support in Sint Maarten',
      title: 'Financial clarity for your next move.',
      description:
        'Practical accounting support for individuals and businesses, in office or remotely.',
      primaryCta: 'Book a Consultation',
      secondaryCta: 'Message on WhatsApp',
      helperTitle: 'Consultation Helper',
      helperPrompt: 'Select the support you may need:',
      helperClientPrompt: 'Select the client profile that fits best:',
      helperReset: 'Reset',
      helperContinue: 'Book a Consultation',
      helperNote:
        'Appointment preference can be requested now and confirmed after we review your consultation form.',
      helperProfiles: [
        { id: 'individual-solo', label: 'Individual / Solo' },
        { id: 'small-business', label: 'Small Business (1-10)' },
        { id: 'growing-business', label: 'Growing Business (11-50)' },
        { id: 'large-operation', label: 'Larger Operation (50+)' },
      ],
    },
    home: {
      servicesEyebrow: 'Services',
      servicesTitle: 'Accounting support tailored to how you operate.',
      servicesDescription:
        'From everyday bookkeeping to tax filings and advisory support, Caribbean Premier helps you stay organized, compliant, and prepared.',
      servicesCta: 'View All Services',
      whyEyebrow: 'Why Choose Caribbean Premier?',
      whyTitle: 'Reliable support built around your business.',
      whyDescription:
        'We combine practical accounting experience with responsive, personalized service for clients who need dependable financial support.',
      founderEyebrow: 'About Caribbean Premier',
      founderTitle: 'Professional support led by experience and care.',
      founderBody: [
        "With over 7 years of professional accounting and financial management experience, D'Arcy Duffis Duke founded Caribbean Premier A.P.S. to provide businesses with reliable bookkeeping, accounting, payroll, tax compliance, and financial advisory services.",
        'Caribbean Premier is committed to helping entrepreneurs and established businesses maintain accurate financial records, remain compliant with local regulations, and make informed business decisions through professional, personalized service.',
        'Services are available in English and Spanish.',
      ],
      aboutLogoLabel: 'Approved full brand logo',
      testimonialsEyebrow: 'Testimonials',
      testimonialsTitle: 'Trusted by business owners across industries.',
      testimonialsDescription:
        'These approved client remarks reflect the professionalism, consistency, and practical support Caribbean Premier brings to each relationship.',
      ctaTitle: 'Ready to talk through your accounting needs?',
      ctaDescription:
        'Use the consultation form or message us on WhatsApp and we will follow up to confirm the best next step.',
    },
    about: {
      meta: {
        title: 'About',
        description:
          "Learn about Caribbean Premier Accounting & Professional Services and founder D'Arcy Duffis Duke.",
      },
      heroEyebrow: 'About',
      heroTitle: 'Experienced accounting support for growing businesses.',
      heroDescription:
        'Caribbean Premier delivers bilingual accounting and compliance support with a practical, personalized approach.',
      body: [
        "With over 7 years of professional accounting and financial management experience, D'Arcy Duffis Duke founded Caribbean Premier A.P.S. to provide businesses with reliable bookkeeping, accounting, payroll, tax compliance, and financial advisory services.",
        'Caribbean Premier is committed to helping entrepreneurs and established businesses maintain accurate financial records, remain compliant with local regulations, and make informed business decisions through professional, personalized service.',
        'Services are available in English and Spanish.',
      ],
      founderCardTitle: "D'Arcy Duffis Duke",
      founderCardDescription: 'Accountant & Founder',
    },
    servicesPage: {
      meta: {
        title: 'Services',
        description:
          'Explore Caribbean Premier accounting, payroll, tax compliance, QuickBooks, and advisory services.',
      },
      heroEyebrow: 'Services',
      heroTitle: 'Professional services for every stage of business.',
      heroDescription:
        'Browse the full service line in the approved order, from monthly bookkeeping and payroll to profit tax filing and business registration support.',
      cardCta: 'Start a Consultation',
    },
    contactPage: {
      meta: {
        title: 'Contact',
        description:
          'Contact Caribbean Premier by consultation form, WhatsApp, phone, or email.',
      },
      heroEyebrow: 'Contact',
      heroTitle: 'Let’s discuss the support you need.',
      heroDescription:
        'The consultation form is the main intake path, and WhatsApp is available for quick follow-up and direct contact.',
      reachOutTitle: 'Reach Caribbean Premier',
      reachOutDescription:
        'Share your needs through the form, call during office hours, or send a WhatsApp message. Consultation format can be requested as office, remote, or no preference.',
      formTitle: 'Request a Consultation',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      officeLabel: 'Office',
      hoursLabel: 'Hours',
      whatsappLabel: 'WhatsApp',
      qrTitle: 'WhatsApp QR',
      qrDescription:
        'Scan or download this QR code to open the same WhatsApp contact link on another device.',
      qrDownload: 'Download QR Code',
    },
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      service: 'Service Needed',
      clientProfile: 'Client Profile',
      preference: 'Consultation Preference',
      message: 'Message',
      submit: 'Send Consultation Request',
      submitting: 'Sending...',
      successTitle: 'Consultation request sent',
      successMessage:
        'Thank you for reaching out. Caribbean Premier will review your message and follow up to confirm next steps.',
      sendAnother: 'Send Another Request',
      errorMessage: 'Something went wrong. Please try again or contact us by WhatsApp.',
      placeholders: {
        name: 'Your full name',
        email: 'your@email.com',
        phone: '+1 721 ...',
        service: 'Select a service',
        clientProfile: 'Select a profile',
        preference: 'Choose a preference',
        message: 'Tell us about your business or the support you need.',
      },
      otherService: 'Other / Not Sure',
      preferences: [
        { value: 'office', label: 'Office' },
        { value: 'remote', label: 'Remote' },
        { value: 'no-preference', label: 'No Preference' },
      ],
      profiles: [
        { value: 'individual-solo', label: 'Individual / Solo' },
        { value: 'small-business', label: 'Small Business (1-10)' },
        { value: 'growing-business', label: 'Growing Business (11-50)' },
        { value: 'large-operation', label: 'Larger Operation (50+)' },
      ],
      helperText:
        'Appointment type is requested here and confirmed after Caribbean Premier reviews your inquiry.',
    },
    pageHeroLabels: {
      brandLogoAlt: 'Caribbean Premier brand logo',
    },
    whyChoose: [
      {
        title: 'Personalized Service',
        description:
          'Each client receives attentive support shaped around their business structure, reporting needs, and preferred way of working.',
      },
      {
        title: 'Professional Expertise',
        description:
          'Accounting, payroll, tax, and financial-management experience support careful, practical service delivery.',
      },
      {
        title: 'Compliance You Can Count On',
        description:
          'We help clients stay organized with filings, records, and reporting requirements that support ongoing compliance.',
      },
      {
        title: 'Cloud-Based Accounting',
        description:
          'Digital workflows and cloud accounting tools help keep records accessible, current, and easier to manage.',
      },
      {
        title: 'Comprehensive Business Support',
        description:
          'Clients can rely on one partner for bookkeeping, payroll, tax support, financial statements, planning, and registration assistance.',
      },
      {
        title: 'Bilingual Service',
        description:
          'Support is available in English and Spanish to make communication clearer and more comfortable for more clients.',
      },
      {
        title: 'Your Success Is Our Priority',
        description:
          'The goal is to provide dependable financial support that helps clients make informed decisions and move forward with confidence.',
      },
    ],
    services: [
      {
        id: 'bookkeeping-accounting',
        icon: 'book-open',
        title: 'Bookkeeping & Accounting',
        description:
          'Accurate recording and maintenance of financial transactions using cloud-based accounting software such as QuickBooks Online. Includes bank reconciliations, account reconciliations, and monthly bookkeeping.',
      },
      {
        id: 'payroll-administration',
        icon: 'wallet',
        title: 'Payroll Administration',
        description:
          'Complete payroll processing, salary calculations, payslip preparation, SZV and wage tax administration, and payroll reporting to ensure employees are paid accurately and on time.',
      },
      {
        id: 'monthly-tax-declarations',
        icon: 'receipt',
        title: 'Monthly Tax Declarations',
        description:
          'Preparation and submission of monthly tax declarations, including Turnover Tax (TOT), Wage Tax, and SZV declarations, supporting compliance with Sint Maarten tax regulations.',
      },
      {
        id: 'profit-tax-filing',
        icon: 'badge-dollar-sign',
        title: 'Profit Tax Filing',
        description:
          'Preparation and submission of annual profit tax returns for companies, maintaining accurate supporting documentation and identifying available deductions.',
      },
      {
        id: 'tax-assessment-reviews-protests',
        icon: 'scale',
        title: 'Tax Assessment Reviews & Protests',
        description:
          'Review of tax assessments issued by the Tax Administration, including identifying discrepancies, preparing objections (protests), supporting documentation, and communicating with the relevant authorities.',
      },
      {
        id: 'financial-statements',
        icon: 'file-text',
        title: 'Financial Statements',
        description:
          'Preparation of profit and loss statements, balance sheets, and supporting schedules for management, lenders, investors, and regulatory purposes.',
      },
      {
        id: 'financial-compilations',
        icon: 'files',
        title: 'Financial Compilations',
        description:
          'Compilation of financial information into professionally prepared financial reports in accordance with applicable accounting standards.',
      },
      {
        id: 'business-advisory-consultancy',
        icon: 'briefcase',
        title: 'Business Advisory & Consultancy',
        description:
          'Guidance on business growth, financial management, budgeting, internal controls, tax planning, and strategic decision-making.',
      },
      {
        id: 'business-plans-financial-projections',
        icon: 'line-chart',
        title: 'Business Plans & Financial Projections',
        description:
          'Preparation of business plans, cash-flow forecasts, budgets, and financial projections for startups, financing applications, investors, and business expansion.',
      },
      {
        id: 'quickbooks-online-setup-support',
        icon: 'monitor-check',
        title: 'QuickBooks Online Setup & Support',
        description:
          'Setup, customization, migration, training, and ongoing support for QuickBooks Online.',
      },
      {
        id: 'company-formation-business-registration',
        icon: 'building-2',
        title: 'Company Formation & Business Registration',
        description:
          'Assistance with company registration, Chamber of Commerce registration, business licensing, and related startup documentation.',
      },
    ],
    testimonials: [
      {
        id: 'gas-station-owner',
        content:
          '“For an organization to thrive and grow, it needs a motivated and dedicated team. Caribbean Premier brings professionalism, motivation, and teamwork to everything they do. We are proud to have them as part of our success.”',
        attribution: 'Gas Station Owner',
      },
      {
        id: 'waste-management-owner',
        content:
          '“Working with Caribbean Premier A.P.S. has been an excellent experience. Their team is highly professional, consistently delivers quality work on time, and has been a valuable partner to our waste management company. Keep up the outstanding work!”',
        attribution: 'Waste Management Company Owner',
      },
      {
        id: 'boutique-store-team',
        content:
          '“The team at Caribbean Premier A.P.S. provides exceptional accounting services. They are efficient, professional, knowledgeable, and always friendly. We have been clients for over a year and continue to be impressed with the way they manage our accounts. Their dedication and expertise give us complete confidence in our financial operations.”',
        attribution: 'Boutique Store Team',
      },
      {
        id: 'architectural-construction-owner',
        content:
          '“Since switching to Caribbean Premier A.P.S., the level of service I have received has exceeded my expectations. Their team provides valuable financial advice and practical guidance that has helped me make better business decisions. I highly recommend their services.”',
        attribution: 'Architectural & Construction Business Owner',
      },
      {
        id: 'satisfied-client',
        content:
          '“I am extremely satisfied with the services provided by Caribbean Premier A.P.S. My taxes were prepared and filed promptly, and the entire process was handled with professionalism, courtesy, and efficiency. I confidently recommend Caribbean Premier for all my accounting and tax needs.”',
        attribution: 'Satisfied Client',
      },
    ],
  },
  es: {
    metadata: {
      defaultTitle: 'Caribbean Premier Accounting & Professional Services',
      titleTemplate: '%s | Caribbean Premier',
      description:
        'Apoyo contable, de nómina, cumplimiento fiscal y asesoría financiera en inglés y español para personas y empresas en Sint Maarten.',
    },
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      services: 'Servicios',
      contact: 'Contacto',
      consultation: 'Reservar una Consulta',
      theme: 'Tema',
      language: 'Idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    footer: {
      quickLinks: 'Enlaces',
      services: 'Servicios',
      contact: 'Contacto',
      rights: 'Todos los derechos reservados.',
      founderLabel: 'Fundado por',
    },
    business: {
      ...baseBusiness,
      founderPlaceholderAlt: "Marcador temporal del retrato de D'Arcy Duffis Duke",
    },
    hero: {
      eyebrow: 'Apoyo contable en Sint Maarten',
      title: 'Claridad financiera para tu próximo paso.',
      description:
        'Apoyo contable práctico para personas y empresas, en la oficina o de forma remota.',
      primaryCta: 'Reservar una Consulta',
      secondaryCta: 'Escribir por WhatsApp',
      helperTitle: 'Asistente de Consulta',
      helperPrompt: 'Selecciona el apoyo que puedas necesitar:',
      helperClientPrompt: 'Selecciona el perfil del cliente que mejor aplica:',
      helperReset: 'Reiniciar',
      helperContinue: 'Reservar una Consulta',
      helperNote:
        'La preferencia de cita puede solicitarse ahora y confirmarse después de revisar tu formulario.',
      helperProfiles: [
        { id: 'individual-solo', label: 'Individual / Independiente' },
        { id: 'small-business', label: 'Pequeña Empresa (1-10)' },
        { id: 'growing-business', label: 'Empresa en Crecimiento (11-50)' },
        { id: 'large-operation', label: 'Operación Más Grande (50+)' },
      ],
    },
    home: {
      servicesEyebrow: 'Servicios',
      servicesTitle: 'Apoyo contable adaptado a la forma en que operas.',
      servicesDescription:
        'Desde la contabilidad diaria hasta las declaraciones fiscales y la asesoría financiera, Caribbean Premier te ayuda a mantenerte organizado, en cumplimiento y preparado.',
      servicesCta: 'Ver Todos los Servicios',
      whyEyebrow: '¿Por qué elegir Caribbean Premier?',
      whyTitle: 'Apoyo confiable centrado en tu negocio.',
      whyDescription:
        'Combinamos experiencia contable práctica con un servicio personalizado y atento para clientes que necesitan respaldo financiero confiable.',
      founderEyebrow: 'Sobre Caribbean Premier',
      founderTitle: 'Apoyo profesional guiado por experiencia y atención.',
      founderBody: [
        'Con más de 7 años de experiencia profesional en contabilidad y gestión financiera, D’Arcy Duffis Duke fundó Caribbean Premier A.P.S. para ofrecer a las empresas servicios confiables de teneduría de libros, contabilidad, nómina, cumplimiento fiscal y asesoría financiera.',
        'Caribbean Premier está comprometida a ayudar a emprendedores y empresas establecidas a mantener registros financieros precisos, cumplir con las regulaciones locales y tomar decisiones empresariales informadas mediante un servicio profesional y personalizado.',
        'Los servicios están disponibles en inglés y español.',
      ],
      aboutLogoLabel: 'Logotipo principal aprobado',
      testimonialsEyebrow: 'Testimonios',
      testimonialsTitle: 'La confianza de dueños de negocios en distintos sectores.',
      testimonialsDescription:
        'Estos comentarios aprobados reflejan el profesionalismo, la constancia y el apoyo práctico que Caribbean Premier aporta a cada relación.',
      ctaTitle: '¿Listo para conversar sobre tus necesidades contables?',
      ctaDescription:
        'Utiliza el formulario de consulta o escríbenos por WhatsApp y te responderemos para confirmar el mejor próximo paso.',
    },
    about: {
      meta: {
        title: 'Nosotros',
        description:
          'Conoce a Caribbean Premier Accounting & Professional Services y a su fundadora D’Arcy Duffis Duke.',
      },
      heroEyebrow: 'Nosotros',
      heroTitle: 'Apoyo contable con experiencia para empresas en crecimiento.',
      heroDescription:
        'Caribbean Premier ofrece apoyo contable y de cumplimiento bilingüe con un enfoque práctico y personalizado.',
      body: [
        'Con más de 7 años de experiencia profesional en contabilidad y gestión financiera, D’Arcy Duffis Duke fundó Caribbean Premier A.P.S. para ofrecer a las empresas servicios confiables de teneduría de libros, contabilidad, nómina, cumplimiento fiscal y asesoría financiera.',
        'Caribbean Premier está comprometida a ayudar a emprendedores y empresas establecidas a mantener registros financieros precisos, cumplir con las regulaciones locales y tomar decisiones empresariales informadas mediante un servicio profesional y personalizado.',
        'Los servicios están disponibles en inglés y español.',
      ],
      founderCardTitle: 'D’Arcy Duffis Duke',
      founderCardDescription: 'Contadora y Fundadora',
    },
    servicesPage: {
      meta: {
        title: 'Servicios',
        description:
          'Explora los servicios de contabilidad, nómina, cumplimiento fiscal, QuickBooks y asesoría de Caribbean Premier.',
      },
      heroEyebrow: 'Servicios',
      heroTitle: 'Servicios profesionales para cada etapa del negocio.',
      heroDescription:
        'Consulta la línea completa de servicios en el orden aprobado, desde la contabilidad mensual y la nómina hasta la declaración de utilidades y el registro empresarial.',
      cardCta: 'Iniciar una Consulta',
    },
    contactPage: {
      meta: {
        title: 'Contacto',
        description:
          'Contacta a Caribbean Premier por formulario de consulta, WhatsApp, teléfono o correo electrónico.',
      },
      heroEyebrow: 'Contacto',
      heroTitle: 'Conversemos sobre el apoyo que necesitas.',
      heroDescription:
        'El formulario de consulta es la vía principal de contacto y WhatsApp está disponible para seguimiento rápido y contacto directo.',
      reachOutTitle: 'Contacta a Caribbean Premier',
      reachOutDescription:
        'Comparte tus necesidades en el formulario, llama durante el horario de oficina o envía un mensaje por WhatsApp. El formato de consulta puede solicitarse como presencial, remota o sin preferencia.',
      formTitle: 'Solicitar una Consulta',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo',
      officeLabel: 'Oficina',
      hoursLabel: 'Horario',
      whatsappLabel: 'WhatsApp',
      qrTitle: 'QR de WhatsApp',
      qrDescription:
        'Escanea o descarga este código QR para abrir el mismo enlace de contacto de WhatsApp en otro dispositivo.',
      qrDownload: 'Descargar Código QR',
    },
    form: {
      name: 'Nombre',
      email: 'Correo',
      phone: 'Teléfono',
      service: 'Servicio Necesario',
      clientProfile: 'Perfil del Cliente',
      preference: 'Preferencia de Consulta',
      message: 'Mensaje',
      submit: 'Enviar Solicitud de Consulta',
      submitting: 'Enviando...',
      successTitle: 'Solicitud enviada',
      successMessage:
        'Gracias por comunicarte. Caribbean Premier revisará tu mensaje y se pondrá en contacto para confirmar los próximos pasos.',
      sendAnother: 'Enviar Otra Solicitud',
      errorMessage:
        'Algo salió mal. Inténtalo de nuevo o contáctanos por WhatsApp.',
      placeholders: {
        name: 'Tu nombre completo',
        email: 'tu@correo.com',
        phone: '+1 721 ...',
        service: 'Selecciona un servicio',
        clientProfile: 'Selecciona un perfil',
        preference: 'Elige una preferencia',
        message: 'Cuéntanos sobre tu negocio o el apoyo que necesitas.',
      },
      otherService: 'Otro / No estoy seguro',
      preferences: [
        { value: 'office', label: 'Presencial' },
        { value: 'remote', label: 'Remota' },
        { value: 'no-preference', label: 'Sin Preferencia' },
      ],
      profiles: [
        { value: 'individual-solo', label: 'Individual / Independiente' },
        { value: 'small-business', label: 'Pequeña Empresa (1-10)' },
        { value: 'growing-business', label: 'Empresa en Crecimiento (11-50)' },
        { value: 'large-operation', label: 'Operación Más Grande (50+)' },
      ],
      helperText:
        'El tipo de cita se solicita aquí y se confirma después de que Caribbean Premier revise tu consulta.',
    },
    pageHeroLabels: {
      brandLogoAlt: 'Logotipo de Caribbean Premier',
    },
    whyChoose: [
      {
        title: 'Servicio Personalizado',
        description:
          'Cada cliente recibe apoyo atento y adaptado a la estructura de su negocio, sus reportes y su forma preferida de trabajar.',
      },
      {
        title: 'Experiencia Profesional',
        description:
          'La experiencia en contabilidad, nómina, impuestos y gestión financiera respalda un servicio práctico y cuidadoso.',
      },
      {
        title: 'Cumplimiento en el que Puedes Confiar',
        description:
          'Ayudamos a los clientes a mantenerse organizados con sus declaraciones, registros y reportes para apoyar el cumplimiento continuo.',
      },
      {
        title: 'Contabilidad en la Nube',
        description:
          'Los flujos de trabajo digitales y las herramientas contables en la nube ayudan a mantener la información accesible, actualizada y más fácil de gestionar.',
      },
      {
        title: 'Apoyo Empresarial Integral',
        description:
          'Los clientes pueden contar con un solo aliado para contabilidad, nómina, apoyo fiscal, estados financieros, planificación y asistencia con registros.',
      },
      {
        title: 'Servicio Bilingüe',
        description:
          'El apoyo está disponible en inglés y español para facilitar una comunicación más clara y cómoda para más clientes.',
      },
      {
        title: 'Tu Éxito es Nuestra Prioridad',
        description:
          'El objetivo es brindar apoyo financiero confiable para que los clientes tomen decisiones informadas y avancen con confianza.',
      },
    ],
    services: [
      {
        id: 'bookkeeping-accounting',
        icon: 'book-open',
        title: 'Teneduría de Libros y Contabilidad',
        description:
          'Registro y mantenimiento preciso de transacciones financieras utilizando software contable en la nube como QuickBooks Online. Incluye conciliaciones bancarias, conciliaciones de cuentas y contabilidad mensual.',
      },
      {
        id: 'payroll-administration',
        icon: 'wallet',
        title: 'Administración de Nómina',
        description:
          'Procesamiento completo de nómina, cálculo de salarios, preparación de recibos de pago, administración de SZV e impuesto sobre salarios y reportes de nómina para asegurar pagos correctos y puntuales.',
      },
      {
        id: 'monthly-tax-declarations',
        icon: 'receipt',
        title: 'Declaraciones Mensuales de Impuestos',
        description:
          'Preparación y presentación de declaraciones mensuales de impuestos, incluyendo Turnover Tax (TOT), Wage Tax y declaraciones de SZV, apoyando el cumplimiento de las regulaciones fiscales de Sint Maarten.',
      },
      {
        id: 'profit-tax-filing',
        icon: 'badge-dollar-sign',
        title: 'Declaración de Impuesto sobre Utilidades',
        description:
          'Preparación y presentación de declaraciones anuales del impuesto sobre utilidades para empresas, manteniendo documentación de respaldo precisa e identificando deducciones disponibles.',
      },
      {
        id: 'tax-assessment-reviews-protests',
        icon: 'scale',
        title: 'Revisión y Protesta de Tasaciones Fiscales',
        description:
          'Revisión de tasaciones emitidas por la Administración Tributaria, incluyendo identificación de discrepancias, preparación de objeciones (protestas), documentación de respaldo y comunicación con las autoridades correspondientes.',
      },
      {
        id: 'financial-statements',
        icon: 'file-text',
        title: 'Estados Financieros',
        description:
          'Preparación de estados de resultados, balances generales y anexos de respaldo para gerencia, prestamistas, inversionistas y fines regulatorios.',
      },
      {
        id: 'financial-compilations',
        icon: 'files',
        title: 'Compilaciones Financieras',
        description:
          'Compilación de información financiera en reportes financieros preparados profesionalmente de acuerdo con las normas contables aplicables.',
      },
      {
        id: 'business-advisory-consultancy',
        icon: 'briefcase',
        title: 'Asesoría y Consultoría Empresarial',
        description:
          'Orientación sobre crecimiento empresarial, gestión financiera, presupuestos, controles internos, planificación fiscal y toma de decisiones estratégicas.',
      },
      {
        id: 'business-plans-financial-projections',
        icon: 'line-chart',
        title: 'Planes de Negocio y Proyecciones Financieras',
        description:
          'Preparación de planes de negocio, proyecciones de flujo de caja, presupuestos y proyecciones financieras para startups, solicitudes de financiamiento, inversionistas y expansión empresarial.',
      },
      {
        id: 'quickbooks-online-setup-support',
        icon: 'monitor-check',
        title: 'Configuración y Soporte de QuickBooks Online',
        description:
          'Configuración, personalización, migración, capacitación y soporte continuo para QuickBooks Online.',
      },
      {
        id: 'company-formation-business-registration',
        icon: 'building-2',
        title: 'Formación de Empresas y Registro Comercial',
        description:
          'Asistencia con registro de empresas, inscripción en la Cámara de Comercio, licencias comerciales y documentación relacionada para el inicio de operaciones.',
      },
    ],
    testimonials: [
      {
        id: 'gas-station-owner',
        content:
          '“Para que una organización prospere y crezca, necesita un equipo motivado y dedicado. Caribbean Premier aporta profesionalismo, motivación y trabajo en equipo en todo lo que hace. Estamos orgullosos de tenerles como parte de nuestro éxito.”',
        attribution: 'Propietario de Gasolinera',
      },
      {
        id: 'waste-management-owner',
        content:
          '“Trabajar con Caribbean Premier A.P.S. ha sido una excelente experiencia. Su equipo es altamente profesional, entrega trabajo de calidad a tiempo de forma constante y ha sido un aliado valioso para nuestra empresa de manejo de residuos. ¡Sigan con el excelente trabajo!”',
        attribution: 'Propietario de Empresa de Manejo de Residuos',
      },
      {
        id: 'boutique-store-team',
        content:
          '“El equipo de Caribbean Premier A.P.S. brinda servicios contables excepcionales. Son eficientes, profesionales, conocedores y siempre amables. Hemos sido clientes por más de un año y seguimos impresionados con la manera en que gestionan nuestras cuentas. Su dedicación y experiencia nos dan total confianza en nuestras operaciones financieras.”',
        attribution: 'Equipo de Boutique',
      },
      {
        id: 'architectural-construction-owner',
        content:
          '“Desde que cambié a Caribbean Premier A.P.S., el nivel de servicio que he recibido ha superado mis expectativas. Su equipo brinda asesoría financiera valiosa y orientación práctica que me ha ayudado a tomar mejores decisiones empresariales. Recomiendo ampliamente sus servicios.”',
        attribution: 'Propietario de Negocio de Arquitectura y Construcción',
      },
      {
        id: 'satisfied-client',
        content:
          '“Estoy extremadamente satisfecho con los servicios brindados por Caribbean Premier A.P.S. Mis impuestos fueron preparados y presentados con prontitud, y todo el proceso fue manejado con profesionalismo, cortesía y eficiencia. Recomiendo con total confianza a Caribbean Premier para todas mis necesidades contables y fiscales.”',
        attribution: 'Cliente Satisfecho',
      },
    ],
  },
}

export function getSiteContent(locale: Locale) {
  return content[locale]
}
