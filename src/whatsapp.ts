// Número de WhatsApp Business de Sucupam (el mismo al que apunta el enlace corto wa.me/message/...).
// Se usa el formato wa.me/<número>?text=... porque los enlaces cortos wa.me/message/ ignoran el
// parámetro ?text y el mensaje llegaba vacío, sin decir qué producto quería la persona.
export const WHATSAPP_NUMBER = "5491160044531";

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Mensaje armado para consultar por un producto o una colección: deja huecos para cantidad y fecha. */
export function productInquiryText(name: string, url: string): string {
  // Los nombres de producto están en mayúsculas en el catálogo; en el mensaje se leen mejor normales.
  const label = name === name.toUpperCase() ? name.charAt(0) + name.slice(1).toLowerCase() : name;
  return `Hola Sucupam! Vi "${label}" en la web (${url}). Quisiera consultar presupuesto. Necesitaría aproximadamente ___ unidades para el día ___.`;
}
