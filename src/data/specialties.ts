export type SpecialtyIconId =
  | "Brain"
  | "Filter"
  | "Radiation"
  | "Bone"
  | "HeartPulse"
  | "Apple"
  | "Smile"
  | "Droplet"
  | "Sun"
  | "Baby"
  | "Ribbon"
  | "Bandage"
  | "Flower"
  | "Ear";

export type Specialty = {
  name: string;
  icon: SpecialtyIconId;
};

export const specialtyList: Specialty[] = [
  { name: "Mental Health Billing", icon: "Brain" },
  { name: "Nephrology Billing", icon: "Filter" },
  { name: "Radiology Billing", icon: "Radiation" },
  { name: "Orthopedic Billing", icon: "Bone" },
  { name: "Cardiology Billing", icon: "HeartPulse" },
  { name: "Dietitian Billing", icon: "Apple" },
  { name: "Dental Billing", icon: "Smile" },
  { name: "Urology Billing", icon: "Droplet" },
  { name: "Dermatology Billing", icon: "Sun" },
  { name: "Pediatric Billing", icon: "Baby" },
  { name: "Oncology Billing", icon: "Ribbon" },
  { name: "Wound Care Billing", icon: "Bandage" },
  { name: "Allergy Billing", icon: "Flower" },
  { name: "ENT Billing", icon: "Ear" },
];

export const specialties: string[] = specialtyList.map((item) => item.name);
