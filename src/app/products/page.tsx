'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Percent, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import {
  CATEGORIES,
  getDiscountPercent,
  PRODUCTS,
  type CategoryId,
} from '@/data/catalog';

const PAGE_SIZE = 40;

function ProductsContent() {
  const searchParams = useSearchParams();
  const paramCat = (searchParams.get('category') as CategoryId) || 'all';
  const paramDiscounted = searchParams.get('discounted') === 'true';
  const paramQuery = searchParams.get('q') || '';
  const validParamCat = CATEGORIES.some((c) => c.id === paramCat)
    ? paramCat
    : 'all';

  const [categoryId, setCategoryId] = useState<CategoryId>(validParamCat);
  const [onlyDiscounted, setOnlyDiscounted] = useState(paramDiscounted);
  const [query, setQuery] = useState(paramQuery);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured',
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setCategoryId(validParamCat);
    setOnlyDiscounted(paramDiscounted);
    setQuery(paramQuery);
    setVisibleCount(PAGE_SIZE);
  }, [validParamCat, paramDiscounted, paramQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      ppe: 0,
      workwear: 0,
      'reflective-lights': 0,
      'fire-safety': 0,
      'measuring-print': 0,
      accessories: 0,
    };
    for (const p of PRODUCTS) {
      for (const cid of p.categoryIds) {
        counts[cid] += 1;
      }
    }
    return counts;
  }, []);

  const discountedCount = useMemo(
    () => PRODUCTS.filter((p) => getDiscountPercent(p) !== null).length,
    [],
  );

  const activeCategory =
    CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (categoryId !== 'all' && !p.categoryIds.includes(categoryId)) return false;
      if (onlyDiscounted && getDiscountPercent(p) === null) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.series.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [categoryId, onlyDiscounted, query, sortBy]);

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const hasActiveFilters =
    categoryId !== 'all' || onlyDiscounted || query.trim().length > 0;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-10">
      <div className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold text-slate-950">
                {activeCategory.id === 'all'
                  ? 'Бүх бүтээгдэхүүн'
                  : activeCategory.name}
              </h1>
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-800">
                {filtered.length}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {activeCategory.description}
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-12 lg:col-span-7">
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Нэр, брэнд, SKU хайх..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3 text-xs outline-none transition-colors focus:border-orange-600 focus:bg-white"
              />
            </div>

            <div className="relative sm:col-span-3">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'featured' | 'price-asc' | 'price-desc',
                  )
                }
                aria-label="Эрэмбэлэх"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-xs font-semibold text-slate-700 outline-none transition-colors focus:border-orange-600 focus:bg-white"
              >
                <option value="featured">Онцлох</option>
                <option value="price-asc">Үнэ: Бага → Их</option>
                <option value="price-desc">Үнэ: Их → Бага</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setOnlyDiscounted((prev) => !prev);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors sm:col-span-3 ${
                onlyDiscounted
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-400 hover:bg-rose-100'
              }`}
            >
              <Percent className="h-3.5 w-3.5" />
              <span>Хямдрал ({discountedCount})</span>
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((cat) => {
            const active = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryId(cat.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-orange-500 hover:bg-orange-50/50 hover:text-slate-950'
                }`}
              >
                <span className="truncate">{cat.shortName}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? 'bg-orange-500 text-white'
                      : 'bg-white text-slate-500'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>
              <strong>{filtered.length}</strong> бүтээгдэхүүн олдлоо
            </span>
            <button
              type="button"
              onClick={() => {
                setCategoryId('all');
                setOnlyDiscounted(false);
                setQuery('');
                setVisibleCount(PAGE_SIZE);
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-orange-700 hover:text-slate-950"
            >
              <X className="h-3 w-3" />
              <span>Шүүлтүүр цэвэрлэх</span>
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white/90 p-10 text-center">
          <p className="text-sm font-bold text-slate-950">
            Хайлтад тохирох бүтээгдэхүүн олдсонгүй
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryId('all');
              setOnlyDiscounted(false);
              setQuery('');
              setVisibleCount(PAGE_SIZE);
            }}
            className="mt-4 cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600"
          >
            Шүүлтүүр цэвэрлэх
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
              >
                Цааш үзэх ({visibleProducts.length} / {filtered.length})
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="cursor-pointer rounded-xl bg-orange-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-orange-700"
              >
                Бүгдийг харуулах ({filtered.length})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1400px] px-4 py-12 text-xs text-slate-500 sm:px-6 lg:px-10">
          Ачаалж байна...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
