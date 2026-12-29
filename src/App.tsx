import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pads, type Pad } from "./data/pads";
import { extraSlides, introSlides, type InfoSlide } from "./data/info";
import {
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExitFocusIcon,
  FocusIcon,
  LotusMark,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./components/Icons";
import { InfoSlideView, TitleView } from "./components/InfoViews";
import { PadView, toDevanagariNumber } from "./components/PadView";
import { PadIndexView, TocView } from "./components/IndexViews";
import { ReaderDrawer } from "./components/ReaderDrawer";

type Slide =
  | { type: "info"; data: InfoSlide }
  | { type: "pad"; data: Pad }
  | { type: "toc" }
  | { type: "pad-index" };

const INTRO_COUNT = introSlides.length; // 16
const TOC_INDEX = INTRO_COUNT; // 16
const INDEX_INDEX = INTRO_COUNT + 1; // 17
const PAD_START = INTRO_COUNT + 2; // 18
const EXTRA_START = PAD_START + pads.length; // 102

const FONT_STEPS = [0.9, 1, 1.125, 1.25] as const;

const LS_THEME = "hc-theme";
const LS_SCALE = "hc-font-scale";
const LS_BOOKMARKS = "hc-bookmarks";
const LS_LAST_INDEX = "hc-last-index";

function buildSlides(): Slide[] {
  return [
    ...introSlides.map((d) => ({ type: "info" as const, data: d })),
    { type: "toc" },
    { type: "pad-index" },
    ...pads.map((d) => ({ type: "pad" as const, data: d })),
    ...extraSlides.map((d) => ({ type: "info" as const, data: d })),
  ];
}

function readStoredTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem(LS_THEME);
    if (saved === "dark" || saved === "light") return saved;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // ignore
  }
  return "light";
}

function readStoredScaleIndex(): number {
  try {
    const raw = Number(localStorage.getItem(LS_SCALE));
    if (Number.isInteger(raw) && raw >= 0 && raw < FONT_STEPS.length) return raw;
  } catch {
    // ignore
  }
  return 1;
}

function readStoredBookmarks(): number[] {
  try {
    const raw = localStorage.getItem(LS_BOOKMARKS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return [...new Set(parsed.filter((n): n is number => typeof n === "number" && n >= 1 && n <= 84))].sort(
        (a, b) => a - b,
      );
    }
  } catch {
    // ignore
  }
  return [];
}

function readStoredLastIndex(max: number): number {
  try {
    const raw = Number(localStorage.getItem(LS_LAST_INDEX));
    if (Number.isInteger(raw) && raw > 0 && raw < max) return raw;
  } catch {
    // ignore
  }
  return 0;
}

