import { useMemo } from "react";
import type { Pad } from "../data/pads";
import { BookmarkIcon, CloseIcon, SearchIcon } from "./Icons";
import { toDevanagariNumber } from "./PadView";

interface TocViewProps {
  items: { n: number; hi: string; en: string; group: string }[];
  onGo: (idx: number) => void;
}

export function TocView({ items, onGo }: TocViewProps) {
  const groups = useMemo(() => {
    const map = new Map<string, typeof items>();
    for (const item of items) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return [...map.entries()];
  }, [items]);

  return (
    <section className="mx-auto w-full max-w-5xl px-5 sm:px-8 pt-6 sm:pt-10 pb-14 prema-toc-page">
      <div className="folio-card rounded-2xl px-6 sm:px-10 md:px-12 py-9 sm:py-12 prema-toc-card">
        <header className="mb-8 pb-6 border-b border-[var(--border-subtle)]">
          <p className="font-dev text-[var(--accent)] text-sm tracking-[0.06em] mb-1.5">
            अनुक्रमणिका
          </p>
          <h1 className="font-dev text-3xl sm:text-4xl text-[var(--ink-primary)] font-normal leading-[1.4]">
            विषय-क्रम
          </h1>
          <p className="font-editorial italic text-lg text-[var(--ink-muted)] mt-1">
            Contents of Shri Hit Chaturasi — Prema Sagar
          </p>
        </header>

        <div className="space-y-9">
          {groups.map(([group, list]) => (
            <div key={group}>
              <h2 className="font-ui text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-subtle)] mb-3.5">
                {group}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {list.map((it) => (
                  <button
                    key={`${it.n}-${it.hi}`}
                    onClick={() => onGo(it.n)}
                    className="text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] px-4 py-3.5 flex items-baseline gap-3 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition group cursor-pointer"
                  >
                    <span className="font-ui text-xs font-medium tabular-nums text-[var(--accent)] shrink-0">
                      {String(it.n + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-dev text-[15px] text-[var(--ink-primary)] leading-[1.55] truncate">
                        {it.hi}
                      </span>
                      <span className="block font-editorial italic text-xs text-[var(--ink-muted)] truncate">
                        {it.en}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface PadIndexViewProps {
  pads: Pad[];
  padStart: number;
  bookmarks: number[];
  search: string;
  selectedRaga: string;
  onlyBookmarked: boolean;
  onSearchChange: (v: string) => void;
  onRagaChange: (r: string) => void;
  onOnlyBookmarkedChange: (v: boolean) => void;
  onToggleBookmark: (n: number) => void;
  onGo: (idx: number) => void;
}

export function PadIndexView({
  pads,
  padStart,
  bookmarks,
  search,
  selectedRaga,
  onlyBookmarked,
  onSearchChange,
  onRagaChange,
  onOnlyBookmarkedChange,
  onToggleBookmark,
  onGo,
}: PadIndexViewProps) {
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const ragaCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of pads) {
      map.set(p.raag, (map.get(p.raag) ?? 0) + 1);
    }
    return [...map.entries()];
  }, [pads]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pads.filter((p) => {
      if (onlyBookmarked && !bookmarkSet.has(p.n)) return false;
      if (selectedRaga && p.raag !== selectedRaga) return false;
      if (!q) return true;
      return (
        String(p.n) === q ||
        String(p.n).includes(q) ||
        toDevanagariNumber(p.n).includes(q) ||
        p.titleHi.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.raag.toLowerCase().includes(q) ||
        p.pad.toLowerCase().includes(q) ||
        p.arth.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q)
      );
    });
  }, [pads, search, selectedRaga, onlyBookmarked, bookmarkSet]);

  const hasFilters = Boolean(search.trim() || selectedRaga || onlyBookmarked);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-6 sm:pt-9 pb-14 prema-index-page">
      <div className="folio-card rounded-2xl px-5 sm:px-8 md:px-10 py-8 sm:py-10 prema-index-card">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
          <div>
            <p className="font-dev text-[var(--accent)] text-sm tracking-[0.06em] mb-1">
              सम्पूर्ण ८४ पद · १४ राग
            </p>
            <h1 className="font-dev text-3xl sm:text-4xl text-[var(--ink-primary)] font-normal leading-[1.4]">
              पद अनुक्रमणिका
            </h1>
            <p className="font-editorial italic text-base sm:text-lg text-[var(--ink-muted)] mt-0.5">
              Search by keyword, pada number, raga, or saved bookmarks
            </p>
          </div>

          <p className="font-ui text-xs text-[var(--ink-muted)] tabular-nums">
            Showing <span className="font-medium text-[var(--ink-primary)]">{filtered.length}</span> of{" "}
            {pads.length} padas
          </p>
        </header>

        {/* Search & Filter Toolbar */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <SearchIcon className="h-4 w-4 text-[var(--ink-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Hindi verse, भावार्थ, English meaning, raga, or number…"
                aria-label="Search padas"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] pl-10 pr-10 py-2.5 font-ui text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] outline-none transition"
              />
              {search && (
                <button
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => onOnlyBookmarkedChange(!onlyBookmarked)}
              aria-pressed={onlyBookmarked}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 font-ui text-sm transition shrink-0 cursor-pointer ${
                onlyBookmarked
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              <BookmarkIcon className="h-4 w-4" filled={onlyBookmarked} />
              <span>Saved</span>
              <span className="tabular-nums text-xs opacity-80">({bookmarks.length})</span>
            </button>
          </div>

          {/* Raga Chips */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by raga">
            <button
              onClick={() => onRagaChange("")}
              className={`rounded-full border px-3 py-1 font-ui text-xs transition cursor-pointer ${
                !selectedRaga
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[#fffdf9] font-medium"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              All ({pads.length})
            </button>
            {ragaCounts.map(([raga, count]) => {
              const active = selectedRaga === raga;
              return (
                <button
                  key={raga}
                  onClick={() => onRagaChange(active ? "" : raga)}
                  className={`rounded-full border px-3 py-1 font-dev text-xs sm:text-[13px] transition cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[#fffdf9]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {raga}{" "}
                  <span className={`font-ui text-xs tabular-nums ${active ? "opacity-85" : "text-[var(--ink-subtle)]"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-warm)] py-14 px-6 text-center">
            <p className="font-dev text-xl text-[var(--ink-primary)]">कोई पद नहीं मिला</p>
            <p className="font-editorial italic text-sm text-[var(--ink-muted)] mt-1">
              {onlyBookmarked && bookmarks.length === 0
                ? "You have not saved any bookmarks yet. Click Save while reading a pada."
                : "No padas match the current search or raga filter."}
            </p>
            {hasFilters && (
              <button
                onClick={() => {
                  onSearchChange("");
                  onRagaChange("");
                  onOnlyBookmarkedChange(false);
                }}
                className="mt-5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 font-ui text-xs text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((p) => {
              const saved = bookmarkSet.has(p.n);
              return (
                <div
                  key={p.n}
                  className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-warm)] p-4 flex flex-col justify-between hover:border-[var(--accent)] hover:bg-[var(--bg-surface)] transition"
                >
                  <button
                    onClick={() => onGo(padStart + p.n - 1)}
                    className="text-left w-full cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-ui text-xs font-medium tabular-nums text-[var(--accent)]">
                        {String(p.n).padStart(2, "0")}
                      </span>
                      <span className="font-dev text-[11px] text-[var(--ink-subtle)] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        {p.raag}
                      </span>
                    </div>
                    <h3 className="font-dev text-[16px] text-[var(--ink-primary)] font-normal leading-[1.55] group-hover:text-[var(--accent)] transition">
                      {p.titleHi}
                    </h3>
                    <p className="font-editorial italic text-[13px] text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                      {p.titleEn}
                    </p>
                  </button>

                  <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <span className="font-dev text-[12px] text-[var(--ink-subtle)] truncate max-w-[82%]">
                      {p.pad.split("\n")[0]}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(p.n);
                      }}
                      aria-label={saved ? `Remove bookmark for pad ${p.n}` : `Bookmark pad ${p.n}`}
                      className={`p-1 rounded-md transition cursor-pointer ${
                        saved
                          ? "text-[var(--accent)]"
                          : "text-[var(--ink-subtle)] opacity-60 hover:opacity-100 hover:text-[var(--accent)]"
                      }`}
                    >
                      <BookmarkIcon className="h-3.5 w-3.5" filled={saved} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
