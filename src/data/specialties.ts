export type SpecialtyIconId =
  | "ClipboardCheck"
  | "RefreshCw"
  | "Monitor"
  | "AlertCircle"
  | "Headphones"
  | "ShieldCheck"
  | "Code2"
  | "Siren"
  | "HeartPulse"
  | "CheckCheck"
  | "BadgeCheck"
  | "BarChart3"
  | "Wallet"
  | "Accessibility";

export type Specialty = {
  name: string;
  description: string;
  icon: SpecialtyIconId;
};

export const specialtyList: Specialty[] = [
  {
    name: "Medical Billing",
    description: "Certified professional medical billers at your service",
    icon: "ClipboardCheck",
  },
  {
    name: "Revenue Cycle",
    description: "End-to-end RCM management, maximize reimbursement",
    icon: "RefreshCw",
  },
  {
    name: "Remote Patient Monitoring",
    description: "Complete medical billing and coding for RPM devices",
    icon: "Monitor",
  },
  {
    name: "Denial Management",
    description: "Prompt denial management and appeal filing",
    icon: "AlertCircle",
  },
  {
    name: "Virtual Medical Assistant",
    description: "24/7 VMA services to support clinical practices",
    icon: "Headphones",
  },
  {
    name: "Insurance Eligibility",
    description: "Thorough insurance eligibility and verification of benefits",
    icon: "ShieldCheck",
  },
  {
    name: "Medical Coding",
    description: "AHIMA & AAPC certified medical coders",
    icon: "Code2",
  },
  {
    name: "Emergency Room Billing",
    description: "Complete ER billing and coding solutions for providers",
    icon: "Siren",
  },
  {
    name: "Chronic Care",
    description: "Medical billing and coding for chronic illnesses",
    icon: "HeartPulse",
  },
  {
    name: "Prior Authorization",
    description: "24-48 hours prior authorization to minimize denials",
    icon: "CheckCheck",
  },
  {
    name: "Medical Credentialing",
    description: "Provider credentialing, enrollment and contracting",
    icon: "BadgeCheck",
  },
  {
    name: "Healthcare Data Analytic",
    description: "AI-driven data analytics & reporting for informed decisions",
    icon: "BarChart3",
  },
  {
    name: "Physician Billing",
    description: "Reduce billing errors and maximize revenue",
    icon: "Wallet",
  },
  {
    name: "Rehab Medical Billing",
    description: "Providing cutting-edge rehab revenue cycle management services",
    icon: "Accessibility",
  },
];

export const specialties: string[] = specialtyList.map((item) => item.name);
