import {
  AlertTriangle,
  Accessibility,
  ArrowLeftRight,
  ArrowRight,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  ClipboardList,
  Code2,
  Compass,
  Contact,
  Cpu,
  FileCheck,
  FileText,
  FlaskConical,
  GraduationCap,
  Grid3x3,
  Handshake,
  Headphones,
  Heart,
  HelpCircle,
  Home,
  Hospital,
  Info,
  KeyRound,
  Landmark,
  ListChecks,
  Lock,
  Map,
  MapPin,
  MessageCircle,
  MessageSquare,
  Network,
  Newspaper,
  Package,
  Phone,
  Pill,
  Plug,
  Receipt,
  Route,
  Scale,
  Search,
  Shield,
  Stethoscope,
  Target,
  User,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type MenuLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type MenuItem = {
  label: string;
  cta: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  columns: readonly (readonly MenuLink[])[];
};

const l = (label: string, icon: LucideIcon, href: string): MenuLink => ({
  label,
  icon,
  href,
});

export const MENU: readonly MenuItem[] = [
  {
    label: "Explore Care",
    cta: "Explore how it works",
    ctaHref: "/how-it-works",
    image: "/navbar/1.jpg",
    imageAlt: "Two women talking in a bright consultation room",
    columns: [
      [
        l("Understand your options", Info, "/explore-care"),
        l("How Zoiko Access works", BookOpen, "/how-it-works"),
        l("Explore healthcare", Heart, "/healthcare-services"),
        l("Care pathways", Map, "/care-pathways"),
      ],
      [
        l("Find services", Search, "/healthcare-services"),
        l("Find care", Heart, "/find-care"),
        l("Healthcare professionals", BookOpen, "/healthcare-professionals"),
        l("Locations and availability", MapPin, "/locations-availability"),
      ],
      [
        l("Next steps", ClipboardList, "/referrals-next-steps"),
        l("Book or request care", CalendarDays, "/request-appointment"),
        l("How referrals work", FileText, "/how-referrals-work"),
        l("Talk to support", MessageCircle, "/talk-to-support"),
      ],
    ],
  },
  {
    label: "Patients",
    cta: "How patient access works",
    ctaHref: "/for-patients",
    image: "/navbar/2.jpg",
    imageAlt: "Doctor holding a clipboard speaking with a patient",
    columns: [
      [
        l("Start here", Compass, "/for-patients"),
        l("For patients", User, "/for-patients"),
        l("For caregivers", Heart, "/for-caregivers"),
        l("Create a patient account", UserPlus, "/create-patient-account"),
      ],
      [
        l("Manage your journey", Route, "/manage-your-journey"),
        l("Appointments & requests", CalendarDays, "/appointments-requests"),
        l("Referrals & next steps", ArrowRight, "/referrals-next-steps"),
        l("Messages & notifications", Bell, "/patients-messages"),
      ],
      [
        l("Your information", Contact, "/our-information"),
        l("Privacy & permissions", Lock, "/privacy-permissions"),
        l("Health information", FileText, "/health-information-access"),
        l("Accessible help", Accessibility, "/accessible-help"),
      ],
    ],
  },
  {
    label: "Clinicians",
    cta: "Explore clinicians",
    ctaHref: "/for-clinicians",
    image: "/navbar/3.jpg",
    imageAlt: "Two colleagues talking in a clinic waiting area",
    columns: [
      [
        l("Clinical coordination", Network, "/clinical-coordination"),
        l("For clinicians", Stethoscope, "/for-clinicians"),
        l("Referral coordination", ArrowRight, "/referral-coordination"),
        l("Care transitions", ArrowLeftRight, "/care-transitions"),
      ],
      [
        l("Clinical workflows", Network, "/clinical-workflows"),
        l("Tasks & worklists", ListChecks, "/task-worklist-experience"),
        l("Results & review", BarChart3, "/clinicians-results-handoffs"),
        l("Secure communication", MessageSquare, "/secure-communication"),
      ],
      [
        l("Participation", Users, "/professional-onboarding"),
        l("Professional", Briefcase, "/professional-onboarding"),
        l("Clinical responsibility", Shield, "/clinical-responsibility"),
        l("Contact our clinical team", Phone, "/clinical-partnerships-contact"),
      ],
    ],
  },
  {
    label: "Hospitals & Clinics",
    cta: "Explore hospital & clinic solutions",
    ctaHref: "/hospitals-clinics",
    image: "/navbar/4.jpg",
    imageAlt: "Doctor speaking with a nurse in a hospital corridor",
    columns: [
      [
        l("Provider institutions", Hospital, "/hospitals-clinics"),
        l("Hospitals & clinics", Hospital, "/hospitals-clinics"),
        l("Private practices", Stethoscope, "/private-practices"),
        l("Outpatient services", User, "/outpatient-specialist-services"),
      ],
      [
        l("Care operations", ClipboardList, "/care-operations"),
        l("Scheduling", CalendarDays, "/scheduling-patient-access"),
        l("Referral intake & routing", ArrowRight, "/referral-intake-routing"),
        l("Discharge & transitions", ArrowLeftRight, "/discharge-transition-support"),
      ],
      [
        l("Technology & adoption", Cpu, "/clinics-technology-adoption"),
        l("EHR interoperability", Network, "/ehr-interoperability"),
        l("Enterprise onboarding", Briefcase, "/enterprise-onboarding"),
        l(
          "Speak with our institutional team",
          MessageCircle,
          "/institutional-team",
        ),
      ],
    ],
  },
  {
    label: "Labs & Pharmacies",
    cta: "Explore diagnostics & pharmacy",
    ctaHref: "/labs-pharmacies",
    image: "/navbar/5.jpg",
    imageAlt: "Two laboratory scientists working with a microscope",
    columns: [
      [
        l("Diagnostics", Stethoscope, "/diagnostics-coordination"),
        l("For laboratories", FlaskConical, "/for-laboratories"),
        l("Imaging & radiology", Grid3x3, "/lab-imaging-integration"),
        l("Diagnostics coordination", Network, "/diagnostics-coordination"),
      ],
      [
        l("Pharmacy services", Pill, "/for-pharmacies"),
        l("For pharmacies", Pill, "/for-pharmacies"),
        l("Prescription routing", FileText, "/prescription-routing"),
        l("Fulfillment & availability", Package, "/fulfillment-availability"),
      ],
      [
        l("Partner connectivity", Network, "/lab-imaging-integration"),
        l("Lab & imaging integration", Plug, "/lab-imaging-integration"),
        l("Pharmacy partnerships", Handshake, "/pharmacy-partnership"),
        l("Safety & escalation", AlertTriangle, "/safety-escalation"),
      ],
    ],
  },
  {
    label: "Payers & Insurers",
    cta: "Explore payer solutions",
    ctaHref: "/payers-insurers",
    image: "/navbar/6.jpg",
    imageAlt: "Clinic staff meeting with patients in a consulting room",
    columns: [
      [
        l("Coverage & access", Shield, "/coverage-access"),
        l("For payers & insurers", Wallet, "/payers-insurers"),
        l("Eligibility & benefits", Contact, "/eligibility-benefits"),
        l("Prior authorization", FileCheck, "/prior-authorizations"),
      ],
      [
        l("Claims & governance", Scale, "/claims-governance"),
        l("Claims & remittance", Receipt, "/claims-remittance"),
        l("Member access", KeyRound, "/member-access"),
        l("Payer integration", Plug, "/payer-integrations-governance"),
      ],
      [
        l("Become a partner", Handshake, "/become-partner"),
        l("Talk to our payer team", MessageCircle, "/payer-solutions-team"),
        l("Implementation approach", Network, "/implementation-approach"),
      ],
    ],
  },
  {
    label: "Organizations",
    cta: "Explore organization solutions",
    ctaHref: "/institutional-team",
    image: "/navbar/7.jpg",
    imageAlt: "Woman seated across a table meeting with two colleagues",
    columns: [
      [
        l(
          "Workplace & community",
          Building2,
          "/organizations-care-programs-population",
        ),
        l(
          "Employers & occupational health",
          Briefcase,
          "/employers-occupational-health",
        ),
        l("Community & home care", Home, "/community-home-care"),
        l("Nonprofits & NGOs", Heart, "/nonprofits-ngos"),
      ],
      [
        l(
          "Public systems",
          Landmark,
          "/organizations-government-public-health",
        ),
        l(
          "Government & public health",
          Landmark,
          "/organizations-government-public-health",
        ),
        l(
          "Health systems & regional networks",
          Hospital,
          "/organizations-health-systems-regional-networks",
        ),
        l(
          "Care programs & policy",
          ClipboardList,
          "/organizations-care-programs-population",
        ),
      ],
      [
        l(
          "Research & programs",
          FlaskConical,
          "/organizations-program-implementation",
        ),
        l(
          "Research institutions",
          GraduationCap,
          "/organizations-research-institutions",
        ),
        l(
          "Program implementation",
          Network,
          "/organizations-program-implementation",
        ),
        l("Discuss a program", MessageCircle, "/institutional-team"),
      ],
    ],
  },
  {
    label: "Partners & Developers",
    cta: "Explore integration partnerships",
    ctaHref: "/become-partner",
    image: "/navbar/8.jpg",
    imageAlt: "Two smiling colleagues reviewing a tablet together",
    columns: [
      [
        l("Partner ecosystem", Network, "/partners-group-partner-ecosystem"),
        l("Technology partners", Cpu, "/technology-partners"),
        l("Health system vendors", Hospital, "/partners-health-system-vendors"),
        l("System integrators", Plug, "/partners-system-integrators"),
      ],
      [
        l("Build & connect", Code2, "/ehr-interoperability"),
        l("API & interoperability", Code2, "/api-interoperability"),
        l("SDKs, webhooks & events", Network, "/partners-sdks-webhooks-events"),
        l("Integration security", Shield, "/partners-integration-security"),
      ],
      [
        l("Partner onboarding", UserPlus, "/become-partner"),
        l("Certification framework", Award, "/partners-certification-framework"),
        l("Developer documentation", BookOpen, "/partners-developer-documentation"),
        l("Become a partner", Handshake, "/become-partner"),
      ],
    ],
  },
  {
    label: "Resources",
    cta: "Visit the Resource Center",
    ctaHref: "/explore-care",
    image: "/navbar/9.jpg",
    imageAlt: "Two women talking in a bright room",
    columns: [
      [
        l("Get answers", HelpCircle, "/talk-to-support"),
        l("Help center", Headphones, "/help-center"),
        l(
          "Frequently asked questions",
          HelpCircle,
          "/resources-frequently-asked-questions",
        ),
        l(
          "Healthcare navigation guide",
          Compass,
          "/navigation-guide",
        ),
      ],
      [
        l("Safety & rights", Shield, "/resources-safety-and-emergencies"),
        l(
          "Safety and emergency",
          AlertTriangle,
          "/resources-safety-and-emergencies",
        ),
        l("Accessibility", Accessibility, "/resources-accessibility"),
        l(
          "Privacy and your information",
          Lock,
          "/resources-privacy-and-your-information",
        ),
      ],
      [
        l("Keep informed", Bell, "/resources-news-and-insights"),
        l("News and insights", Newspaper, "/resources-news-and-insights"),
        l("Contact support", Headphones, "/talk-to-support"),
      ],
    ],
  },
  {
    label: "Company",
    cta: "Meet Zoiko Access",
    ctaHref: "/about-us",
    image: "/navbar/10.jpg",
    imageAlt: "Three doctors talking in front of a concrete wall",
    columns: [
      [
        l("Our company", Building2, "/about-us"),
        l("Company overview", FileText, "/organisation-overview"),
        l("Mission & approach", Target, "/about-us"),
        l("Leadership & governance", Users, "/about-us"),
      ],
      [
        l("Trust & engagement", Shield, "/privacy-permissions"),
        l("Privacy & trust center", Lock, "/privacy-permissions"),
        l(
          "Clinical responsibility",
          Stethoscope,
          "/clinical-responsibility",
        ),
        l("Contact us", Phone, "/talk-to-support"),
      ],
      [
        l("Connect with us", MessageCircle, "/talk-to-support"),
        l("Careers", Briefcase, "/careers"),
        l("Media & press", Newspaper, "/resources-news-and-insights"),
        l("Legal notices", Scale, "/legal-notices"),
      ],
    ],
  },
] as const;
