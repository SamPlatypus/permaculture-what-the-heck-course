/** A file from `public/`, resolved against the site's base path. */
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
