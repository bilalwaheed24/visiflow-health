export type LegalDoc = {
  id: "privacy" | "terms" | "hipaa";
  title: string;
  updated: string;
  body: string[]; // paragraphs / section blocks, rendered as-is
};

export const legalDocs: Record<LegalDoc["id"], LegalDoc> = {
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    updated: "August 2, 2026",
    body: [
      "Visiflow Health LLC (\"Visiflow.health,\" \"we,\" \"us,\" or \"our\") respects your privacy. This Privacy Policy explains how we collect, use, and protect information submitted through this website (the \"Site\").",
      "1. Information We Collect. When you submit the contact form on this Site, we collect the information you provide: your name, phone number, email address, practice or organization name, specialty, monthly claim volume, subject, and message. We also collect standard technical data such as IP address, browser type, and pages visited via analytics tools described below.",
      "2. Do Not Submit Patient Health Information. This website is a marketing site only. It is not a HIPAA-secure channel. Please do not include any protected health information (PHI) — such as patient names, diagnoses, or medical record numbers — in the contact form or any communication sent through this Site.",
      "3. How We Use Information. We use the information you submit to respond to your inquiry, evaluate your interest in our services, and, if you opt in, to send you SMS updates. We do not sell your personal information.",
      "4. Analytics. We use Google Analytics 4 to understand how visitors use this Site. Analytics is only active when configured and can be controlled via your browser's cookie and tracking settings.",
      "5. Data Sharing. We do not share the information you submit with any third-party CRM, marketing platform, or data broker. Contact form submissions are delivered directly to our internal email inbox via our transactional email provider (Resend) and are not stored in any third-party sales or marketing tool.",
      "6. Data Security. We use reasonable administrative, technical, and physical safeguards designed to protect information submitted through this Site, including encryption in transit (TLS/HTTPS).",
      "7. Data Retention. Contact form submissions are retained only as long as necessary to respond to your inquiry and for legitimate business record-keeping, after which they are deleted.",
      "8. Your Rights. You may request access to, correction of, or deletion of information you submitted to us by emailing support@visiflowhealth.com.",
      "9. Children's Privacy. This Site is intended for business use by healthcare providers and administrators and is not directed to children under 13.",
      "10. Changes to This Policy. We may update this Privacy Policy from time to time. The \"Updated\" date above reflects the most recent revision.",
      "11. Contact Us. Questions about this Privacy Policy can be directed to info@visiflowhealth.com or (888) 555-0142.",
    ],
  },
  terms: {
    id: "terms",
    title: "Terms & Conditions",
    updated: "August 2, 2026",
    body: [
      "These Terms & Conditions (\"Terms\") govern your use of the Visiflow.health website (the \"Site\"), operated by Visiflow Health LLC. By using this Site, you agree to these Terms.",
      "1. Informational Purpose. This Site provides general information about Visiflow Health LLC's medical billing, coding, and revenue cycle management services. Nothing on this Site constitutes a binding service agreement; services are engaged only under a separate signed contract and Business Associate Agreement (BAA).",
      "2. No Patient Data. This Site does not collect, store, or process protected health information (PHI). Do not submit PHI through any form on this Site.",
      "3. Contact Form Use. The contact form is provided for legitimate business inquiries only. You agree not to submit false, misleading, abusive, or automated (bot) submissions, and not to attempt to disrupt or overload the form or any Site functionality.",
      "4. SMS Communications. If you opt in to SMS updates, message frequency varies and message/data rates may apply. Reply HELP to (888) 555-0142 for assistance, or reply STOP to any message to unsubscribe at any time. Opting into SMS is never required to receive a response to your inquiry.",
      "5. Intellectual Property. All content on this Site — including text, graphics, logos, and the Visiflow.health name and marks — is the property of Visiflow Health LLC and may not be copied or reproduced without permission.",
      "6. No Warranty. This Site and its content are provided \"as is\" without warranties of any kind, express or implied, including accuracy, completeness, or fitness for a particular purpose.",
      "7. Limitation of Liability. To the fullest extent permitted by law, Visiflow Health LLC is not liable for any indirect, incidental, or consequential damages arising from your use of this Site.",
      "8. Governing Law. These Terms are governed by the laws of the Commonwealth of Virginia, without regard to conflict-of-law principles.",
      "9. Changes. We may revise these Terms at any time by posting an updated version on this Site.",
      "10. Contact. Questions about these Terms can be directed to info@visiflowhealth.com.",
    ],
  },
  hipaa: {
    id: "hipaa",
    title: "HIPAA Notice",
    updated: "August 2, 2026",
    body: [
      "This HIPAA Notice explains how Visiflow Health LLC approaches the Health Insurance Portability and Accountability Act (HIPAA) in connection with the services we provide to healthcare practices, and clarifies the role of this marketing website.",
      "1. This Website Is Not a PHI Channel. Visiflow.health (this website) is a marketing site. It does not transmit, receive, or store protected health information (PHI), and it is not a secure channel for patient data. Please do not submit PHI through the contact form or any part of this Site.",
      "2. Our Services Do Involve PHI. When you engage Visiflow Health LLC as a billing and revenue cycle management vendor, our work necessarily involves access to PHI (claims, eligibility, and billing records) on your behalf as a Business Associate under HIPAA.",
      "3. Business Associate Agreement (BAA). Before any PHI is exchanged or any claim is touched, Visiflow Health LLC signs a Business Associate Agreement with every client, defining our obligations to safeguard PHI in accordance with the HIPAA Privacy, Security, and Breach Notification Rules.",
      "4. Administrative, Physical, and Technical Safeguards. Our internal systems that process client PHI use encryption in transit and at rest, role-based access control, activity logging and auditing, and require every team member to complete annual HIPAA training.",
      "5. Breach Notification. In the event of a breach involving PHI we handle on a client's behalf, we will notify the affected client without unreasonable delay and in accordance with the HIPAA Breach Notification Rule and our BAA.",
      "6. Your Patients' Rights. Individual patients' HIPAA rights (access, amendment, accounting of disclosures, etc.) are administered by our client, the covered entity, in accordance with their own Notice of Privacy Practices. This website does not accept patient requests directly.",
      "7. Questions. Providers with questions about our HIPAA compliance program or our Business Associate Agreement can contact us at info@visiflowhealth.com or (888) 555-0142.",
    ],
  },
};
