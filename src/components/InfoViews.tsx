import type { InfoSlide } from "../data/info";
import { ArrowRightIcon, BookOpenIcon, LotusMark, SacredDivider } from "./Icons";

interface TitleSlideProps {
  s: InfoSlide;
  onBegin: () => void;
  onOpenPadas: () => void;
  onOpenIndex: () => void;
  onOpenToc: () => void;
  resumeLabel?: string | null;
  onResume?: () => void;
}

export function TitleView({
  s,
  onBegin,
  onOpenPadas,
  onOpenIndex,
  onOpenToc,
  resumeLabel,
  onResume,
}: TitleSlideProps) {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12 prema-cover">
      <div className="folio-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 prema-cover-card">
        {/* Framed Archival Plate */}
        <div className="lg:col-span-5 bg-[var(--bg-surface-warm)] p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] prema-cover-art">
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] aspect-[4/3] lg:aspect-[4/5]">
            {s.image && (
              <img
                src={s.image}
                alt="श्री युगल किशोर — Shri Yugal Kishor"
                className="h-full w-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f1812]/35 via-transparent to-transparent" />
          </div>
          <p className="mt-3 text-center font-ui text-[11px] tracking-[0.14em] uppercase text-[var(--ink-subtle)]">
            Radhavallabh Sampradaya · Vrindavan
          </p>
        </div>

        {/* Title Folio */}
        <div className="lg:col-span-7 px-6 sm:px-10 md:px-12 py-10 sm:py-14 flex flex-col justify-center prema-cover-copy">
          <div className="flex items-center gap-2.5 text-[var(--accent)]">
            <LotusMark className="h-5 w-5 shrink-0" />
            <span className="font-dev text-sm tracking-[0.06em]">{s.kicker}</span>
          </div>

          <h1 className="font-dev mt-5 text-4xl sm:text-5xl md:text-6xl font-normal text-[var(--ink-primary)] tracking-tight leading-[1.35]">
            {s.titleHi}
          </h1>
          <p className="font-editorial mt-2 text-2xl sm:text-[1.7rem] text-[var(--ink-secondary)] font-normal tracking-[-0.01em]">
            {s.titleEn}
          </p>

          <SacredDivider className="my-7 max-w-xs" />

          <p className="font-dev scaled-prose-hi text-[var(--ink-primary)] max-w-xl">
            {s.bodyHi}
          </p>
          <p className="font-editorial italic scaled-prose-en mt-2.5 text-[var(--ink-muted)] max-w-xl">
            {s.bodyEn}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenPadas}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-ui text-sm font-medium text-[#fffdf9] transition hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              <BookOpenIcon className="h-4 w-4" />
              <span>Read 84 Padas</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={onBegin}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-warm)] px-5 py-2.5 font-ui text-sm font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              <span>Introduction</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-ui text-xs text-[var(--ink-muted)]">
            <button
              onClick={onOpenIndex}
              className="hover:text-[var(--accent)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--accent)] transition cursor-pointer"
            >
              Browse Pad Index & Search
            </button>
            <button
              onClick={onOpenToc}
              className="hover:text-[var(--accent)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--accent)] transition cursor-pointer"
            >
              Table of Contents
            </button>
            {resumeLabel && onResume && (
              <button
                onClick={onResume}
                className="text-[var(--accent)] hover:underline underline-offset-4 transition cursor-pointer"
              >
                Continue: {resumeLabel} →
              </button>
            )}
          </div>

          <div className="mt-9 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
            <span className="font-dev text-[var(--ink-muted)]">जय श्री राधावल्लभ लाल · राधे राधे</span>
            <span className="font-ui tracking-[0.06em]">१५०२–१५५२ ई. · १४ राग · ८४ पद</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideHeader({ s, centered = false }: { s: InfoSlide; centered?: boolean }) {
  return (
    <header className={centered ? "text-center max-w-2xl mx-auto" : "max-w-3xl"}>
      {s.kicker && (
        <p className="font-dev text-[var(--accent)] text-xs sm:text-sm tracking-[0.06em] mb-2">
          {s.kicker}
        </p>
      )}
      <h2 className="font-dev text-3xl sm:text-4xl text-[var(--ink-primary)] font-normal leading-[1.45]">
        {s.titleHi}
      </h2>
      <p className="font-editorial italic text-lg sm:text-xl text-[var(--ink-muted)] mt-1">
        {s.titleEn}
      </p>
    </header>
  );
}

