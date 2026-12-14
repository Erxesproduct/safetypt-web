'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Percent, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/data/catalog';

interface ProductCarouselSectionProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  viewAllHref: string;
  viewAllLabel: string;
  products: Product[];
  variant: 'featured' | 'discounted';
}

export function ProductCarouselSection({
  title,
  subtitle,
  badgeText,
  viewAllHref,
  viewAllLabel,
  products,
  variant,
}: ProductCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.75, 280);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const isDiscounted = variant === 'discounted';

  return (
    <section
      className={`relative rounded-3xl border p-5 shadow-sm backdrop-blur-sm sm:p-6 ${
        isDiscounted
          ? 'border-rose-200/80 bg-gradient-to-br from-rose-50/90 via-white/95 to-orange-50/60'
          : 'border-white/80 bg-white/88'
      }`}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {badgeText && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                isDiscounted
                  ? 'bg-rose-600 text-white'
                  : 'bg-orange-100 text-orange-800'
              }`}
            >
              {isDiscounted ? (
                <Percent className="h-3 w-3" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="mt-1.5 font-display text-xl font-bold text-slate-950 sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>

        <Link
          href={viewAllHref}
          className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
            isDiscounted
              ? 'border-rose-200 bg-white text-rose-700 hover:border-rose-600 hover:bg-rose-600 hover:text-white'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-900 hover:bg-slate-900 hover:text-white'
          }`}
        >
          {viewAllLabel}
        </Link>
      </div>

      <div className="relative mt-5">
        <button
          type="button"
          onClick={() => scrollByDirection('left')}
          aria-label="Өмнөх бүтээгдэхүүн"
          className={`absolute -left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-white text-slate-800 shadow-md transition-all hover:scale-105 sm:-left-3 ${
            isDiscounted
              ? 'border-rose-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white'
              : 'border-slate-200 hover:border-slate-900 hover:bg-slate-900 hover:text-white'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 py-1"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[210px] shrink-0 snap-start sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByDirection('right')}
          aria-label="Дараагийн бүтээгдэхүүн"
          className={`absolute -right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-white text-slate-800 shadow-md transition-all hover:scale-105 sm:-right-3 ${
            isDiscounted
              ? 'border-rose-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white'
              : 'border-slate-200 hover:border-slate-900 hover:bg-slate-900 hover:text-white'
          }`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
