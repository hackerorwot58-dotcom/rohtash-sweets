export function getPublicImageUrl(path) {
  if (typeof path !== 'string' || !path.startsWith('/images/')) return path;
  return `${import.meta.env.BASE_URL}${path.slice(1)}`;
}