function MantraView({ s }: { s: InfoSlide }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12">
      <div className="folio-card rounded-2xl px-6 sm:px-12 py-10 sm:py-14 text-center">
        <div className="flex justify-center text-[var(--accent)] mb-4">
          <LotusMark className="h-6 w-6" />
        </div>
        <SlideHeader s={s} centered />

        <SacredDivider className="my-8 max-w-xs mx-auto" />

        {s.quoteHi && (
          <blockquote className="font-dev scaled-verse text-[var(--ink-primary)] max-w-2xl mx-auto">
            {s.quoteHi}
          </blockquote>
        )}
        {s.quoteEn && (
          <p className="font-editorial italic scaled-meaning text-[var(--ink-muted)] max-w-2xl mx-auto mt-5">
            {s.quoteEn}
          </p>
        )}

        {(s.bodyHi || s.bodyEn) && (
          <div className="mt-9 pt-7 border-t border-[var(--border-subtle)] max-w-2xl mx-auto">
            {s.bodyHi && (
              <p className="font-dev scaled-prose-hi text-[var(--ink-secondary)]">
                {s.bodyHi}
              </p>
            )}
            {s.bodyEn && (
              <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] mt-2">
                {s.bodyEn}
              </p>
            )}
          </div>
        )}

        {s.image && (
          <figure className="mt-9 max-w-md mx-auto">
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] aspect-[16/10]">
              <img src={s.image} alt={s.titleEn} className="h-full w-full object-cover" />
            </div>
          </figure>
        )}
      </div>
    </article>
  );
}

