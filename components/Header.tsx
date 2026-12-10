'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone, PhoneCall, Languages, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { telHref, waHref, hasVerifiedPhone, hasVerifiedWhatsapp } from '@/lib/clinic';
import { useLocale } from '@/lib/i18n/client';
import { switchPath } from '@/lib/i18n/config';
import { buttonVariants } from '@/components/ds/Button';
import { cn } from '@/lib/utils';

const healthLinks = [
  { en: 'Hair fall', hi: 'बाल झड़ना', href: '/hair-fall-homeopathy-treatment-allahabad' },
  { en: 'Piles', hi: 'बवासीर', href: '/piles-treatment-homeopathy-allahabad' },
  { en: 'Skin problems', hi: 'त्वचा रोग', href: '/skin-disease-eczema-psoriasis-homeopathy-treatment' },
  { en: 'Acne', hi: 'मुँहासे', href: '/acne-homeopathy-treatment' },
  { en: 'Migraine', hi: 'माइग्रेन', href: '/migraine-headache-homeopathy-treatment' },
];

function openCallback() {
  window.dispatchEvent(new CustomEvent('open-enquiry-slider'));
}

/**
 * Site header. The "Health topics" menu uses the disclosure pattern (button + list of links),
 * which works with keyboard, touch and screen readers. Esc closes menus and returns focus.
 */
