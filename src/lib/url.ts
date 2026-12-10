// Prefix site-relative paths with the base path, so links keep working when
// the site is served from a sub-folder such as username.github.io/repo/.
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
