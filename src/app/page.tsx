import Link from 'next/link';
import { ArrowRight, Percent, ShieldCheck } from 'lucide-react';
import { ProductCarouselSection } from '@/components/ProductCarouselSection';
import { CATEGORIES, getDiscountPercent, PRODUCTS } from '@/data/catalog';

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 15);
  const discountedProducts = PRODUCTS.filter(
    (p) => getDiscountPercent(p) !== null,
  );
  const categoryCards = CATEGORIES.filter((c) => c.id !== 'all');
  const heroShowcase = featuredProducts.slice(0, 4);

  return (
    <div className="mx-auto max-w-[1400px] space-y-10 px-4 py-6 sm:px-6 lg:px-10">
      {/* Clean Modern Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-lg">
        <div className="grid items-center gap-6 p-6 sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-[11px] font-bold text-orange-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>ХАБЭА-н хэрэгслийн төрөлжсөн дэлгүүр · Саппоро Гурвалжин-1</span>
            </div>

            <h1 className="mt-3.5 font-display text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
              Хөдөлмөрийн аюулгүй байдлын{' '}
              <span className="text-orange-400">найдвартай хамгаалалт</span>
            </h1>

            <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Толгой, нүд, амьсгал, гар, хөлийн хамгаалах хэрэгсэл, өвөл зуны ажлын
              хувцас, гал унтраах багаж болон цацруулагч хэрэгслийг QPay & eBarimt
              баримттайгаар захиалаарай.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-orange-400"
              >
                <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?discounted=true"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-200 transition-colors hover:border-rose-400 hover:bg-rose-500/25"
              >
                <Percent className="h-3.5 w-3.5" />
                <span>Хямдралтай ({discountedProducts.length})</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
            {heroShowcase.map((item) => (
              <Link
                key={item.id}
                href={`/products?category=${item.categoryId}`}
                className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-2.5 transition-all hover:border-orange-400/50 hover:bg-white/10"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[10px] font-bold uppercase text-orange-400">
                    {item.brand}
                  </div>
                  <div className="line-clamp-2 text-[11px] font-semibold leading-snug text-white">
                    {item.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Categories Row */}
      <section>
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-slate-950">
            Ангилал
          </h2>
          <Link
            href="/products"
            className="text-xs font-bold text-orange-700 hover:text-slate-950"
          >
            Бүгдийг үзэх →
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:shadow-sm"
            >
              {cat.imageUrl && (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
              )}
              <div className="min-w-0">
                <h3 className="truncate font-display text-xs font-bold text-slate-950">
                  {cat.shortName}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Discounted Products Carousel */}
      {discountedProducts.length > 0 && (
        <ProductCarouselSection
          title="Хямдралтай бүтээгдэхүүнүүд"
          subtitle="Онцгой хямдралтай бэлэн ХАБЭА-н хэрэгсэл"
          badgeText="Хямдрал"
          viewAllHref="/products?discounted=true"
          viewAllLabel="Бүх хямдрал →"
          products={discountedProducts}
          variant="discounted"
        />
      )}

      {/* Featured Products Carousel */}
      <ProductCarouselSection
        title="Онцлох бүтээгдэхүүнүүд"
        subtitle="Хамгийн эрэлттэй хамгаалах хэрэгсэл болон ажлын хувцас"
        badgeText="Онцлох"
        viewAllHref="/products"
        viewAllLabel={`Бүх ${PRODUCTS.length} бүтээгдэхүүн →`}
        products={featuredProducts}
        variant="featured"
      />
    </div>
  );
}