export default function Header() {
  const { t, locale, pathname } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const topicsRef = useRef<HTMLDivElement>(null);
  const topicsBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const homeHref = locale === 'hi' ? '/hi' : '/';
  const otherLocale = locale === 'hi' ? 'en' : 'hi';

  const nav = [
    { label: t.nav.about, href: '/about' },
    { label: t.nav.consult, href: '/consultation' },
    { label: t.nav.videos, href: '/videos' },
    { label: t.nav.blog, href: '/blog' },
    { label: t.nav.contact, href: '/contact' },
  ];

  useEffect(() => {
    setMobileOpen(false);
    setTopicsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (topicsOpen) {
        setTopicsOpen(false);
        topicsBtnRef.current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    function onClick(e: MouseEvent) {
      if (topicsOpen && topicsRef.current && !topicsRef.current.contains(e.target as Node)) setTopicsOpen(false);
    }
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [topicsOpen, mobileOpen]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const linkClass = (active: boolean) =>
    cn(
      'inline-flex min-h-[44px] items-center rounded-lg px-3 text-[0.95rem] font-medium transition-colors',
      active ? 'text-green-800 underline decoration-2 underline-offset-[10px]' : 'text-navy-700 hover:bg-navy-50 hover:text-navy-950',
    );

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[4.5rem]">
        <Link href={homeHref} className="flex min-w-0 items-center gap-3 rounded-lg" aria-label={`${siteConfig.name}, ${siteConfig.clinicName}: ${t.nav.home}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/dr-adnan-ahmad-avatar-96.webp" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-green-100" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-[1.05rem] font-bold text-navy-950">Dr Adnan Ahmad</span>
            <span className="hidden truncate text-[0.8rem] font-medium text-green-800 sm:block">{siteConfig.clinicName}</span>
            <span className="truncate text-xs font-medium text-green-800 sm:hidden">{locale === 'hi' ? 'होम्योपैथिक डॉक्टर' : 'Homeopathic doctor'}</span>
          </span>
        </Link>

        <nav aria-label={t.nav.primary} className="hidden items-center gap-0.5 xl:flex">
          <div ref={topicsRef} className="relative">
            <button
              ref={topicsBtnRef}
              type="button"
              aria-expanded={topicsOpen}
              aria-controls="topics-menu"
              onClick={() => setTopicsOpen((v) => !v)}
              className={cn(linkClass(isActive('/diseases')), 'gap-1')}
            >
              {t.nav.health}
              <ChevronDown aria-hidden="true" className={cn('h-4 w-4 transition-transform', topicsOpen && 'rotate-180')} />
            </button>
            <div id="topics-menu" hidden={!topicsOpen} className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-navy-100 bg-white p-2 shadow-raised">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy-600">{t.nav.healthMenuTitle}</p>
              <ul>
                {healthLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-[44px] items-center rounded-lg px-3 text-[0.95rem] text-navy-800 hover:bg-green-50 hover:text-green-800">
                      {locale === 'hi' ? l.hi : l.en}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-navy-100 pt-1">
                  <Link href="/diseases" className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-[0.95rem] font-semibold text-green-800 hover:bg-green-50">
                    {t.nav.allTopics} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined} className={linkClass(isActive(l.href))}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchPath(pathname, otherLocale)}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={t.meta.switchToLabel}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 md:inline-flex text-sm font-semibold text-navy-700 hover:bg-navy-50 hover:text-navy-950"
          >
            <Languages aria-hidden="true" className="h-4 w-4" />
            <span>{t.meta.switchTo}</span>
          </Link>
          {/* Phones: one clear Call button next to the menu (header kept to logo + call + menu). */}
          {hasVerifiedPhone() && (
            <a href={telHref()} aria-label={`${locale === 'hi' ? 'कॉल करें' : 'Call'} ${siteConfig.phone}`} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-green-700 px-4 text-sm font-bold text-white shadow-sm hover:bg-green-800 md:hidden">
              <Phone aria-hidden="true" className="h-4 w-4" /> {locale === 'hi' ? 'कॉल' : 'Call'}
            </a>
          )}
          <div className="hidden items-center gap-2 md:flex">
            {hasVerifiedPhone() && (
              <a href={telHref()} className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                <Phone aria-hidden="true" /> {siteConfig.phone}
              </a>
            )}
            <button type="button" onClick={openCallback} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'hidden lg:inline-flex')}>
              <PhoneCall aria-hidden="true" /> {t.cta.callbackShort}
            </button>
            <Link href="/consultation" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              {t.cta.book}
            </Link>
          </div>
          <button
            ref={menuBtnRef}
            type="button"
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'text-navy-900 xl:hidden')}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X aria-hidden="true" className="!h-6 !w-6" /> : <Menu aria-hidden="true" className="!h-6 !w-6" />}
          </button>
        </div>
      </div>

      <div id="mobile-navigation" hidden={!mobileOpen} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-navy-100 bg-white xl:hidden">
        <nav aria-label={t.nav.primary} className="mx-auto max-w-7xl px-4 pb-6 pt-3 sm:px-6">
          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy-600">{t.nav.health}</p>
          <ul className="grid grid-cols-2 gap-1">
            {healthLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-[44px] items-center rounded-lg px-3 text-[0.95rem] text-navy-800 hover:bg-green-50">
                  {locale === 'hi' ? l.hi : l.en}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/diseases" className="flex min-h-[44px] items-center gap-1 rounded-lg px-3 text-[0.95rem] font-semibold text-green-800 hover:bg-green-50">
                {t.nav.allTopics} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </li>
          </ul>
          <ul className="mt-3 border-t border-navy-100 pt-3">
            <li><Link href={homeHref} aria-current={pathname === homeHref ? 'page' : undefined} className="flex min-h-[48px] items-center rounded-lg px-3 text-base font-medium text-navy-900 hover:bg-navy-50">{t.nav.home}</Link></li>
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? 'page' : undefined} className={cn('flex min-h-[48px] items-center rounded-lg px-3 text-base font-medium hover:bg-navy-50', isActive(l.href) ? 'text-green-800' : 'text-navy-900')}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 border-t border-navy-100 pt-4 sm:grid-cols-2">
            <Link href="/consultation" className={buttonVariants({ variant: 'primary', size: 'md', block: true })}>{t.cta.book}</Link>
            {hasVerifiedWhatsapp() && (
              <a href={waHref(siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'whatsapp', size: 'md', block: true })}>
                <MessageCircle aria-hidden="true" /> {t.cta.whatsapp}
              </a>
            )}
            <button type="button" onClick={() => { setMobileOpen(false); openCallback(); }} className={buttonVariants({ variant: 'outline', size: 'md', block: true })}>
              <PhoneCall aria-hidden="true" /> {t.cta.callback}
            </button>
            <Link href={switchPath(pathname, otherLocale)} hrefLang={otherLocale} lang={otherLocale} className={buttonVariants({ variant: 'ghost', size: 'md', block: true })}>
              <Languages aria-hidden="true" /> {t.meta.switchToLabel}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
