// Official CodeNestLabs contact details (same number used by the floating WhatsApp widget).
export const WHATSAPP_NUMBER = "919014269782";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
