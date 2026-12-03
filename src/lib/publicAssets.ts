/**
 * Build a root-absolute URL for files in /public.
 * Required so assets work on nested routes (e.g. /about-us/who-we-are).
 */
export function publicAsset(path: string): string {
  const normalized = path.replace(/^\/+/, '');
  return `/${normalized.split('/').map(encodeURIComponent).join('/')}`;
}

export const logos = {
  default: publicAsset('Ngo Images/Logo demo.webp'),
  white: publicAsset('Ngo Images/White.webp'),
  fallback: publicAsset('Ngo Images/Logo.webp'),
};
