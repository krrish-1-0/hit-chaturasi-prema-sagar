import { useState } from "react";
import type { Pad } from "../data/pads";
import {
  BookmarkIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  LotusMark,
  SacredDivider,
} from "./Icons";

const DEV_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDevanagariNumber(n: number): string {
  return String(n)
    .split("")
    .map((ch) => DEV_DIGITS[Number(ch)] ?? ch)
    .join("");
}

interface PadViewProps {
  pad: Pad;
  prevPad?: Pad;
  nextPad?: Pad;
  bookmarked: boolean;
  focusMode: boolean;
  onToggleBookmark: () => void;
  onSelectRaga: (raga: string) => void;
  onOpenIndex: () => void;
  onGoPrev: () => void;
  onGoNext: () => void;
}

export function PadView({
  pad,
  prevPad,
  nextPad,
  bookmarked,
  focusMode,
  onToggleBookmark,
  onSelectRaga,
  onOpenIndex,
  onGoPrev,
  onGoNext,
}: PadViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `पद ${pad.n} — ${pad.titleHi} (राग ${pad.raag})\n\n${pad.pad}\n\nभावार्थ:\n${pad.arth}\n\nMeaning:\n${pad.meaning}\n\n— श्री हित चौरासी (श्री हित हरिवंश महाप्रभु)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
  };

  return (
    <article
      className={`mx-auto w-full px-5 sm:px-8 pb-14 transition-all duration-300 prema-pad-page ${
        focusMode ? "max-w-3xl pt-12 sm:pt-16" : "max-w-5xl pt-5 sm:pt-9"
      }`}
    >
      {/* Header strip */}
      <header className="mb-6 sm:mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2.5">
            <span className="inline-flex items-center gap-1.5 font-dev text-sm font-normal text-[var(--accent)]">
              <LotusMark className="h-3.5 w-3.5 shrink-0" />
              <span>
                पद {toDevanagariNumber(pad.n)} / ८४
              </span>
              <span className="font-ui text-[11px] tabular-nums text-[var(--ink-subtle)] ml-0.5">
                ({pad.n})
              </span>
            </span>
            <span className="text-[var(--border-strong)]" aria-hidden>
              ·
            </span>
            <button
              onClick={() => onSelectRaga(pad.raag)}
              title={`Filter index by राग ${pad.raag}`}
              className="font-dev text-xs sm:text-sm text-[var(--ink-secondary)] bg-[var(--bg-surface-warm)] border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)] rounded-full px-3 py-0.5 transition cursor-pointer"
            >
              राग {pad.raag}
            </button>
          </div>

          <h1 className="font-dev text-2xl sm:text-3xl md:text-[2.15rem] text-[var(--ink-primary)] font-normal leading-[1.45]">
            {pad.titleHi}
          </h1>
          <p className="font-editorial italic text-base sm:text-lg text-[var(--ink-muted)] mt-1">
            {pad.titleEn}
          </p>
        </div>

        {/* Actions */}
        {!focusMode && (
          <div className="flex items-center gap-2 shrink-0 no-print">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 font-ui text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition cursor-pointer"
              aria-label="Copy pada and meaning"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
            <button
              onClick={onToggleBookmark}
              aria-pressed={bookmarked}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark this pada"}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-ui text-xs transition cursor-pointer ${
                bookmarked
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              <BookmarkIcon className="h-3.5 w-3.5" filled={bookmarked} />
              <span>{bookmarked ? "Saved" : "Save"}</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Palm-Leaf Scripture Folio */}
      <div
        className={`folio-card rounded-2xl overflow-hidden grid grid-cols-1 prema-pad-folio ${
          focusMode ? "" : "lg:grid-cols-12"
        }`}
      >
        {/* Sacred Verse Column (Primary) */}
        <div
          className={`${
            focusMode ? "px-6 sm:px-12 py-10 sm:py-14" : "lg:col-span-7 px-6 sm:px-9 md:px-11 py-8 sm:py-11 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]"
          } flex flex-col justify-between bg-[var(--bg-surface)] prema-pad-original`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-6 pb-3 border-b border-[var(--border-subtle)]">
              <span className="font-dev text-xs sm:text-sm text-[var(--ink-subtle)] tracking-[0.04em]">
                मूल पद · ब्रजभाषा
              </span>
              <span className="font-ui text-xs uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                Original Verse
              </span>
            </div>

            <div className="folio-double-rule mb-6 opacity-50" aria-hidden />

            <p className="font-dev scaled-verse text-[var(--ink-primary)] whitespace-pre-line tracking-[0.005em]">
              {pad.pad}
            </p>
          </div>

          <footer className="mt-9 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <span className="font-ui text-xs uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              Shri Hit Harivansh
            </span>
            <p className="font-dev text-sm text-[var(--accent)]">
              ॥ {toDevanagariNumber(pad.n)} ॥ जै श्री हित हरिवंश ॥
            </p>
          </footer>
        </div>

        {/* Bhavarth & Meaning Column */}
        <div
          className={`${
            focusMode
              ? "px-6 sm:px-12 py-8 sm:py-11 border-t border-[var(--border-subtle)]"
              : "lg:col-span-5 px-6 sm:px-8 py-8 sm:py-11"
          } bg-[var(--bg-surface-warm)] flex flex-col justify-start prema-pad-meaning`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border-subtle)]">
              <span className="font-dev text-xs sm:text-sm text-[var(--accent)] tracking-[0.04em]">
                भावार्थ
              </span>
              <span className="font-ui text-xs uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                Hindi Essence
              </span>
            </div>
            <p className="font-dev scaled-arth text-[var(--ink-secondary)]">
              {pad.arth}
            </p>
          </div>

          <SacredDivider className="my-7" />

          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-ui text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                English Meaning
              </span>
            </div>
            <p className="font-editorial italic scaled-meaning text-[var(--ink-muted)]">
              {pad.meaning}
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Adjacent Reading Navigation */}
      {!focusMode && (
        <nav
          aria-label="Adjacent padas"
          className="mt-6 grid grid-cols-1 sm:grid-cols-3 items-stretch gap-3 no-print"
        >
          <button
            onClick={onGoPrev}
            className="text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] px-4 py-3 hover:border-[var(--border-strong)] transition group cursor-pointer"
          >
            <span className="inline-flex items-center gap-1 font-ui text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)] group-hover:text-[var(--accent)] transition">
              <ChevronLeftIcon className="h-3.5 w-3.5" />
              {prevPad ? `Pad ${prevPad.n}` : "Pad Index"}
            </span>
            <p className="font-dev text-sm text-[var(--ink-primary)] truncate mt-0.5">
              {prevPad ? prevPad.titleHi : "पद अनुक्रमणिका"}
            </p>
          </button>

          <button
            onClick={onOpenIndex}
            className="hidden sm:flex flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-3 hover:bg-[var(--bg-surface-warm)] hover:border-[var(--border-strong)] transition cursor-pointer"
          >
            <span className="font-dev text-sm text-[var(--ink-secondary)]">पद सूची</span>
            <span className="font-ui text-[11px] text-[var(--ink-subtle)]">All 84 Padas</span>
          </button>

          <button
            onClick={onGoNext}
            className="text-right rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] px-4 py-3 hover:border-[var(--border-strong)] transition group cursor-pointer"
          >
            <span className="inline-flex items-center justify-end gap-1 font-ui text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)] group-hover:text-[var(--accent)] transition">
              {nextPad ? `Pad ${nextPad.n}` : "Seva & Lineage"}
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </span>
            <p className="font-dev text-sm text-[var(--ink-primary)] truncate mt-0.5">
              {nextPad ? nextPad.titleHi : "अष्टयाम सेवा"}
            </p>
          </button>
        </nav>
      )}
    </article>
  );
}
