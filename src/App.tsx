import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pads } from "./data/pads";
import { extraSlides, introSlides, type InfoSlide } from "./data/info";
import type { Pad } from "./data/pads";

type Slide =
  | { type: "info"; data: InfoSlide }
  | { type: "pad"; data: Pad }
  | { type: "toc" }
  | { type: "pad-index" };

const INTRO_COUNT = introSlides.length; // 16
const TOC_INDEX = INTRO_COUNT; // 16
const INDEX_INDEX = INTRO_COUNT + 1; // 17
const PAD_START = INTRO_COUNT + 2; // 18
const EXTRA_START = PAD_START + pads.length;

function buildSlides(): Slide[] {
  return [
    ...introSlides.map((d) => ({ type: "info" as const, data: d })),
    { type: "toc" },
    { type: "pad-index" },
    ...pads.map((d) => ({ type: "pad" as const, data: d })),
    ...extraSlides.map((d) => ({ type: "info" as const, data: d })),
  ];
}

const LOTUS = (
  <svg viewBox="0 0 64 64" className="h-7 w-7 text-[#d4af37]" fill="currentColor" aria-hidden>
    <path d="M32 8c2 8 4 14 0 22-4-8-2-14 0-22zm0 48c-2-8-4-14 0-22 4 8 2 14 0 22zM8 32c8-2 14-4 22 0-8 4-14 2-22 0zm48 0c-8 2-14 4-22 0 8-4 14-2 22 0z" opacity=".9" />
    <path d="M16 16c7 4 12 9 16 16-7-4-12-9-16-16zm32 32c-7-4-12-9-16-16 7 4 12 9 16 16zM48 16c-7 4-12 9-16 16 7-4 12-9 16-16zM16 48c7-4 12-9 16-16-7 4-12 9-16 16z" opacity=".7" />
    <circle cx="32" cy="32" r="5" />
  </svg>
);

function Corner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden>
      <path d="M8 72V28c0-11 9-20 20-20h44" stroke="#d4af37" strokeWidth="1.4" />
      <path d="M18 72V34c0-7 6-13 13-13h41" stroke="#f0d78c" strokeWidth="0.7" opacity="0.7" />
      <circle cx="28" cy="28" r="2.2" fill="#d4af37" />
    </svg>
  );
}

function GoldRule() {
  return (
    <div className="flex items-center gap-3 my-3">
      <div className="gold-line-thick flex-1" />
      <span className="text-[#d4af37] text-xs tracking-[0.4em]">✦</span>
      <div className="gold-line-thick flex-1" />
    </div>
  );
}

function TitleSlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a050c] via-[#1a050c]/70 to-[#1a050c]/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#1a050c_80%)]" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="font-dev text-[#f0d78c] tracking-[0.35em] text-sm md:text-base mb-4">{s.kicker}</p>
        {LOTUS}
        <h1 className="font-dev gold-text mt-4 text-5xl md:text-7xl lg:text-8xl leading-tight">{s.titleHi}</h1>
        <p className="mt-2 font-title text-[#f0d78c] text-lg md:text-2xl tracking-[0.25em]">{s.titleEn}</p>
        <GoldRule />
        <p className="font-dev text-[#fbf4e6] text-lg md:text-2xl max-w-3xl">{s.bodyHi}</p>
        <p className="mt-2 italic text-[#f0d78c]/80 text-base md:text-lg max-w-2xl">{s.bodyEn}</p>
        <p className="mt-8 font-dev text-[#d4af37] text-sm tracking-widest">जय श्री राधावल्लभ लाल · राधे राधे</p>
      </div>
    </div>
  );
}

function MantraSlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1a050c]">
      {s.image && (
        <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a050c] via-[#2a0814]/90 to-[#0e4a4a]/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 md:px-16 text-center">
        <p className="font-dev text-[#d4af37] tracking-[0.4em] text-sm mb-2">{s.kicker}</p>
        <h2 className="font-dev text-3xl md:text-5xl text-[#f0d78c]">{s.titleHi}</h2>
        <p className="italic text-[#fbf4e6]/70 mt-1">{s.titleEn}</p>
        <GoldRule />
        <blockquote className="font-dev text-xl md:text-3xl leading-relaxed text-[#fff8ee] max-w-4xl">
          {s.quoteHi}
        </blockquote>
        <p className="mt-4 max-w-3xl italic text-[#f0d78c] text-base md:text-lg">{s.quoteEn}</p>
        {s.bodyHi && (
          <p className="mt-8 font-dev text-[#fbf4e6]/90 max-w-3xl text-lg">{s.bodyHi}</p>
        )}
      </div>
    </div>
  );
}

function CardsSlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1a050c]">
      {s.image && (
        <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a050c]/80 to-[#1a050c]" />
      <div className="relative z-10 flex h-full flex-col px-6 md:px-14 py-10 md:py-12">
        <p className="font-dev text-[#d4af37] tracking-[0.35em] text-xs md:text-sm">{s.kicker}</p>
        <h2 className="font-dev text-3xl md:text-5xl text-[#f0d78c] mt-1">{s.titleHi}</h2>
        <p className="italic text-[#fbf4e6]/70">{s.titleEn}</p>
        {s.bodyHi && (
          <p className="font-dev mt-4 text-[#fff8ee] text-base md:text-lg max-w-4xl leading-relaxed">{s.bodyHi}</p>
        )}
        {s.bodyEn && <p className="mt-1 italic text-[#f0d78c]/80 text-sm md:text-base max-w-4xl">{s.bodyEn}</p>}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 flex-1 min-h-0">
          {s.cards?.map((c) => (
            <div
              key={c.hi}
              className="rounded-2xl border border-[#d4af37]/40 bg-[#2a0814]/70 backdrop-blur-sm p-4 md:p-5 flex flex-col"
            >
              {c.note && (
                <span className="text-[#d4af37] text-[10px] tracking-[0.3em] uppercase mb-2">{c.note}</span>
              )}
              <h3 className="font-dev text-xl md:text-2xl text-[#f0d78c]">{c.hi}</h3>
              <p className="mt-2 text-[#fbf4e6]/85 text-sm md:text-base leading-relaxed">{c.en}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StorySlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1a050c]">
      <div className="grid h-full grid-cols-1 lg:grid-cols-5">
        <div className="relative hidden lg:block lg:col-span-2">
          {s.image && (
            <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a050c]" />
        </div>
        <div className="lg:col-span-3 flex flex-col justify-center px-6 md:px-12 py-10 overflow-y-auto verse-scroll">
          <p className="font-dev text-[#d4af37] tracking-[0.35em] text-xs md:text-sm">{s.kicker}</p>
          <h2 className="font-dev text-2xl md:text-4xl text-[#f0d78c] mt-2 leading-snug">{s.titleHi}</h2>
          <p className="italic text-[#fbf4e6]/70 mt-1">{s.titleEn}</p>
          <GoldRule />
          <p className="font-dev text-[#fff8ee] text-base md:text-lg leading-[1.9]">{s.bodyHi}</p>
          <p className="mt-4 italic text-[#f0d78c]/85 text-sm md:text-base leading-relaxed">{s.bodyEn}</p>
        </div>
      </div>
    </div>
  );
}

function QuoteSlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1a050c]">
      {s.image && (
        <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      )}
      <div className="absolute inset-0 bg-[#1a050c]/75" />
      <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-20">
        <p className="font-dev text-[#d4af37] tracking-[0.35em] text-sm">{s.kicker}</p>
        <h2 className="font-dev text-3xl md:text-5xl text-[#f0d78c] mt-2">{s.titleHi}</h2>
        <p className="italic text-[#fbf4e6]/70">{s.titleEn}</p>
        <GoldRule />
        <blockquote className="font-dev text-xl md:text-3xl text-[#fff8ee] leading-relaxed max-w-4xl">
          {s.quoteHi}
        </blockquote>
        <p className="mt-3 italic text-[#f0d78c] max-w-4xl">{s.quoteEn}</p>
        {s.quoteBy && <p className="mt-2 text-[#d4af37] text-sm tracking-widest">— {s.quoteBy}</p>}
        {s.bodyHi && <p className="font-dev mt-6 text-[#fbf4e6] max-w-4xl leading-relaxed">{s.bodyHi}</p>}
        {s.bodyEn && <p className="mt-2 italic text-[#f0d78c]/80 max-w-4xl text-sm md:text-base">{s.bodyEn}</p>}
      </div>
    </div>
  );
}

function ListSlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1a050c]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#5c102533,transparent_50%)]" />
      <div className="relative z-10 flex h-full flex-col px-6 md:px-14 py-10 overflow-y-auto verse-scroll">
        <p className="font-dev text-[#d4af37] tracking-[0.35em] text-sm">{s.kicker}</p>
        <h2 className="font-dev text-3xl md:text-5xl text-[#f0d78c] mt-1">{s.titleHi}</h2>
        <p className="italic text-[#fbf4e6]/70">{s.titleEn}</p>
        {s.quoteHi && (
          <p className="font-dev mt-4 text-[#fff8ee] text-base md:text-lg leading-relaxed max-w-4xl">{s.quoteHi}</p>
        )}
        {s.quoteEn && (
          <p className="italic text-[#f0d78c]/80 text-sm md:text-base mt-1 max-w-4xl">{s.quoteEn}</p>
        )}
        <div className="mt-6 space-y-4">
          {s.points?.map((p, i) => (
            <div key={i} className="flex gap-4 border-l-2 border-[#d4af37]/50 pl-4">
              <span className="font-title text-[#d4af37] text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-dev text-[#fff8ee] text-base md:text-lg leading-relaxed">{p.hi}</p>
                <p className="italic text-[#f0d78c]/80 text-sm md:text-base mt-1">{p.en}</p>
              </div>
            </div>
          ))}
        </div>
        {s.bodyHi && <p className="font-dev mt-6 text-[#fbf4e6] leading-relaxed">{s.bodyHi}</p>}
        {s.bodyEn && <p className="mt-2 italic text-[#f0d78c]/80 text-sm">{s.bodyEn}</p>}
      </div>
    </div>
  );
}

function ClosingSlide({ s }: { s: InfoSlide }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {s.image && <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a050c] via-[#1a050c]/80 to-[#1a050c]/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="font-dev text-[#d4af37] tracking-[0.4em] text-sm">{s.kicker}</p>
        {LOTUS}
        <h2 className="font-dev gold-text text-4xl md:text-6xl mt-4">{s.titleHi}</h2>
        <p className="italic text-[#f0d78c] mt-1">{s.titleEn}</p>
        <GoldRule />
        <p className="font-dev text-[#fff8ee] text-base md:text-xl leading-[2] max-w-4xl">{s.quoteHi}</p>
        <p className="mt-6 font-dev text-[#d4af37] text-xl md:text-2xl">{s.bodyHi}</p>
        <p className="mt-8 text-[#f0d78c]/70 text-sm">
          श्री हित हरिवंश महाप्रभु · वृन्दावन · राधावल्लभ सम्प्रदाय
        </p>
      </div>
    </div>
  );
}

function InfoView({ s }: { s: InfoSlide }) {
  if (s.kind === "title") return <TitleSlide s={s} />;
  if (s.kind === "mantra") return <MantraSlide s={s} />;
  if (s.kind === "cards") return <CardsSlide s={s} />;
  if (s.kind === "story") return <StorySlide s={s} />;
  if (s.kind === "quote") return <QuoteSlide s={s} />;
  if (s.kind === "list") return <ListSlide s={s} />;
  return <ClosingSlide s={s} />;
}

