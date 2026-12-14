import {
  CheckCircle2,
  Clock,
  CreditCard,
  Facebook,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-10 sm:px-6 lg:px-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <span className="rounded-full bg-orange-100 px-3 py-1 text-[11px] font-bold text-orange-800">
          {BRAND.domain}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-slate-950">
          {BRAND.name} — {BRAND.tagline}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {BRAND.description}
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {BRAND.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
            <Truck className="h-4 w-4 text-orange-600" />
            <span>Хүргэлтийн нөхцөл</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.deliveryPolicy}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
            <CreditCard className="h-4 w-4 text-orange-600" />
            <span>Төлбөр ба баталгаажуулалт</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.paymentPolicy}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-6">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
          <ShieldCheck className="h-4 w-4 text-orange-700" />
          <span>Солих & Буцаалтын нөхцөл</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-700">
          {BRAND.returnPolicy}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-950">
          Холбоо барих & Албан ёсны сувгууд
        </h2>
        <div className="mt-4 grid gap-3 text-xs text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-2">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>{BRAND.phone}</span>
          </div>
          <div className="flex items-start gap-2">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>{BRAND.email}</span>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>{BRAND.workingHours}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>{BRAND.address}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-orange-600 hover:text-slate-950"
          >
            <Facebook className="h-4 w-4 text-orange-700" />
            <span>Facebook / pronontop</span>
          </a>
        </div>
      </div>
    </div>
  );
}
