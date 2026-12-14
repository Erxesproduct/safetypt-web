import Link from 'next/link';
import { Clock, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <Link href="/" className="inline-flex items-center rounded-xl bg-white px-3.5 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-8 w-auto object-contain"
            />
          </Link>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400">
            {BRAND.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-orange-400 hover:text-white"
            >
              <Facebook className="h-3.5 w-3.5 text-orange-400" />
              <span>Facebook / pronontop</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
            Ангилал
          </h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link href="/products" className="hover:text-orange-400">
                Бүх бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link href="/products?discounted=true" className="hover:text-orange-400">
                Хямдралтай бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link href="/products?category=ppe" className="hover:text-orange-400">
                Хамгаалах хэрэгсэл
              </Link>
            </li>
            <li>
              <Link href="/products?category=workwear" className="hover:text-orange-400">
                Ажлын хувцас
              </Link>
            </li>
            <li>
              <Link href="/products?category=reflective-lights" className="hover:text-orange-400">
                Цацруулагч, тууз, гэрэл
              </Link>
            </li>
            <li>
              <Link href="/products?category=fire-safety" className="hover:text-orange-400">
                Гал унтраах багаж
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
            Холбоо барих
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs text-slate-400">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
              <span>{BRAND.workingHours}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} {BRAND.legalName} · Powered by erxes 3.0 · QPay & eBarimt
      </div>
    </footer>
  );
}