function PadSlide({ p }: { p: Pad }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1a050c]">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,#5c1025,transparent_40%),radial-gradient(circle_at_80%_80%,#0e4a4a55,transparent_40%)]" />
      <div className="relative z-10 h-full flex flex-col px-4 sm:px-8 md:px-12 py-6 md:py-8">
        <div className="flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 md:h-16 md:w-16 rounded-full border-2 border-[#d4af37] flex items-center justify-center bg-[#2a0814] shadow-[0_0_24px_#d4af3733]">
              <span className="font-title text-[#f0d78c] text-xl md:text-2xl">{p.n}</span>
            </div>
            <div>
              <p className="text-[#d4af37] text-[10px] md:text-xs tracking-[0.35em]">
                पद {p.n} / ८४ · राग {p.raag}
              </p>
              <h2 className="font-dev text-xl md:text-3xl text-[#f0d78c] leading-snug">{p.titleHi}</h2>
              <p className="italic text-[#fbf4e6]/70 text-sm">{p.titleEn}</p>
            </div>
          </div>
          {LOTUS}
        </div>
        <GoldRule />
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 overflow-hidden">
          <div className="rounded-2xl border border-[#d4af37]/30 bg-[#2a0814]/60 p-4 md:p-6 overflow-y-auto verse-scroll">
            <p className="text-[#d4af37] text-[10px] tracking-[0.4em] mb-3">मूल पद · ब्रजभाषा</p>
            <p className="font-dev text-[#fff8ee] text-lg md:text-2xl leading-[2.05] whitespace-pre-line">
              {p.pad}
            </p>
            <p className="mt-4 text-right font-dev text-[#d4af37] text-sm">॥ {p.n} ॥ जै श्री हित हरिवंश ॥</p>
          </div>
          <div className="rounded-2xl border border-[#d4af37]/20 bg-[#0e4a4a]/20 p-4 md:p-6 overflow-y-auto verse-scroll">
            <p className="text-[#d4af37] text-[10px] tracking-[0.4em] mb-2">भावार्थ</p>
            <p className="font-dev text-[#fff8ee] text-sm md:text-lg leading-relaxed">{p.arth}</p>
            <div className="gold-line my-4" />
            <p className="text-[#d4af37] text-[10px] tracking-[0.4em] mb-2">MEANING</p>
            <p className="italic text-[#f0d78c] text-sm md:text-base leading-relaxed">{p.meaning}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TocSlide({ go }: { go: (n: number) => void }) {
  const items = [
    { n: 0, hi: "मुखपृष्ठ", en: "Title" },
    { n: 1, hi: "मंगलाचरण", en: "Invocation" },
    { n: 2, hi: "ग्रन्थ परिचय", en: "The book" },
    { n: 3, hi: "चौरासी क्यों", en: "Why 84" },
    { n: 4, hi: "जन्म · बाढ़ ग्राम", en: "Birth" },
    { n: 5, hi: "बाल लीला", en: "Childhood" },
    { n: 6, hi: "दीक्षा · हित छाप", en: "Initiation" },
    { n: 7, hi: "वृन्दावन गमन", en: "To Vrindavan" },
    { n: 8, hi: "नरवाहन", en: "Narvahan" },
    { n: 9, hi: "अन्तर्धान", en: "Disappearance" },
    { n: 10, hi: "सम्प्रदाय", en: "Sampradaya" },
    { n: 11, hi: "राधा तत्त्व", en: "Radha supreme" },
    { n: 12, hi: "सहचरी भाव", en: "Sakhi bhava" },
    { n: 13, hi: "रचनाएँ", en: "Works" },
    { n: 14, hi: "चौदह राग", en: "Fourteen ragas" },
    { n: 15, hi: "महिमा", en: "Mahatmya" },
    { n: INDEX_INDEX, hi: "पद अनुक्रमणिका", en: "Pad index" },
    { n: PAD_START, hi: "पद १ से आरम्भ", en: "Begin pads" },
    { n: EXTRA_START, hi: "अष्टयाम सेवा", en: "Ashtayam" },
    { n: EXTRA_START + 5, hi: "जयकारा", en: "Jaykara" },
  ];
  return (
    <div className="h-full w-full bg-[#1a050c] px-6 md:px-14 py-10 overflow-y-auto verse-scroll">
      <p className="font-dev text-[#d4af37] tracking-[0.35em] text-sm">अनुक्रमणिका</p>
      <h2 className="font-dev text-4xl md:text-5xl text-[#f0d78c] mt-1">विषय-क्रम</h2>
      <p className="italic text-[#fbf4e6]/70 mb-6">Contents of this presentation</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {items.map((it) => (
          <button
            key={it.n + it.hi}
            onClick={() => go(it.n)}
            className="text-left rounded-xl border border-[#d4af37]/25 bg-[#2a0814]/50 px-4 py-3 hover:border-[#d4af37] hover:bg-[#5c1025]/40 transition"
          >
            <span className="text-[#d4af37] text-xs mr-2">{String(it.n + 1).padStart(2, "0")}</span>
            <span className="font-dev text-[#fff8ee]">{it.hi}</span>
            <span className="block text-[#f0d78c]/70 text-xs italic ml-8">{it.en}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function PadIndexSlide({ go }: { go: (n: number) => void }) {
  return (
    <div className="h-full w-full bg-[#1a050c] px-4 md:px-10 py-8 overflow-y-auto verse-scroll">
      <p className="font-dev text-[#d4af37] tracking-[0.35em] text-sm">८४ पद</p>
      <h2 className="font-dev text-3xl md:text-4xl text-[#f0d78c]">पद अनुक्रमणिका · Pad Index</h2>
      <p className="italic text-[#fbf4e6]/70 mb-4 text-sm">किसी भी पद पर जाने के लिए चुनें</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {pads.map((p) => (
          <button
            key={p.n}
            onClick={() => go(PAD_START + p.n - 1)}
            className="text-left rounded-lg border border-[#d4af37]/20 bg-[#2a0814]/40 px-3 py-2 hover:border-[#d4af37] transition"
          >
            <span className="text-[#d4af37] font-title text-sm">{p.n}.</span>{" "}
            <span className="font-dev text-[#fff8ee] text-sm">{p.titleHi}</span>
            <span className="block text-[11px] text-[#f0d78c]/60 italic truncate">{p.titleEn}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const slides = useMemo(buildSlides, []);
  const total = slides.length;
  const [i, setI] = useState(0);
  const [menu, setMenu] = useState(false);
  const [jump, setJump] = useState("");
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (n: number) => {
      setI(Math.max(0, Math.min(total - 1, n)));
      setMenu(false);
    },
    [total],
  );
  const next = useCallback(() => go(i + 1), [go, i]);
  const prev = useCallback(() => go(i - 1), [go, i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
      else if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, total]);

  const slide = slides[i];
  const progress = ((i + 1) / total) * 100;

  return (
    <div
      className="h-screen w-screen overflow-hidden bg-[#1a050c] text-[#fbf4e6] select-none"
      onTouchStart={(e) => {
        touchX.current = e.changedTouches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (dx < -50) next();
        if (dx > 50) prev();
        touchX.current = null;
      }}
    >
      <div className="ornament-frame relative h-full w-full">
        <Corner className="absolute top-2 left-2 h-14 w-14 z-20 pointer-events-none" />
        <Corner className="absolute top-2 right-2 h-14 w-14 z-20 pointer-events-none rotate-90" />
        <Corner className="absolute bottom-2 left-2 h-14 w-14 z-20 pointer-events-none -rotate-90" />
        <Corner className="absolute bottom-2 right-2 h-14 w-14 z-20 pointer-events-none rotate-180" />

        <div className="absolute inset-3 md:inset-4 rounded-[18px] border border-[#d4af37]/35 overflow-hidden bg-[#1a050c]">
          <div key={i} className="h-full w-full fade-rise">
            {slide.type === "info" && <InfoView s={slide.data} />}
            {slide.type === "pad" && <PadSlide p={slide.data} />}
            {slide.type === "toc" && <TocSlide go={go} />}
            {slide.type === "pad-index" && <PadIndexSlide go={go} />}
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#2a0814] z-30">
        <div className="h-full bg-gradient-to-r from-[#c45c26] via-[#d4af37] to-[#f0d78c]" style={{ width: `${progress}%` }} />
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 md:gap-3 bg-[#1a050c]/80 backdrop-blur-md border border-[#d4af37]/40 rounded-full px-3 py-1.5">
        <button onClick={prev} className="h-9 w-9 rounded-full border border-[#d4af37]/50 text-[#f0d78c] hover:bg-[#d4af37]/20" aria-label="Previous">
          ‹
        </button>
        <span className="font-title text-[#d4af37] text-xs md:text-sm min-w-[4.5rem] text-center">
          {i + 1} / {total}
        </span>
        <button onClick={next} className="h-9 w-9 rounded-full border border-[#d4af37]/50 text-[#f0d78c] hover:bg-[#d4af37]/20" aria-label="Next">
          ›
        </button>
        <button
          onClick={() => setMenu((m) => !m)}
          className="ml-1 px-3 h-9 rounded-full border border-[#d4af37]/50 text-[#f0d78c] text-xs tracking-widest hover:bg-[#d4af37]/20"
        >
          MENU
        </button>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = Number(jump);
            if (n >= 1 && n <= 84) go(PAD_START + n - 1);
            setJump("");
          }}
          className="hidden sm:flex items-center"
        >
          <input
            value={jump}
            onChange={(e) => setJump(e.target.value)}
            placeholder="पद"
            className="w-14 h-8 bg-transparent border-b border-[#d4af37]/50 text-center text-[#f0d78c] text-sm outline-none"
          />
        </form>
      </div>

      {menu && (
        <div className="absolute inset-0 z-40 bg-[#1a050c]/90 backdrop-blur-sm flex">
          <div className="ml-auto w-full max-w-md h-full border-l border-[#d4af37]/30 bg-[#1a050c] p-6 overflow-y-auto toc-scroll">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-dev text-2xl text-[#f0d78c]">अनुक्रमणिका</h3>
              <button onClick={() => setMenu(false)} className="text-[#d4af37] text-2xl leading-none">
                ×
              </button>
            </div>
            <button onClick={() => go(0)} className="block w-full text-left py-2 font-dev text-[#fff8ee] hover:text-[#d4af37]">
              मुखपृष्ठ
            </button>
            <button onClick={() => go(TOC_INDEX)} className="block w-full text-left py-2 font-dev text-[#fff8ee] hover:text-[#d4af37]">
              विषय-क्रम
            </button>
            <button onClick={() => go(INDEX_INDEX)} className="block w-full text-left py-2 font-dev text-[#fff8ee] hover:text-[#d4af37]">
              ८४ पद सूची
            </button>
            <div className="gold-line my-3" />
            <p className="text-[#d4af37] text-xs tracking-[0.3em] mb-2">जीवन व तत्त्व</p>
            {introSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => go(idx)}
                className={`block w-full text-left py-1.5 font-dev text-sm ${i === idx ? "text-[#d4af37]" : "text-[#fff8ee]/80"} hover:text-[#d4af37]`}
              >
                {s.titleHi}
              </button>
            ))}
            <div className="gold-line my-3" />
            <p className="text-[#d4af37] text-xs tracking-[0.3em] mb-2">पद १–८४</p>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {pads.map((p) => (
                <button
                  key={p.n}
                  onClick={() => go(PAD_START + p.n - 1)}
                  className={`h-8 rounded text-xs ${i === PAD_START + p.n - 1 ? "bg-[#d4af37] text-[#1a050c]" : "border border-[#d4af37]/30 text-[#f0d78c]"}`}
                >
                  {p.n}
                </button>
              ))}
            </div>
            <div className="gold-line my-3" />
            {extraSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => go(EXTRA_START + idx)}
                className="block w-full text-left py-1.5 font-dev text-sm text-[#fff8ee]/80 hover:text-[#d4af37]"
              >
                {s.titleHi}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
