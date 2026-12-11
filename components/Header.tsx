'use client';

import Link from 'next/link';
import Image from 'next/image';
import BookButton from '@/components/booking/BookButton';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Phone, Menu, X, MessageCircle, ChevronDown, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedWhatsapp } from '@/lib/clinic';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Diseases',
    href: '/diseases',
    children: [
      { label: 'Hair Fall', href: '/hair-fall-homeopathy-treatment-allahabad' },
      { label: 'Piles', href: '/piles-treatment-homeopathy-allahabad' },
      { label: 'Skin Disease', href: '/skin-disease-eczema-psoriasis-homeopathy-treatment' },
      { label: 'Acne', href: '/acne-homeopathy-treatment' },
      { label: 'Migraine', href: '/migraine-headache-homeopathy-treatment' },
      { label: 'All Health Topics', href: '/diseases' },
    ],
  },
  { label: 'Guides', href: '/guides' },
  { label: 'Videos', href: '/videos' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDiseasesOpen, setMobileDiseasesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setMobileDiseasesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
        setMobileDiseasesOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function isActive(href: string) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  function focusFirstDropdownLink() {
    requestAnimationFrame(() => {
      dropdownRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    });
  }

  const whatsappUrl = waHref(siteConfig.whatsappMessage);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden bg-green-700 px-4 py-1.5 text-xs text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <span className="hidden sm:inline">German Homoeopathic Clinic · Prayagraj (Allahabad)</span>
          <div className="ml-auto flex items-center gap-4">
            <a
              href={whatsappUrl}
              className="flex items-center gap-1 transition-colors hover:text-green-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-green-700"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              {hasVerifiedWhatsapp() ? 'WhatsApp Now' : 'Send Enquiry'}
            </a>
            <a
              href={telHref()}
              className="flex items-center gap-1 transition-colors hover:text-green-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-green-700"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
        >
          <Image
            src="/images/dr-adnan-ahmad-headshot.jpg"
            alt=""
            width={44}
            height={44}
            priority
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-green-600/20 sm:h-11 sm:w-11"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-base font-bold text-gray-900 sm:text-lg">Dr Adnan Ahmad</span>
            <span className="truncate text-xs font-medium text-green-700">{siteConfig.doctorDegree ? `${siteConfig.doctorDegree} · ` : ''}{siteConfig.clinicName}</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            if (link.children) {
              return (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-controls="diseases-menu"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    className={cn(
                      'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2',
                      active || dropdownOpen ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-green-50 hover:text-green-700',
                    )}
                    onClick={() => setDropdownOpen((value) => !value)}
                    onFocus={() => setDropdownOpen(true)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        setDropdownOpen(true);
                        focusFirstDropdownLink();
                      }
                    }}
                  >
                    {link.label}
                    <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', dropdownOpen && 'rotate-180')} aria-hidden="true" />
                  </button>
                  <div
                    id="diseases-menu"
                    role="menu"
                    aria-label="Disease pages"
                    aria-hidden={!dropdownOpen}
                    className={cn(
                      'absolute left-0 top-full w-60 rounded-xl border border-gray-200 bg-white p-2 shadow-xl shadow-gray-900/10 transition-all duration-200',
                      dropdownOpen ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-2 opacity-0',
                    )}
                  >
                    <div className="mb-1 border-b border-gray-100 px-3 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-green-700">Explore conditions</p>
                      <p className="mt-1 text-xs text-gray-500">Personalized homeopathic care</p>
                    </div>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        role="menuitem"
                        tabIndex={dropdownOpen ? 0 : -1}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:text-green-700 focus-visible:outline-none"
                        onClick={() => setDropdownOpen(false)}
                      >
                        {child.label}
                        {child.href === '/diseases' && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2',
                  active ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-green-50 hover:text-green-700',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={whatsappUrl}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <BookButton
            from="header"
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
          >
            Book Consultation
          </BookButton>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
        <a
          href={telHref()}
          aria-label="Call the clinic"
          className="grid h-11 w-11 place-items-center rounded-xl bg-green-50 text-green-700 transition-colors hover:bg-green-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl text-gray-800 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 lg:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-gray-200 bg-white shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                if (link.children) {
                  return (
                    <div key={link.label} className="rounded-xl border border-gray-100 bg-gray-50/70 p-1">
                      <div className="flex items-center gap-1">
                        <Link
                          href={link.href}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'flex-1 rounded-lg px-3 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600',
                            active ? 'text-green-700' : 'text-gray-800',
                          )}
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          aria-label={`${mobileDiseasesOpen ? 'Collapse' : 'Expand'} disease menu`}
                          aria-expanded={mobileDiseasesOpen}
                          aria-controls="mobile-diseases-menu"
                          className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-white hover:text-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                          onClick={() => setMobileDiseasesOpen((value) => !value)}
                        >
                          <ChevronDown className={cn('h-4 w-4 transition-transform', mobileDiseasesOpen && 'rotate-180')} aria-hidden="true" />
                        </button>
                      </div>
                      {mobileDiseasesOpen && (
                        <div id="mobile-diseases-menu" className="border-t border-gray-200 px-2 pb-2 pt-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-white hover:text-green-700 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                              {child.href === '/diseases' && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600',
                      active ? 'bg-green-50 text-green-700' : 'text-gray-700',
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 grid gap-2 border-t border-gray-100 pt-4 sm:grid-cols-2">
              <a
                href={whatsappUrl}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Consultation
              </a>
              <BookButton
                from="mobile_menu"
                className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
                onOpen={() => setMobileOpen(false)}
              >
                Book Consultation
              </BookButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
