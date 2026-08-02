export type ServiceIconId =
  | "FileText"
  | "RefreshCw"
  | "BadgeCheck"
  | "ShieldCheck"
  | "Wallet"
  | "AlertCircle"
  | "ClipboardCheck"
  | "Stethoscope";

export type Service = {
  id: string;
  title: string;
  icon: ServiceIconId;
  summary: string;
};

export const services: Service[] = [
  {
    id: "medical-billing-coding",
    title: "Medical Billing & Coding",
    icon: "FileText",
    summary:
      "Medical billing and coding is complex and time-consuming. Our certified coders handle ICD-10, CPT, and HCPCS coding with precision — reducing errors, accelerating reimbursements, and strengthening the financial health of your practice.",
  },
  {
    id: "revenue-cycle-management",
    title: "Revenue Cycle Management",
    icon: "RefreshCw",
    summary:
      "Revenue cycle management is the backbone of a profitable practice. Visiflow.health manages your entire cycle — from patient registration to final payment posting — so you capture every dollar you've earned.",
  },
  {
    id: "credentialing-services",
    title: "Credentialing Services",
    icon: "BadgeCheck",
    summary:
      "Provider credentialing and payer enrollment done right the first time. We manage CAQH, re-credentialing, and contract negotiations so you can start seeing insured patients sooner.",
  },
  {
    id: "eligibility-verification",
    title: "Eligibility Verification",
    icon: "ShieldCheck",
    summary:
      "Eligibility and benefit verification protects your revenue before the visit happens. We confirm coverage, copays, and deductibles in advance — cutting denied and delayed claims dramatically.",
  },
  {
    id: "accounts-receivable",
    title: "Accounts Receivable",
    icon: "Wallet",
    summary:
      "Aging AR quietly drains practice cash flow. Our AR specialists relentlessly follow up on unpaid claims, resolve aged balances, and keep your days-in-AR consistently low.",
  },
  {
    id: "denial-management",
    title: "Denial Management",
    icon: "AlertCircle",
    summary:
      "Every denied claim is recoverable revenue. We identify root causes, appeal aggressively, and fix upstream workflow gaps so the same denial never happens twice.",
  },
  {
    id: "prior-authorization",
    title: "Prior Authorization",
    icon: "ClipboardCheck",
    summary:
      "Prior authorization delays hurt patients and payments alike. We handle submissions, payer follow-up, and approvals so treatment starts on time and claims aren't rejected.",
  },
  {
    id: "virtual-medical-scribe",
    title: "Virtual Medical Scribe",
    icon: "Stethoscope",
    summary:
      "As care shifts to telehealth, accurate documentation matters more than ever. Our HIPAA-trained virtual scribes document encounters in real time so you can look at the patient, not the screen.",
  },
];
