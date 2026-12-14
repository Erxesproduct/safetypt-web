'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Flame,
  HardHat,
  Home,
  Lightbulb,
  Percent,
  Shirt,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр', icon: Home },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

const PRODUCT_SHORTCUTS = [
  { href: '/products?category=ppe', label: 'Хамгаалалт', icon: HardHat },
  { href: '/products?category=workwear', label: 'Ажлын хувцас', icon: Shirt },
  { href: '/products?category=reflective-lights', label: 'Цацруулагч', icon: Lightbulb },
  { href: '/products?category=fire-safety', label: 'Гал унтраах', icon: Flame },
  { href: '/products?discounted=true', label: 'Хямдрал', icon: Percent, highlight: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={BRAND.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav
          className="hidden items-center gap-1.5 xl:flex"
          aria-label="Үндсэн цэс"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span>{link.label}</span>
              </Link>
            );
          })}

          <span className="mx-2 h-5 w-px bg-slate-200" aria-hidden="true" />

          {PRODUCT_SHORTCUTS.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  shortcut.highlight
                    ? 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-400 hover:bg-rose-100'
                    : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-orange-500 hover:bg-orange-50 hover:text-slate-950'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    shortcut.highlight ? 'text-rose-600' : 'text-orange-600'
                  }`}
                />
                <span>{shortcut.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
          aria-label="Сагс нээх"
        >
          <ShoppingBag className="h-4 w-4 text-orange-400" />
          <span>Сагс</span>
          {totalItems > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[11px] font-extrabold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Tablet/mobile compact bar */}
      <nav
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-2 xl:hidden"
        aria-label="Түргэн цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="mx-1 h-4 w-px shrink-0 bg-slate-200" aria-hidden="true" />
        {PRODUCT_SHORTCUTS.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                shortcut.highlight
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              <Icon
                className={`h-3 w-3 ${
                  shortcut.highlight ? 'text-rose-600' : 'text-orange-600'
                }`}
              />
              <span>{shortcut.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
