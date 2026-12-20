import React from 'react';
import { ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { BRAND, TEAM } from '../mock';

export default function Team() {
  const member = TEAM[0];
  if (!member) return null;

  return (
    <section id="team" className="relative py-20 sm:py-24 md:py-32 bg-[hsl(var(--paper-2))] dark:bg-[hsl(var(--ink-soft))]/60">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-center">
          {/* Portrait */}
          <div className="reveal relative max-w-[440px] mx-auto lg:mx-0 w-full">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-[hsl(var(--gold))]/40 bg-[hsl(var(--ink))] shadow-[0_32px_70px_-30px_hsl(var(--ink)/0.4)]">
              <img
                src={member.photo}
                alt={`${member.name} — ${member.role} at Two Sisters Beauty Salon Christchurch`}
                className="h-full w-full object-cover object-[50%_20%]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[hsl(var(--ink))]/80 via-[hsl(var(--ink))]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <p className="font-display text-2xl leading-none">{member.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-[hsl(var(--gold-soft))]">{member.role}</p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--gold))]/60 bg-black/40 backdrop-blur-md text-[hsl(var(--gold-soft))]">
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
            </div>
            <div className="pointer-events-none -z-10 absolute -bottom-4 -right-4 h-full w-full rounded-3xl border border-[hsl(var(--gold))]/25 hidden sm:block" />
          </div>

          {/* Bio */}
          <div className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[hsl(var(--gold))]" />
              <span className="text-[11px] uppercase tracking-[0.35em] text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]">
                Meet your beautician
              </span>
            </div>

            <h2 className="font-display text-[clamp(38px,5vw,62px)] leading-[1.03] tracking-tight">
              Experienced, gentle care from{' '}
              <span className="italic text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]">{member.name}.</span>
            </h2>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[hsl(var(--gold))]/40 bg-[hsl(var(--gold))]/10 px-4 py-2 text-[12px] font-medium text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold-soft))]">
              <Award className="h-4 w-4 shrink-0" />
              <span>{member.experience}</span>
            </div>

            <p className="mt-6 text-[16.5px] leading-[1.7] text-muted-foreground max-w-[580px]">
              {member.bio}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {member.specialties.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border/80 bg-background px-3.5 py-1.5 text-[12px] tracking-wide text-foreground/80"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-[hsl(var(--ink))] text-[hsl(var(--paper))] dark:bg-[hsl(var(--gold))] dark:text-[hsl(var(--ink))] pl-6 pr-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-all hover:-translate-y-0.5"
              >
                <span>Book with Jalpa</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--ink))] dark:bg-[hsl(var(--ink))] dark:text-[hsl(var(--gold))] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
