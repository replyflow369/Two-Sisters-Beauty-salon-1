import React from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Tag, Gift, CalendarCheck } from 'lucide-react';
import { BRAND } from '../mock';

export default function MobileBar() {
  const { pathname } = useLocation();
  const anchor = (id) => (pathname === '/' ? id : `/${id}`);

  return (
    <nav
      aria-label="Quick actions"
      className="fixed bottom-0 inset-x-0 z-[60] md:hidden border-t border-border/80 bg-background/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-16">
        <a
          href={BRAND.phoneHref}
          className="flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium text-foreground/80 active:text-[hsl(var(--gold-deep))]"
        >
          <Phone className="h-4 w-4 text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]" />
          <span>Call</span>
        </a>

        <a
          href={anchor('#pricing')}
          className="flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium text-foreground/80 active:text-[hsl(var(--gold-deep))]"
        >
          <Tag className="h-4 w-4 text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]" />
          <span>Prices</span>
        </a>

        <a
          href={anchor('#vouchers')}
          className="flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium text-foreground/80 active:text-[hsl(var(--gold-deep))]"
        >
          <Gift className="h-4 w-4 text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]" />
          <span>Vouchers</span>
        </a>

        <a
          href={BRAND.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-[hsl(var(--gold))] text-[hsl(var(--ink))] text-[10.5px] font-semibold active:brightness-95"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book</span>
        </a>
      </div>
    </nav>
  );
}
