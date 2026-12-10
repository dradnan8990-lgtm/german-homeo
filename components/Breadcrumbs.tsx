import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SITE_URL } from '@/lib/clinic';
import { BreadcrumbSchema } from '@/components/StructuredData';

export type Crumb = { name: string; path: string };

/**
 * Visible breadcrumb (Home > Section > Page) plus matching BreadcrumbList JSON-LD.
 * Pass the trail without "Home"; the last item is the current page.
 */
export default function Breadcrumbs({ items, width = 'max-w-7xl' }: { items: Crumb[]; width?: string }) {
  const trail: Crumb[] = [{ name: 'Home', path: '/' }, ...items];
  return (
    <>
      <BreadcrumbSchema items={trail.map((c) => ({ name: c.name, url: c.path === '/' ? SITE_URL : `${SITE_URL}${c.path}` }))} />
      <div className="bg-gray-50 border-b border-gray-200">
        <nav aria-label="Breadcrumb" className={`${width} mx-auto px-4 py-3`}>
          <ol className="flex flex-wrap items-center gap-1 text-sm text-gray-600">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1 min-w-0">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  {last ? (
                    <span className="text-gray-900 font-medium line-clamp-1" aria-current="page">{c.name}</span>
                  ) : (
                    <Link href={c.path} className="inline-flex min-h-[24px] items-center hover:text-green-700 hover:underline underline-offset-4">{c.name}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </>
  );
}