export default function App() {
  const slides = useMemo(buildSlides, []);
  const total = slides.length;

  const [index, setIndex] = useState(() => {
    if (typeof window !== "undefined") {
      const m = window.location.hash.match(/^#pad-(\d+)$/i);
      if (m) {
        const num = Number(m[1]);
        const idx = slides.findIndex((s) => s.type === "pad" && s.data.n === num);
        if (idx >= 0) return idx;
      }
    }
    return 0;
  });
  const [resumeIndex] = useState(() => readStoredLastIndex(slides.length));
  const [theme, setTheme] = useState<"light" | "dark">(readStoredTheme);
  const [scaleIdx, setScaleIdx] = useState<number>(readStoredScaleIndex);
  const [bookmarks, setBookmarks] = useState<number[]>(readStoredBookmarks);
  const [focusMode, setFocusMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [jump, setJump] = useState("");

  // Index filters (shared so clicking a Raga or Bookmarks button opens pre-filtered index)
  const [search, setSearch] = useState("");
  const [selectedRaga, setSelectedRaga] = useState("");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Apply theme class & meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#171411" : "#f9f5ec");
    }
    try {
      localStorage.setItem(LS_THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Apply reader font scale variable
  useEffect(() => {
    const scale = FONT_STEPS[scaleIdx] ?? 1;
    document.documentElement.style.setProperty("--reader-scale", String(scale));
    try {
      localStorage.setItem(LS_SCALE, String(scaleIdx));
    } catch {
      // ignore
    }
  }, [scaleIdx]);

  // Persist bookmarks
  useEffect(() => {
    try {
      localStorage.setItem(LS_BOOKMARKS, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  // Persist last reading position & sync #pad-N URL hash
  useEffect(() => {
    if (index > 0) {
      try {
        localStorage.setItem(LS_LAST_INDEX, String(index));
      } catch {
        // ignore
      }
    }
    const cur = slides[index];
    if (typeof window !== "undefined" && cur) {
      const nextHash = cur.type === "pad" ? `#pad-${cur.data.n}` : "";
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, "", nextHash || window.location.pathname + window.location.search);
      }
    }
  }, [index, slides]);

  const go = useCallback(
    (n: number) => {
      const clamped = Math.max(0, Math.min(total - 1, n));
      setIndex(clamped);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    [total],
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  const toggleBookmark = useCallback((padNumber: number) => {
    setBookmarks((prevList) =>
      prevList.includes(padNumber)
        ? prevList.filter((n) => n !== padNumber)
        : [...prevList, padNumber].sort((a, b) => a - b),
    );
  }, []);

  const currentSlide = slides[index];

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.key === "Escape") {
        if (menuOpen) setMenuOpen(false);
        else if (focusMode) setFocusMode(false);
        return;
      }

      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        e.preventDefault();
        go(0);
      } else if (e.key === "End") {
        e.preventDefault();
        go(total - 1);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        setFocusMode((v) => !v);
      } else if ((e.key === "b" || e.key === "B") && currentSlide.type === "pad") {
        e.preventDefault();
        toggleBookmark(currentSlide.data.n);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, total, menuOpen, focusMode, currentSlide, toggleBookmark]);

  const progress = ((index + 1) / total) * 100;

  const tocItems = useMemo(
    () => [
      { n: 0, hi: "मुखपृष्ठ", en: "Title & Cover", group: "Introduction · परिचय" },
      { n: 1, hi: "मंगलाचरण", en: "Invocation", group: "Introduction · परिचय" },
      { n: 2, hi: "ग्रन्थ परिचय", en: "What is Hit Chaturasi", group: "Introduction · परिचय" },
      { n: 3, hi: "चौरासी क्यों", en: "Why eighty-four", group: "Introduction · परिचय" },
      { n: 4, hi: "जन्म · बाढ़ ग्राम", en: "Birth at Baad", group: "Life of Mahaprabhu · जीवन" },
      { n: 5, hi: "बाल लीला", en: "Childhood & Rangilal", group: "Life of Mahaprabhu · जीवन" },
      { n: 6, hi: "दीक्षा · हित छाप", en: "Initiation & ‘Hit’ seal", group: "Life of Mahaprabhu · जीवन" },
      { n: 7, hi: "वृन्दावन गमन", en: "Journey to Vrindavan", group: "Life of Mahaprabhu · जीवन" },
      { n: 8, hi: "नरवाहन", en: "First disciple Narvahan", group: "Life of Mahaprabhu · जीवन" },
      { n: 9, hi: "अन्तर्धान", en: "Disappearance", group: "Life of Mahaprabhu · जीवन" },
      { n: 10, hi: "राधावल्लभ सम्प्रदाय", en: "Sampradaya", group: "Teaching & Music · तत्त्व व राग" },
      { n: 11, hi: "राधा तत्त्व", en: "Shri Radha supreme", group: "Teaching & Music · तत्त्व व राग" },
      { n: 12, hi: "सहचरी भाव", en: "Sakhi bhava", group: "Teaching & Music · तत्त्व व राग" },
      { n: 13, hi: "रचनाएँ", en: "Four vanis & letters", group: "Teaching & Music · तत्त्व व राग" },
      { n: 14, hi: "चौदह राग", en: "Fourteen ragas", group: "Teaching & Music · तत्त्व व राग" },
      { n: 15, hi: "महिमा", en: "Phala-stuti", group: "Teaching & Music · तत्त्व व राग" },
      { n: INDEX_INDEX, hi: "पद अनुक्रमणिका", en: "Search & filter all 84", group: "84 Padas · मूल पाठ" },
      { n: PAD_START, hi: "पद १ से आरम्भ", en: "Begin reading Pad 1", group: "84 Padas · मूल पाठ" },
      { n: EXTRA_START, hi: "अष्टयाम सेवा", en: "Ashtayam seva", group: "Seva & Lineage · सेवा व परम्परा" },
      { n: EXTRA_START + 1, hi: "प्रकटित स्थल", en: "Leela places", group: "Seva & Lineage · सेवा व परम्परा" },
      { n: EXTRA_START + 2, hi: "शिष्य परम्परा", en: "Rasikananyamal", group: "Seva & Lineage · सेवा व परम्परा" },
      { n: EXTRA_START + 3, hi: "श्री राधावल्लभ मन्दिर", en: "Gaddi seva", group: "Seva & Lineage · सेवा व परम्परा" },
      { n: EXTRA_START + 4, hi: "आज वाणी जीवित है", en: "Living tradition", group: "Seva & Lineage · सेवा व परम्परा" },
      { n: EXTRA_START + 5, hi: "जयकारा", en: "Closing blessing", group: "Seva & Lineage · सेवा व परम्परा" },
    ],
    [],
  );

  // Subtle top-bar context label
  const contextLabel = useMemo(() => {
    if (currentSlide.type === "pad") {
      return `पद ${toDevanagariNumber(currentSlide.data.n)} / ८४ · राग ${currentSlide.data.raag}`;
    }
    if (currentSlide.type === "toc") return "विषय-क्रम";
    if (currentSlide.type === "pad-index") return "पद अनुक्रमणिका";
    if (index === 0) return "राधावल्लभ सम्प्रदाय";
    return currentSlide.data.kicker ?? currentSlide.data.titleHi;
  }, [currentSlide, index]);

  const resumeLabel = useMemo(() => {
    if (resumeIndex <= 0) return null;
    const s = slides[resumeIndex];
    if (!s) return null;
    if (s.type === "pad") return `Pad ${s.data.n}`;
    if (s.type === "toc") return "Contents";
    if (s.type === "pad-index") return "Pad Index";
    return s.data.titleEn;
  }, [resumeIndex, slides]);

  const openIndexWithRaga = useCallback(
    (raga: string) => {
      setSearch("");
      setOnlyBookmarked(false);
      setSelectedRaga(raga);
      go(INDEX_INDEX);
    },
    [go],
  );

  const openBookmarks = useCallback(() => {
    setSearch("");
    setSelectedRaga("");
    setOnlyBookmarked(true);
    go(INDEX_INDEX);
  }, [go]);

  return (
    <div
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] paper-grain flex flex-col prema-reader"
      onTouchStart={(e) => {
        const t = e.changedTouches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        if (!touchStart.current) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStart.current.x;
        const dy = t.clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          if (dx < 0) next();
          else prev();
        }
      }}
    >
      {/* Subtle 2px Saffron Reading Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--border-subtle)] z-40 no-print" aria-hidden>
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Minimal Editorial Top Header (Hidden in Focus Mode) */}
      {!focusMode && (
        <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md no-print reader-topbar">
          <div className="mx-auto max-w-6xl h-[54px] px-4 sm:px-6 flex items-center justify-between gap-3">
            {/* Brand + Context */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => go(0)}
                className="inline-flex items-center gap-2 text-[var(--ink-primary)] hover:text-[var(--accent)] transition shrink-0 cursor-pointer"
                aria-label="Go to cover"
              >
                <LotusMark className="h-[18px] w-[18px] text-[var(--accent)]" />
                <span className="font-dev text-[15px] sm:text-base leading-none pt-0.5">
                  श्री हित चौरासी
                </span>
              </button>
              <span className="hidden md:inline text-[var(--border-strong)]" aria-hidden>
                /
              </span>
              <span className="hidden md:inline font-dev text-xs text-[var(--ink-muted)] truncate pt-0.5">
                {contextLabel}
              </span>
            </div>

            {/* Quiet Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Reader Font Scale Toggle A- / A+ */}
              <div
                className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
                role="group"
                aria-label="Reader text size"
              >
                <button
                  onClick={() => setScaleIdx((s) => Math.max(0, s - 1))}
                  disabled={scaleIdx === 0}
                  title="Decrease reading text size"
                  aria-label="Decrease text size"
                  className="px-2 py-1 rounded-full font-ui text-[11px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-warm)] disabled:opacity-35 disabled:hover:bg-transparent transition cursor-pointer disabled:cursor-default"
                >
                  A-
                </button>
                <span className="w-px h-3 bg-[var(--border-subtle)]" aria-hidden />
                <button
                  onClick={() => setScaleIdx((s) => Math.min(FONT_STEPS.length - 1, s + 1))}
                  disabled={scaleIdx === FONT_STEPS.length - 1}
                  title="Increase reading text size"
                  aria-label="Increase text size"
                  className="px-2 py-1 rounded-full font-ui text-[11px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-warm)] disabled:opacity-35 disabled:hover:bg-transparent transition cursor-pointer disabled:cursor-default"
                >
                  A+
                </button>
              </div>

              {/* Focus Mode Toggle */}
              <button
                onClick={() => setFocusMode(true)}
                title="Enter distraction-free Focus Mode (F)"
                aria-label="Enter Focus Mode"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-ui text-xs transition cursor-pointer"
              >
                <FocusIcon className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Focus</span>
              </button>

              {/* Parchment / Candlelit Theme Toggle */}
              <button
                onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                title={theme === "light" ? "Switch to candlelit dark mode" : "Switch to warm parchment light mode"}
                aria-label={theme === "light" ? "Enable dark mode" : "Enable light mode"}
                className="h-8 w-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition cursor-pointer"
              >
                {theme === "light" ? <MoonIcon className="h-3.5 w-3.5" /> : <SunIcon className="h-3.5 w-3.5" />}
              </button>

              {/* Contents Drawer Trigger */}
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open contents drawer"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-ui text-xs font-medium transition cursor-pointer"
              >
                <MenuIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Index</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Focus Mode Floating Minimal Controls */}
      {focusMode && (
        <div className="fixed top-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md px-2 py-1 shadow-[var(--shadow-float)] no-print">
          <button
            onClick={() => setScaleIdx((s) => Math.max(0, s - 1))}
            disabled={scaleIdx === 0}
            aria-label="Decrease text size"
            className="px-2 py-1 rounded-full font-ui text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30 cursor-pointer"
          >
            A-
          </button>
          <button
            onClick={() => setScaleIdx((s) => Math.min(FONT_STEPS.length - 1, s + 1))}
            disabled={scaleIdx === FONT_STEPS.length - 1}
            aria-label="Increase text size"
            className="px-2 py-1 rounded-full font-ui text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30 cursor-pointer"
          >
            A+
          </button>
          <span className="w-px h-3.5 bg-[var(--border-subtle)]" aria-hidden />
          <button
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous"
            className="p-1.5 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeftIcon className="h-3.5 w-3.5" />
          </button>
          <span className="font-ui text-[11px] tabular-nums text-[var(--ink-muted)] px-1">
            {index + 1}/{total}
          </span>
          <button
            onClick={next}
            disabled={index === total - 1}
            aria-label="Next"
            className="p-1.5 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30 cursor-pointer"
          >
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </button>
          <span className="w-px h-3.5 bg-[var(--border-subtle)]" aria-hidden />
          <button
            onClick={() => setFocusMode(false)}
            aria-label="Exit Focus Mode"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-ui text-[11px] font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] transition cursor-pointer"
          >
            <ExitFocusIcon className="h-3.5 w-3.5" />
            <span>Exit</span>
          </button>
        </div>
      )}

      {/* Main Reading Canvas */}
      <main className={`flex-1 w-full reader-main ${focusMode ? "pb-16" : "pb-24"}`}>
        <div key={index} className="page-reveal">
          {currentSlide.type === "info" && currentSlide.data.kind === "title" && (
            <TitleView
              s={currentSlide.data}
              onBegin={() => go(1)}
              onOpenPadas={() => go(PAD_START)}
              onOpenIndex={() => go(INDEX_INDEX)}
              onOpenToc={() => go(TOC_INDEX)}
              resumeLabel={resumeLabel}
              onResume={resumeIndex > 0 ? () => go(resumeIndex) : undefined}
            />
          )}

          {currentSlide.type === "info" && currentSlide.data.kind !== "title" && (
            <InfoSlideView
              s={currentSlide.data}
              onRestart={() => go(0)}
              onOpenIndex={() => go(INDEX_INDEX)}
            />
          )}

          {currentSlide.type === "pad" && (
            <PadView
              pad={currentSlide.data}
              prevPad={currentSlide.data.n > 1 ? pads[currentSlide.data.n - 2] : undefined}
              nextPad={currentSlide.data.n < pads.length ? pads[currentSlide.data.n] : undefined}
              bookmarked={bookmarks.includes(currentSlide.data.n)}
              focusMode={focusMode}
              onToggleBookmark={() => toggleBookmark(currentSlide.data.n)}
              onSelectRaga={openIndexWithRaga}
              onOpenIndex={() => go(INDEX_INDEX)}
              onGoPrev={prev}
              onGoNext={next}
            />
          )}

          {currentSlide.type === "toc" && <TocView items={tocItems} onGo={go} />}

          {currentSlide.type === "pad-index" && (
            <PadIndexView
              pads={pads}
              padStart={PAD_START}
              bookmarks={bookmarks}
              search={search}
              selectedRaga={selectedRaga}
              onlyBookmarked={onlyBookmarked}
              onSearchChange={setSearch}
              onRagaChange={setSelectedRaga}
              onOnlyBookmarkedChange={setOnlyBookmarked}
              onToggleBookmark={toggleBookmark}
              onGo={go}
            />
          )}
        </div>
      </main>

      {/* Quiet Floating Bottom Reader Navigator (Hidden in Focus Mode) */}
      {!focusMode && (
        <nav
          aria-label="Reader pagination"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md px-2.5 py-1.5 shadow-[var(--shadow-float)] no-print max-w-[calc(100vw-24px)] reader-pagination"
        >
          <button
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous page"
            className="h-8 w-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[var(--ink-primary)] transition cursor-pointer disabled:cursor-default"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>

          <span className="font-ui text-xs tabular-nums text-[var(--ink-secondary)] min-w-[3.75rem] text-center select-none">
            {index + 1} <span className="text-[var(--ink-subtle)]">/ {total}</span>
          </span>

          <button
            onClick={next}
            disabled={index === total - 1}
            aria-label="Next page"
            className="h-8 w-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[var(--ink-primary)] transition cursor-pointer disabled:cursor-default"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>

          <span className="w-px h-4 bg-[var(--border-subtle)] mx-0.5" aria-hidden />

          <button
            onClick={() => go(INDEX_INDEX)}
            title="Open Pad Index & Search"
            className="px-2.5 h-8 rounded-full font-dev text-xs sm:text-[13px] text-[var(--ink-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition whitespace-nowrap cursor-pointer"
          >
            ८४ पद
          </button>

          <button
            onClick={openBookmarks}
            title={`Saved bookmarks (${bookmarks.length})`}
            aria-label={`Open saved bookmarks (${bookmarks.length})`}
            className={`relative h-8 px-2 rounded-full inline-flex items-center gap-1 font-ui text-xs transition cursor-pointer ${
              bookmarks.length > 0
                ? "text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                : "text-[var(--ink-subtle)] hover:bg-[var(--bg-surface-warm)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <BookmarkIcon className="h-3.5 w-3.5" filled={bookmarks.length > 0} />
            {bookmarks.length > 0 && <span className="tabular-nums text-[11px]">{bookmarks.length}</span>}
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const n = Number(jump.trim());
              if (Number.isInteger(n) && n >= 1 && n <= 84) {
                go(PAD_START + n - 1);
              }
              setJump("");
            }}
            className="hidden sm:flex items-center pl-1"
          >
            <input
              type="text"
              inputMode="numeric"
              value={jump}
              onChange={(e) => setJump(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder="पद #"
              aria-label="Jump to pada number 1 to 84"
              className="w-14 h-7 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-center font-ui text-xs tabular-nums text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] outline-none transition"
            />
          </form>
        </nav>
      )}

      {/* Slide-over Contents & Quick Jump Drawer */}
      <ReaderDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentIndex={index}
        tocIndex={TOC_INDEX}
        padIndexIndex={INDEX_INDEX}
        padStart={PAD_START}
        extraStart={EXTRA_START}
        introSlides={introSlides}
        extraSlides={extraSlides}
        pads={pads}
        bookmarks={bookmarks}
        onGo={go}
      />
    </div>
  );
}
