export const WHATSAPP_NUMBER = "6285158781399";
export const CONTACT_EMAIL = "wridho246@gmail.com";

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