function CardsView({ s }: { s: InfoSlide }) {
  const cardCount = s.cards?.length ?? 0;
  const gridClass =
    cardCount <= 4
      ? "sm:grid-cols-2"
      : cardCount === 5
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <article className="mx-auto w-full max-w-5xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12">
      <div className="folio-card rounded-2xl px-6 sm:px-10 md:px-12 py-9 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex-1">
            <SlideHeader s={s} />
            {s.bodyHi && (
              <p className="font-dev scaled-prose-hi text-[var(--ink-secondary)] mt-5 max-w-3xl">
                {s.bodyHi}
              </p>
            )}
            {s.bodyEn && (
              <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] mt-2 max-w-3xl">
                {s.bodyEn}
              </p>
            )}
          </div>
          {s.image && (
            <div className="w-full md:w-48 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] aspect-[16/10] md:aspect-[4/3]">
              <img src={s.image} alt={s.titleEn} className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        <SacredDivider className="my-7" />

        <div className={`grid grid-cols-1 ${gridClass} gap-4`}>
          {s.cards?.map((c, idx) => (
            <div
              key={`${c.hi}-${idx}`}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] p-5 sm:p-6 flex flex-col justify-between transition hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-ui text-[11px] font-medium tabular-nums text-[var(--accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {c.note && (
                    <span className="font-dev text-xs text-[var(--ink-subtle)] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                      {c.note}
                    </span>
                  )}
                </div>
                <h3 className="font-dev text-xl text-[var(--ink-primary)] font-normal leading-[1.6]">
                  {c.hi}
                </h3>
                <p className="font-editorial text-[var(--ink-muted)] text-[15px] sm:text-base leading-relaxed mt-2">
                  {c.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function StoryView({ s }: { s: InfoSlide }) {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12">
      <div className="folio-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {s.image && (
          <div className="lg:col-span-5 bg-[var(--bg-surface-warm)] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] flex items-center">
            <div className="w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] aspect-[4/3] lg:aspect-[4/5]">
              <img src={s.image} alt={s.titleEn} className="h-full w-full object-cover" />
            </div>
          </div>
        )}
        <div
          className={`${s.image ? "lg:col-span-7" : "lg:col-span-12"} px-6 sm:px-10 md:px-12 py-9 sm:py-12 flex flex-col justify-center`}
        >
          <SlideHeader s={s} />
          <SacredDivider className="my-6 max-w-xs" />
          {s.bodyHi && (
            <p className="font-dev scaled-prose-hi text-[var(--ink-primary)]">
              {s.bodyHi}
            </p>
          )}
          {s.bodyEn && (
            <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] mt-5 pt-5 border-t border-[var(--border-subtle)]">
              {s.bodyEn}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function QuoteView({ s }: { s: InfoSlide }) {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12">
      <div className="folio-card rounded-2xl px-6 sm:px-10 md:px-14 py-9 sm:py-13">
        <SlideHeader s={s} />

        <div className="my-8 border-l-2 border-[var(--accent)] pl-5 sm:pl-7 py-1">
          {s.quoteHi && (
            <blockquote className="font-dev scaled-verse text-[var(--ink-primary)]">
              {s.quoteHi}
            </blockquote>
          )}
          {s.quoteEn && (
            <p className="font-editorial italic scaled-meaning text-[var(--ink-muted)] mt-4">
              {s.quoteEn}
            </p>
          )}
          {s.quoteBy && (
            <p className="font-dev text-xs sm:text-sm text-[var(--accent)] mt-4">
              — {s.quoteBy}
            </p>
          )}
        </div>

        {(s.bodyHi || s.bodyEn) && (
          <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              {s.bodyHi && (
                <p className="font-dev scaled-prose-hi text-[var(--ink-secondary)]">
                  {s.bodyHi}
                </p>
              )}
              {s.bodyEn && (
                <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] mt-3">
                  {s.bodyEn}
                </p>
              )}
            </div>
            {s.image && (
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] aspect-[4/3]">
                <img src={s.image} alt={s.titleEn} className="h-full w-full object-cover" />
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function ListView({ s }: { s: InfoSlide }) {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12">
      <div className="folio-card rounded-2xl px-6 sm:px-10 md:px-14 py-9 sm:py-12">
        <SlideHeader s={s} />

        {s.quoteHi && (
          <div className="mt-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] px-5 sm:px-7 py-5">
            <blockquote className="font-dev scaled-prose-hi text-[var(--ink-primary)]">
              {s.quoteHi}
            </blockquote>
            {s.quoteEn && (
              <p className="font-editorial italic scaled-meaning text-[var(--ink-muted)] mt-3">
                {s.quoteEn}
              </p>
            )}
          </div>
        )}

        {s.points && s.points.length > 0 && (
          <ol className="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {s.points.map((pt, idx) => (
              <li key={idx} className="py-5 flex gap-4 sm:gap-6">
                <span className="font-ui text-xs sm:text-sm font-medium tabular-nums text-[var(--accent)] pt-1.5 shrink-0 w-7">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="font-dev scaled-prose-hi text-[var(--ink-primary)]">
                    {pt.hi}
                  </p>
                  <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] mt-1.5">
                    {pt.en}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}

        {(s.bodyHi || s.bodyEn) && (
          <div className={`${s.points ? "mt-7" : "mt-6 pt-6 border-t border-[var(--border-subtle)]"}`}>
            {s.bodyHi && (
              <p className="font-dev scaled-prose-hi text-[var(--ink-secondary)]">
                {s.bodyHi}
              </p>
            )}
            {s.bodyEn && (
              <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] mt-3">
                {s.bodyEn}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function ClosingView({
  s,
  onRestart,
  onOpenIndex,
}: {
  s: InfoSlide;
  onRestart?: () => void;
  onOpenIndex?: () => void;
}) {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 sm:px-8 pt-6 sm:pt-10 pb-12">
      <div className="folio-card rounded-2xl overflow-hidden">
        {s.image && (
          <div className="relative h-56 sm:h-72 overflow-hidden border-b border-[var(--border-subtle)]">
            <img src={s.image} alt={s.titleEn} className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/45 via-transparent to-transparent" />
          </div>
        )}
        <div className="px-6 sm:px-12 py-10 sm:py-14 text-center">
          <div className="flex justify-center text-[var(--accent)] mb-3">
            <LotusMark className="h-6 w-6" />
          </div>
          <SlideHeader s={s} centered />
          <SacredDivider className="my-7 max-w-xs mx-auto" />
          {s.quoteHi && (
            <p className="font-dev scaled-prose-hi text-[var(--ink-primary)] max-w-2xl mx-auto">
              {s.quoteHi}
            </p>
          )}
          {s.quoteEn && (
            <p className="font-editorial italic scaled-prose-en text-[var(--ink-muted)] max-w-2xl mx-auto mt-4">
              {s.quoteEn}
            </p>
          )}
          <p className="font-dev text-lg sm:text-xl text-[var(--accent)] mt-8">
            {s.bodyHi}
          </p>
          {s.bodyEn && (
            <p className="font-editorial italic text-sm text-[var(--ink-subtle)] mt-1">
              {s.bodyEn}
            </p>
          )}
          <p className="font-dev text-xs text-[var(--ink-subtle)] mt-7">
            श्री हित हरिवंश महाप्रभु · वृन्दावन · राधावल्लभ सम्प्रदाय
          </p>

          {(onRestart || onOpenIndex) && (
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {onOpenIndex && (
                <button
                  onClick={onOpenIndex}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-warm)] px-5 py-2 font-ui text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition cursor-pointer"
                >
                  Browse 84 Padas
                </button>
              )}
              {onRestart && (
                <button
                  onClick={onRestart}
                  className="rounded-full bg-[var(--accent)] px-5 py-2 font-ui text-xs font-medium text-[#fffdf9] hover:bg-[var(--accent-hover)] transition cursor-pointer"
                >
                  Return to Cover
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function InfoSlideView({
  s,
  onRestart,
  onOpenIndex,
}: {
  s: InfoSlide;
  onRestart?: () => void;
  onOpenIndex?: () => void;
}) {
  switch (s.kind) {
    case "mantra":
      return <MantraView s={s} />;
    case "cards":
      return <CardsView s={s} />;
    case "story":
      return <StoryView s={s} />;
    case "quote":
      return <QuoteView s={s} />;
    case "list":
      return <ListView s={s} />;
    case "closing":
      return <ClosingView s={s} onRestart={onRestart} onOpenIndex={onOpenIndex} />;
    default:
      return <MantraView s={s} />;
  }
}
