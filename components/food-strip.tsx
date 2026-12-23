"use client";

import { useState } from "react";

const FOODS = ["Jollof", "Suya", "Shawarma", "Amala", "Small chops"];

export function FoodStrip() {
  const [paused, setPaused] = useState(false);
  // Repeated so the strip is wider than any screen; the second half makes the loop seamless.
  const half = [...FOODS, ...FOODS, ...FOODS];
  return (
    <div className="strip on-dark relative z-[2] flex overflow-hidden bg-charcoal text-cream" data-paused={paused}>
      <p className="sr-only">{FOODS.join(", ")}</p>
      <div className="min-w-0 flex-1 overflow-hidden py-4 lg:py-6" aria-hidden>
        <div className="strip-track">
          {[...half, ...half].map((food, i) => (
            <span
              key={i}
              className="flex items-center whitespace-nowrap text-2xl font-extrabold tracking-[-0.03em] lg:text-4xl"
            >
              {food}
              <span className="mx-5 block size-2.5 rounded-full bg-plantain lg:mx-8 lg:size-3" />
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play moving food names" : "Pause moving food names"}
        className="grid w-14 shrink-0 cursor-pointer place-items-center bg-plantain text-charcoal focus-visible:-outline-offset-4 focus-visible:outline-charcoal motion-reduce:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
          {paused ? <path d="M6 3l15 9-15 9z" /> : <path d="M5 3h5v18H5zM14 3h5v18h-5z" />}
        </svg>
      </button>
    </div>
  );
}
