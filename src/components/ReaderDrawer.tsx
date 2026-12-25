import { useEffect, useMemo, useState } from "react";
import type { InfoSlide } from "../data/info";
import type { Pad } from "../data/pads";
import { BookmarkIcon, CloseIcon, SearchIcon } from "./Icons";
import { toDevanagariNumber } from "./PadView";

interface ReaderDrawerProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  tocIndex: number;
  padIndexIndex: number;
  padStart: number;
  extraStart: number;
  introSlides: InfoSlide[];
  extraSlides: InfoSlide[];
  pads: Pad[];
  bookmarks: number[];
  onGo: (idx: number) => void;
}

export function ReaderDrawer({
  open,
  onClose,
  currentIndex,
  tocIndex,
  padIndexIndex,
  padStart,
  extraStart,
  introSlides,
  extraSlides,
  pads,
  bookmarks,
  onGo,
}: ReaderDrawerProps) {
  const [query, setQuery] = useState("");
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const matchingPads = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return pads
      .filter(
        (p) =>
          String(p.n) === q ||
          String(p.n).includes(q) ||
          toDevanagariNumber(p.n).includes(q) ||
          p.titleHi.toLowerCase().includes(q) ||
          p.titleEn.toLowerCase().includes(q) ||
          p.raag.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [pads, query]);

  if (!open) return null;

  const bookmarkedPads = pads.filter((p) => bookmarkSet.has(p.n));

  return (
    <div className="fixed inset-0 z-50 flex no-print" role="dialog" aria-modal="true" aria-label="Reader Contents">
      <div
        className="flex-1 bg-[var(--bg-overlay)] backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />
      <aside className="w-full max-w-sm h-full bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] shadow-[var(--shadow-float)] flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="font-dev text-xl text-[var(--ink-primary)] font-normal leading-tight">
              अनुक्रमणिका
            </h2>
            <p className="font-ui text-[11px] text-[var(--ink-subtle)]">Contents & Quick Jump</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close contents"
            className="h-8 w-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition cursor-pointer"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Quick Search */}
        <div className="px-5 py-3 border-b border-[var(--border-subtle)] shrink-0">
          <div className="relative">
            <SearchIcon className="h-3.5 w-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a pada by title, raga, or #…"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] pl-9 pr-3 py-2 font-ui text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] outline-none"
            />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {query.trim() ? (
            <div>
              <p className="font-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-subtle)] mb-2">
                Matching Padas ({matchingPads.length})
              </p>
              {matchingPads.length === 0 ? (
                <p className="font-editorial italic text-sm text-[var(--ink-muted)] py-2">
                  No matches found.
                </p>
              ) : (
                <div className="space-y-1">
                  {matchingPads.map((p) => (
                    <button
                      key={p.n}
                      onClick={() => onGo(padStart + p.n - 1)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--accent-soft)] transition flex items-baseline gap-2.5 cursor-pointer"
                    >
                      <span className="font-ui text-xs tabular-nums text-[var(--accent)] shrink-0">
                        {p.n}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-dev text-sm text-[var(--ink-primary)] truncate">
                          {p.titleHi}
                        </span>
                        <span className="block font-ui text-[10px] text-[var(--ink-subtle)] truncate">
                          राग {p.raag} · {p.titleEn}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              <button
                onClick={() => onGo(padIndexIndex)}
                className="mt-3 w-full rounded-lg border border-[var(--border-subtle)] py-2 font-ui text-xs text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition cursor-pointer"
              >
                Open full search & raga filters
              </button>
            </div>
          ) : (
            <>
              {/* Key Views */}
              <div className="space-y-0.5">
                {[
                  { idx: 0, hi: "मुखपृष्ठ", en: "Cover" },
                  { idx: tocIndex, hi: "विषय-क्रम", en: "Contents" },
                  { idx: padIndexIndex, hi: "पद अनुक्रमणिका", en: "Search & 84 Padas" },
                ].map((link) => {
                  const active = currentIndex === link.idx;
                  return (
                    <button
                      key={link.idx}
                      onClick={() => onGo(link.idx)}
                      className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 transition cursor-pointer ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "text-[var(--ink-primary)] hover:bg-[var(--bg-surface-warm)]"
                      }`}
                    >
                      <span className="font-dev text-[15px]">{link.hi}</span>
                      <span className="font-ui text-[11px] text-[var(--ink-subtle)]">{link.en}</span>
                    </button>
                  );
                })}
              </div>

              {/* Saved Bookmarks */}
              {bookmarkedPads.length > 0 && (
                <div className="pt-4 border-t border-[var(--border-subtle)]">
                  <p className="font-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2 flex items-center gap-1.5">
                    <BookmarkIcon className="h-3 w-3" filled />
                    Saved Padas ({bookmarkedPads.length})
                  </p>
                  <div className="space-y-1">
                    {bookmarkedPads.map((p) => (
                      <button
                        key={p.n}
                        onClick={() => onGo(padStart + p.n - 1)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg flex items-baseline gap-2.5 transition cursor-pointer ${
                          currentIndex === padStart + p.n - 1
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "hover:bg-[var(--bg-surface-warm)] text-[var(--ink-primary)]"
                        }`}
                      >
                        <span className="font-ui text-xs tabular-nums text-[var(--accent)]">{p.n}.</span>
                        <span className="font-dev text-sm truncate">{p.titleHi}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Pad Grid */}
              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <p className="font-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-subtle)] mb-2.5">
                  पद १–८४ · Quick Grid
                </p>
                <div className="grid grid-cols-7 gap-1">
                  {pads.map((p) => {
                    const active = currentIndex === padStart + p.n - 1;
                    const saved = bookmarkSet.has(p.n);
                    return (
                      <button
                        key={p.n}
                        onClick={() => onGo(padStart + p.n - 1)}
                        title={`Pad ${p.n}: ${p.titleHi}`}
                        className={`relative h-8 rounded-md font-ui text-xs tabular-nums transition cursor-pointer ${
                          active
                            ? "bg-[var(--accent)] text-[#fffdf9] font-semibold"
                            : "border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        }`}
                      >
                        {p.n}
                        {saved && !active && (
                          <span
                            className="absolute top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                            aria-hidden
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Introduction Sections */}
              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <p className="font-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-subtle)] mb-2">
                  जीवन व तत्त्व · Introduction
                </p>
                <div className="space-y-0.5">
                  {introSlides.map((s, idx) => {
                    const active = currentIndex === idx;
                    return (
                      <button
                        key={s.id}
                        onClick={() => onGo(idx)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg font-dev text-sm transition cursor-pointer ${
                          active
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-warm)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {s.titleHi}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Extra Sections */}
              <div className="pt-4 border-t border-[var(--border-subtle)] pb-6">
                <p className="font-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-subtle)] mb-2">
                  सेवा व परम्परा · Lineage
                </p>
                <div className="space-y-0.5">
                  {extraSlides.map((s, idx) => {
                    const target = extraStart + idx;
                    const active = currentIndex === target;
                    return (
                      <button
                        key={s.id}
                        onClick={() => onGo(target)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg font-dev text-sm transition cursor-pointer ${
                          active
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-warm)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {s.titleHi}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
