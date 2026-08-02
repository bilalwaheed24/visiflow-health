// PLACEHOLDER CONTENT — these testimonials were written for layout purposes only.
// The FTC's Rule on Consumer Reviews and Testimonials prohibits publishing fabricated
// customer reviews. Replace every entry below with a real, documented client quote
// (obtained with written permission) before this site goes live, or remove the
// testimonials section entirely until real ones are available.
export type Testimonial = {
  name: string;
  role: string;
  location: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Dr. Simon Whitaker, MD",
    role: "Internal Medicine",
    location: "Richmond, VA",
    quote:
      "Our denial rate dropped from 14% to under 4% in the first quarter with Visiflow. For the first time in years I'm not spending my evenings fixing claims.",
  },
  {
    name: "Atika Rahman",
    role: "Practice Manager, Multi-Specialty Clinic",
    location: "Alexandria, VA",
    quote:
      "The credentialing team got two new providers enrolled weeks faster than our previous vendor. Communication is fast and they never leave us guessing.",
  },
  {
    name: "Angela Foster",
    role: "Billing Director, Behavioral Health Group",
    location: "Charlotte, NC",
    quote:
      "Our AR over 90 days used to be a running joke in the office. Visiflow cleared most of it within four months and built a process so it doesn't come back.",
  },
  {
    name: "Dr. Muhammad Farooq, MD",
    role: "Cardiology",
    location: "Fairfax, VA",
    quote:
      "What sold me was the transparency. I get a clear monthly report and a real person on the phone who knows my practice by name.",
  },
  {
    name: "Sarah Mitchell, RN, BSN",
    role: "Clinic Owner, Urgent Care",
    location: "Norfolk, VA",
    quote:
      "Onboarding took a week and we didn't miss a single billing cycle. Collections were up roughly 28% by month three.",
  },
  {
    name: "Dr. James Callahan, DPT",
    role: "Physical Therapy",
    location: "Arlington, VA",
    quote:
      "The prior authorization support alone paid for itself. Patients start treatment on time and we stopped eating rejected claims.",
  },
];
