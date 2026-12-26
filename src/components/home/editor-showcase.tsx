"use client";

import { useState, type CSSProperties } from "react";

import { cn } from "@/lib/cn";

const slides = [
  { lang: "en", dir: "ltr", label: "English", text: "Make room for better ideas." },
  { lang: "ar", dir: "rtl", label: "العربية", text: "مساحة أوسع لأفكار أفضل." },
] as const;

const streamLines = ["w-28", "w-20", "w-24"];

/** A small slide editor whose layout mirrors when the language changes. */
export function EditorShowcase() {
  const [activeLang, setActiveLang] = useState<(typeof slides)[number]["lang"]>("en");
  const activeDir = activeLang === "ar" ? "rtl" : "ltr";

  return (
    <figure className="showcase relative mx-auto w-full max-w-2xl pb-14">
      <div className="showcase-window card border-line-strong overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b px-4 py-2.5">
          <figcaption className="text-muted text-sm">Slide editor</figcaption>
          <div
            role="group"
            aria-label="Slide language"
            className="rounded-pill bg-canvas flex border p-1"
          >
            {slides.map(({ lang, label }) => (
              <button
                key={lang}
                type="button"
                lang={lang}
                aria-pressed={lang === activeLang}
                onClick={() => setActiveLang(lang)}
                className={cn(
                  "rounded-pill h-9 px-4 text-sm transition-colors duration-200",
                  lang === activeLang ? "bg-accent text-accent-ink" : "text-muted hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div data-dir={activeDir} className="bg-canvas-subtle p-3 sm:p-5">
          <div className="showcase-slide">
            <div aria-hidden="true" className="showcase-art" />
            {slides.map(({ lang, dir, text }) => (
              <div
                key={lang}
                lang={lang}
                dir={dir}
                data-active={lang === activeLang}
                className="showcase-copy"
              >
                <p className="selection max-w-[11ch] text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
                  {text}
                </p>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="showcase-thumbs mt-4 grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="showcase-thumb" />
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="card border-line-strong bg-surface-raised absolute bottom-0 -left-2 p-4 sm:-left-6"
      >
        <p className="text-muted mb-3 text-xs">Assistant</p>
        <div className="flex flex-col gap-2">
          {streamLines.map((width, index) => (
            <div
              key={width}
              className={cn("stream-line", width)}
              style={{ "--stream-index": index } as CSSProperties}
            />
          ))}
        </div>
      </div>
    </figure>
  );
}
