export type ServiceIconId =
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

export type Service = {
  id: string;
  title: string;
  icon: ServiceIconId;
  summary: string;
};

export const services: Service[] = [
  {
    id: "medical-billing",
    title: "Medical Billing",
    icon: "ClipboardCheck",
    summary: "Certified professional medical billers at your service.",
  },
  {
    id: "revenue-cycle",
    title: "Revenue Cycle",
    icon: "RefreshCw",
    summary: "End-to-end RCM management, maximize reimbursement.",
  },
  {
    id: "remote-patient-monitoring",
    title: "Remote Patient Monitoring",
    icon: "Monitor",
    summary: "Complete medical billing and coding for RPM devices.",
  },
  {
    id: "denial-management",
    title: "Denial Management",
    icon: "AlertCircle",
    summary: "Prompt denial management and appeal filing.",
  },
  {
    id: "virtual-medical-assistant",
    title: "Virtual Medical Assistant",
    icon: "Headphones",
    summary: "24/7 VMA services to support clinical practices.",
  },
  {
    id: "insurance-eligibility",
    title: "Insurance Eligibility",
    icon: "ShieldCheck",
    summary: "Thorough insurance eligibility and verification of benefits.",
  },
  {
    id: "medical-coding",
    title: "Medical Coding",
    icon: "Code2",
    summary: "AHIMA & AAPC certified medical coders.",
  },
  {
    id: "emergency-room-billing",
    title: "Emergency Room Billing",
    icon: "Siren",
    summary: "Complete ER billing and coding solutions for providers.",
  },
  {
    id: "chronic-care",
    title: "Chronic Care",
    icon: "HeartPulse",
    summary: "Medical billing and coding for chronic illnesses.",
  },
  {
    id: "prior-authorization",
    title: "Prior Authorization",
    icon: "CheckCheck",
    summary: "24-48 hours prior authorization to minimize denials.",
  },
  {
    id: "medical-credentialing",
    title: "Medical Credentialing",
    icon: "BadgeCheck",
    summary: "Provider credentialing, enrollment and contracting.",
  },
  {
    id: "healthcare-data-analytic",
    title: "Healthcare Data Analytic",
    icon: "BarChart3",
    summary: "AI-driven data analytics & reporting for informed decisions.",
  },
  {
    id: "physician-billing",
    title: "Physician Billing",
    icon: "Wallet",
    summary: "Reduce billing errors and maximize revenue.",
  },
  {
    id: "rehab-medical-billing",
    title: "Rehab Medical Billing",
    icon: "Accessibility",
    summary: "Providing cutting-edge rehab revenue cycle management services.",
  },
];
