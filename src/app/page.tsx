import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Facebook,
  MapPin,
  Percent,
  Phone,
  ReceiptText,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { ProductCarouselSection } from '@/components/ProductCarouselSection';
import { BRAND } from '@/data/brand';
import { CATEGORIES, getDiscountPercent, PRODUCTS } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const discountedProducts = PRODUCTS.filter(
    (p) => getDiscountPercent(p) !== null,
  );
  const categoryCards = CATEGORIES.filter((c) => c.id !== 'all');
  const heroShowcase = featuredProducts.slice(0, 4);

  const countByCat = (catId: string) =>
    PRODUCTS.filter((p) => p.categoryIds.includes(catId as never)).length;

  return (
    <div className="mx-auto max-w-[1400px] space-y-10 px-4 py-6 sm:px-6 lg:px-10">
      {/* Enlarged, Vibrant Industrial Safety Hero Banner */}
      <section className="hero-grid-bg relative overflow-hidden rounded-[2rem] border border-slate-800/80 text-white shadow-2xl">
        <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-4 py-1.5 text-xs font-bold text-orange-300 backdrop-blur-xs">
              <ShieldCheck className="h-4 w-4 text-orange-400" />
              <span>ХАБЭА-н хэрэгслийн төрөлжсөн дэлгүүр · Саппоро Гурвалжин-1</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
              Хөдөлмөрийн аюулгүй байдлын{' '}
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                найдвартай хамгаалалт
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Толгой, нүд, амьсгал, гар, хөлийн хамгаалах хэрэгсэл, өвөл зуны ажлын
              хувцас, гал унтраах багаж болон цацруулагч хэрэгслийг QPay & eBarimt
              баримттайгаар захиалаарай.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition-all hover:-translate-y-0.5 hover:from-orange-400 hover:to-amber-400"
              >
                <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?discounted=true"
                className="inline-flex items-center gap-2 rounded-2xl border border-rose-400/45 bg-rose-500/20 px-5 py-3.5 text-sm font-bold text-rose-100 backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-rose-400 hover:bg-rose-500/30"
              >
                <Percent className="h-4 w-4" />
                <span>Хямдралтай ({discountedProducts.length})</span>
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                <span>{PRODUCTS.length} бэлэн бүтээгдэхүүн</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-orange-400" />
                <span>УБ хүргэлт 24–48ц · Орон нутаг</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-orange-400" />
                <span>QPay · eBarimt</span>
              </span>
            </div>
          </div>

          {/* Enlarged 2x2 Product Showcase Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {heroShowcase.map((item) => (
              <Link
                key={item.id}
                href={`/products?category=${item.categoryId}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-orange-400/60 hover:bg-white/[0.14] hover:shadow-xl hover:shadow-orange-500/10"
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm sm:h-28 sm:w-28">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[11px] font-bold uppercase tracking-wide text-orange-400">
                    {item.brand}
                  </div>
                  <div className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-white">
                    {item.name}
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-sm font-extrabold text-amber-300">
                      {formatMNT(item.priceMnt)}
                    </span>
                    {item.originalPriceMnt && (
                      <span className="text-[11px] text-slate-400 line-through">
                        {formatMNT(item.originalPriceMnt)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section with Live Product Counts */}
      <section className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950 sm:text-2xl">
              Ангилал
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Бүх {PRODUCTS.length} ХАБЭА-н бүтээгдэхүүн ангиллаар
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-700 transition-colors hover:bg-orange-600 hover:text-white"
          >
            Бүгдийг үзэх →
          </Link>
        </div>

        <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-orange-500 hover:shadow-md"
            >
              {cat.imageUrl && (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-display text-sm font-bold text-slate-950">
                    {cat.shortName}
                  </h3>
                  <span className="shrink-0 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-orange-700">
                    {countByCat(cat.id)}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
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
          viewAllLabel={`Бүх хямдрал (${discountedProducts.length}) →`}
          products={discountedProducts}
          variant="discounted"
        />
      )}

      {/* Featured & Bestsellers Carousel */}
      <ProductCarouselSection
        title="Онцлох & Эрэлттэй бүтээгдэхүүнүүд"
        subtitle="Хамгийн их захиалагддаг хамгаалах хэрэгсэл болон ажлын хувцас"
        badgeText="Онцлох"
        viewAllHref="/products"
        viewAllLabel={`Бүх ${PRODUCTS.length} бүтээгдэхүүн →`}
        products={featuredProducts}
        variant="featured"
      />

      {/* Why safetyPT + B2B Supply & Showroom Section */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Truck className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-950">
              Хот болон орон нутгийн хүргэлт
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Улаанбаатар хот дотор 24–48 цагт 8,000₮-өөр хүргэнэ. Орон нутгийн
              унаанд найдвартай тавьж өгнө.
            </p>
          </div>

          <div className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Building2 className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-950">
              Байгууллагын бөөний нийлүүлэлт
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Барилга, уул уурхай, үйлдвэрлэлийн байгууллагуудад гэрээ болон
              нэхэмжлэхээр бөөнөөр нийлүүлнэ.
            </p>
          </div>

          <div className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <ReceiptText className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-950">
              QPay төлбөр & eBarimt баримт
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Бүх банкны апп-аар шууд төлөөд хувь хүн болон байгууллагын НӨАТ-тэй
              цахим баримтаа шууд авна.
            </p>
          </div>

          <div className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-950">
              Стандартын шаардлага хангасан
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              ANSI, CE, EN стандартын хамгаалах дуулга, бээлий, нүдний шил, гал
              унтраах багаж баталгаат сонголттой.
            </p>
          </div>
        </div>

        {/* Store Location & Direct Contact Card */}
        <div className="hero-grid-bg flex flex-col justify-between rounded-3xl border border-slate-800/80 p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/40 bg-orange-500/15 px-3 py-1 text-[11px] font-bold text-orange-300">
              <MapPin className="h-3.5 w-3.5" />
              <span>Дэлгүүрийн хаяг & Холбоо барих</span>
            </span>

            <h2 className="mt-4 font-display text-2xl font-bold leading-snug">
              Саппоро Гурвалжин-1 төв, 19-р лангуу
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
              {BRAND.address}
            </p>

            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-200">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-orange-400" />
                <span>{BRAND.workingHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                <a href={`tel:${BRAND.phoneRaw}`} className="font-bold hover:text-orange-300">
                  {BRAND.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-orange-400"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Утсаар холбогдох</span>
            </a>
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-orange-400 hover:bg-white/15"
            >
              <Facebook className="h-3.5 w-3.5 text-orange-300" />
              <span>Facebook чат</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
