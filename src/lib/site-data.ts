import {
  BookOpen,
  Calculator,
  Users,
  FileText,
  Briefcase,
  ClipboardList,
  type LucideIcon,
} from 'lucide-react'

export const siteConfig = {
  name: 'Caribbean Premier',
  fullName: 'Caribbean Premier Accounting & Professional Services',
  description:
    'Professional support for individuals and businesses that need clarity, structure, and confidence.',
  founder: {
    name: "D'Arcy Duffis Duke",
    title: 'Accountant & Founder',
  },
  contact: {
    phone: '+1 (555) 123-4567',
    email: 'info@caribbeanpremier.com',
    whatsapp: '+15551234567',
    address: '123 Business Avenue, Caribbean City',
  },
  social: {
    linkedin: '#',
    facebook: '#',
  },
}

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Bookkeeping', href: '/services#bookkeeping' },
      { label: 'Tax Preparation', href: '/services#tax-preparation' },
      { label: 'Payroll Support', href: '/services#payroll-support' },
      { label: 'Financial Statements', href: '/services#financial-statements' },
      { label: 'Business Advisory', href: '/services#business-advisory' },
      { label: 'Administrative Services', href: '/services#administrative-services' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
  features: string[]
}

export const services: Service[] = [
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description:
      'Keep your financial records accurate and up-to-date with our comprehensive bookkeeping services.',
    icon: BookOpen,
    features: [
      'Monthly reconciliations',
      'Accounts payable/receivable',
      'Financial record maintenance',
      'Cloud-based solutions',
    ],
  },
  {
    id: 'tax-preparation',
    title: 'Tax Preparation',
    description:
      'Expert tax preparation services to ensure compliance and maximize your returns.',
    icon: Calculator,
    features: [
      'Individual tax returns',
      'Business tax filings',
      'Tax planning strategies',
      'Compliance assistance',
    ],
  },
  {
    id: 'payroll-support',
    title: 'Payroll Support',
    description:
      'Reliable payroll processing to keep your team paid accurately and on time.',
    icon: Users,
    features: [
      'Payroll processing',
      'Tax withholdings',
      'Direct deposit setup',
      'Payroll reports',
    ],
  },
  {
    id: 'financial-statements',
    title: 'Financial Statements',
    description:
      'Clear, accurate financial statements that give you insight into your business performance.',
    icon: FileText,
    features: [
      'Income statements',
      'Balance sheets',
      'Cash flow statements',
      'Custom reports',
    ],
  },
  {
    id: 'business-advisory',
    title: 'Business Advisory',
    description:
      'Strategic guidance to help your business grow and achieve its financial goals.',
    icon: Briefcase,
    features: [
      'Financial planning',
      'Business strategy',
      'Growth consulting',
      'Performance analysis',
    ],
  },
  {
    id: 'administrative-services',
    title: 'Administrative Services',
    description:
      'Professional administrative support to streamline your business operations.',
    icon: ClipboardList,
    features: [
      'Document management',
      'Filing systems',
      'Process optimization',
      'Administrative support',
    ],
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Small Business Owner',
    content:
      "Caribbean Premier transformed how we handle our finances. Their attention to detail and proactive approach has saved us countless hours and helped us make better business decisions.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Thompson',
    role: 'Entrepreneur',
    content:
      "D'Arcy and the team provide exceptional service. They're always available when I have questions and have helped me navigate complex tax situations with ease.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Jennifer Williams',
    role: 'Restaurant Owner',
    content:
      'As a restaurant owner, I needed someone who understood the unique challenges of my industry. Caribbean Premier exceeded my expectations in every way.',
    rating: 5,
  },
]

export const heroSteps = [
  {
    id: 'intro',
    title: 'Caribbean Premier',
    subtitle: 'Accounting & Professional Services',
    description:
      'Professional support for individuals and businesses that need clarity, structure, and confidence.',
  },
  {
    id: 'organization',
    title: 'Stay Organized',
    subtitle: 'Clear financial records without the stress.',
    description:
      'Bookkeeping, reporting, and financial organization designed to keep your business moving properly.',
  },
  {
    id: 'tax',
    title: 'Tax Support',
    subtitle: 'Prepare, plan, and stay compliant.',
    description:
      'Practical support with tax preparation, planning, and documentation.',
  },
  {
    id: 'cta',
    title: "Let's Talk",
    subtitle: 'Ready to get your finances in order?',
    description:
      'Request a quote or contact Caribbean Premier directly through WhatsApp.',
  },
]

export const values = [
  {
    title: 'Professional',
    description:
      'We maintain the highest standards of professional conduct and expertise in everything we do.',
  },
  {
    title: 'Trustworthy',
    description:
      'Your financial information is safe with us. We build relationships based on trust and transparency.',
  },
  {
    title: 'Supportive',
    description:
      "We're here to support your journey, providing guidance and assistance whenever you need it.",
  },
  {
    title: 'Growth-Minded',
    description:
      "We help you see beyond the numbers to find opportunities for growth and improvement.",
  },
]

export const howItWorks = [
  {
    step: 1,
    title: 'Initial Consultation',
    description:
      "We start with a conversation to understand your needs, challenges, and goals.",
  },
  {
    step: 2,
    title: 'Document Review',
    description:
      'We review your current financial documents and systems to assess your situation.',
  },
  {
    step: 3,
    title: 'Service Recommendation',
    description:
      'Based on our review, we recommend tailored services that address your specific needs.',
  },
  {
    step: 4,
    title: 'Ongoing Support',
    description:
      "We provide continuous support and regular check-ins to ensure you're always on track.",
  },
]
