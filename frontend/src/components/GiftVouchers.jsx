import React from 'react';
import { Gift, ArrowUpRight, Phone } from 'lucide-react';
import { BRAND } from '../mock';

export default function GiftVouchers() {
  return (
    <section id="vouchers" className="relative py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-[hsl(var(--ink))] text-[hsl(var(--paper))] border border-[hsl(var(--gold))]/35 p-8 sm:p-12 md:p-16 grain">
          <div className="pointer-events-none absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full bg-[hsl(var(--gold))]/15 blur-[120px]" />

          <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-[hsl(var(--gold-soft))]" />
                <span className="text-[11px] uppercase tracking-[0.35em] text-[hsl(var(--gold-soft))]">
                  Gift Vouchers
                </span>
              </div>
              <h2 className="font-display text-[clamp(34px,5vw,58px)] leading-[1.03] tracking-tight">
                Give the gift of <span className="italic text-[hsl(var(--gold-soft))]">calm &amp; care.</span>
              </h2>
              <p className="mt-5 text-[15.5px] sm:text-[17px] leading-relaxed text-white/75 max-w-[540px]">
                Perfect for birthdays, Christmas, thank-yous, or just because. Redeemable across all facials, brows, lashes, waxing, manicures, and pedicures at our Richmond salon.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND.giftVoucherUrl}
                  target={BRAND.giftVoucherUrl.startsWith('http') ? '_blank' : undefined}
                  rel={BRAND.giftVoucherUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[hsl(var(--gold))] px-7 text-[12px] font-medium uppercase tracking-[0.16em] text-[hsl(var(--ink))] transition-all hover:-translate-y-0.5 hover:bg-[hsl(var(--gold-soft))]"
                >
                  <Gift className="h-4 w-4" />
                  <span>Buy Gift Voucher Online</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[12px] uppercase tracking-[0.16em] text-white/90 hover:border-[hsl(var(--gold-soft))] hover:text-[hsl(var(--gold-soft))] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BRAND.phone}</span>
                </a>
              </div>
            </div>

            {/* Real Two Sisters Gift Card */}
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="relative overflow-hidden rounded-2xl border border-[hsl(var(--gold))]/50 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] bg-black">
                <img
                  src="/salon/gift-card.jpg"
                  alt="Two Sisters Beauty Salon black and gold Gift Card"
                  className="w-full h-auto object-cover block"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="mt-3 text-center text-[11px] uppercase tracking-[0.24em] text-white/55">
                Available in salon at 327 Stanmore Road
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
