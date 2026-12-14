'use client';

import { Eye, Plus } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getDiscountPercent, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setSelectedProduct } = useStore();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:shadow-md">
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative flex h-36 cursor-pointer items-center justify-center overflow-hidden bg-slate-50/70 p-3"
      >
        <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap gap-1">
          {discount ? (
            <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
              -{discount}%
            </span>
          ) : (
            <span className="rounded-full bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-white">
              {product.badge}
            </span>
          )}
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full max-h-28 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedProduct(product);
          }}
          className="absolute bottom-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/95 text-slate-700 opacity-0 shadow-xs transition-opacity group-hover:opacity-100 hover:bg-slate-900 hover:text-white"
          aria-label="Дэлгэрэнгүй харах"
        >
          <Eye className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="truncate text-[11px] font-semibold text-orange-700">
          {product.brand}
        </div>

        <h3
          onClick={() => setSelectedProduct(product)}
          className="mt-1 line-clamp-2 cursor-pointer font-display text-xs font-bold leading-snug text-slate-900 transition-colors hover:text-orange-700"
        >
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div>
            <div className="font-display text-sm font-extrabold text-slate-950">
              {formatMNT(product.priceMnt)}
            </div>
            {product.originalPriceMnt && (
              <div className="text-[11px] text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-orange-600"
          >
            <Plus className="h-3 w-3" />
            <span>Сагслах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
