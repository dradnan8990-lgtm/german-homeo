/** Builds the dynamic Open Graph / Twitter image for a page (see app/og/route.tsx). */
export function ogImage(title: string, tag?: string) {
  const q = new URLSearchParams({ title });
  if (tag) q.set('tag', tag);
  const url = `/og?${q.toString()}`;
  return { url, width: 1200, height: 630, alt: `${title} – Dr Adnan Ahmad, Prayagraj` };
}

