// Número de WhatsApp Business de Sucupam (el mismo al que apunta el enlace corto wa.me/message/...).
// Se usa el formato wa.me/<número>?text=... porque los enlaces cortos wa.me/message/ ignoran el
// parámetro ?text y el mensaje llegaba vacío, sin decir qué producto quería la persona.
export const WHATSAPP_NUMBER = "5491160044531";

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
