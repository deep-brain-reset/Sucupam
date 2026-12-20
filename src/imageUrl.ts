/**
 * Pide a Cloudinary una versión liviana de la foto: formato moderno (WebP/AVIF según el navegador),
 * calidad automática y el ancho que realmente se muestra. Las fotos de otros servidores se devuelven igual.
 */
export function optimizedImage(url: string, width: number): string {
  if (!url || !url.includes("res.cloudinary.com/") || !url.includes("/image/upload/")) return url;
  if (/\/image\/upload\/[^/]*(f_auto|q_auto|w_\d+)/.test(url)) return url;
  return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`);
}
