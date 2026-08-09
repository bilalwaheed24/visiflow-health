import { WhatsAppIcon } from "@/components/shared/social-icons";
import { site } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${site.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-[84px] right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_14px_rgba(16,24,40,0.25)] transition-transform hover:scale-105 md:bottom-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
