import React from 'react';
import { Star, ArrowUpRight, Quote } from 'lucide-react';
import { BRAND, TESTIMONIALS } from '../mock';

export default function Reviews() {
  if (!TESTIMONIALS.length) return null;

  return (
    <section id="reviews" className="relative py-20 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 reveal">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[hsl(var(--gold))]" />
              <span className="text-[11px] uppercase tracking-[0.35em] text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]">
                Client stories
              </span>
            </div>
            <h2 className="font-display text-[clamp(38px,5vw,64px)] leading-[1.02] tracking-tight">
              Loved by our <span className="italic">Richmond locals.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[hsl(var(--gold))]/40 bg-[hsl(var(--paper))] dark:bg-[hsl(var(--ink-soft))] px-5 py-3.5">
              <span className="font-display text-3xl leading-none text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold))]">
                {BRAND.rating}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[hsl(var(--gold))]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {BRAND.reviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.name}
              className="reveal relative flex flex-col justify-between rounded-3xl border border-border/70 bg-[hsl(var(--paper))] dark:bg-[hsl(var(--ink-soft))] p-6 sm:p-8 transition-all duration-300 hover:border-[hsl(var(--gold))]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-0.5 text-[hsl(var(--gold))]" aria-label="5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[hsl(var(--gold))]/50" />
                </div>

                <p className="text-[15px] sm:text-[15.5px] leading-[1.7] text-foreground/90">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-border/60 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-[15px]">{review.name}</p>
                  <p className="text-[12px] text-muted-foreground mt-0.5">{review.badge}</p>
                </div>
                <span className="shrink-0 rounded-full border border-[hsl(var(--gold))]/35 bg-[hsl(var(--gold))]/10 px-3 py-1 text-[11px] font-medium text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]">
                  {review.service}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center reveal">
          <a
            href={BRAND.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.22em] text-foreground/80 hover:text-foreground link-underline"
          >
            Read or leave a Google review
            <ArrowUpRight className="h-4 w-4 text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]" />
          </a>
        </div>
      </div>
    </section>
  );
}
