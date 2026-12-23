"use client";

import { useEffect, useRef } from "react";
import { Rider } from "./illustrations";

/**
 * THE RUN: one delivery route down the whole page.
 *
 * The path is measured from the page itself, so it fits every screen:
 *   [data-route-lane]  a clear column the route passes straight through
 *   [data-stop]        its scene pops in as the rider approaches, its marker as they arrive
 *   [data-route-end]   the doorstep, where the rider parks
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const SAMPLE_PX = 10;
/** How far down the screen the rider sits while scrolling. */
const RIDER_SCREEN_POSITION = 0.6;
/** The rider has arrived once the doorstep is this far down the screen. */
const DOORSTEP_SCREEN_POSITION = 0.88;

type Sample = { len: number; x: number; y: number; v: number };
type Route = {
  total: number;
  samples: Sample[];
  /** Where the last section starts; its artwork needs the white delivery box. */
  home: number;
  stops: { el: Element; near: number; reached: number }[];
};

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function buildPath(main: HTMLElement): string | null {
  const origin = main.getBoundingClientRect();
  const end = main.querySelector("[data-route-end]")?.getBoundingClientRect();
  const lanes = [...main.querySelectorAll("[data-route-lane]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top };
  });
  if (!end || !lanes.length) return null;

  const endX = end.left - origin.left;
  const endY = end.top - origin.top;
  let d = "";
  lanes.forEach((lane, i) => {
    const previous = lanes[i - 1];
    if (previous) {
      const middle = (previous.bottom + lane.top) / 2;
      d += `C${previous.x} ${middle} ${lane.x} ${middle} ${lane.x} ${lane.top}`;
    } else {
      d += `M${lane.x} ${lane.top}`;
    }
    d += `L${lane.x} ${lane.bottom}`;
  });
  // Turn the last corner and pull up at the door.
  const last = lanes[lanes.length - 1];
  const radius = Math.min(48, Math.abs(endX - last.x));
  d += `L${last.x} ${endY - radius}Q${last.x} ${endY} ${last.x + radius} ${endY}L${endX} ${endY}`;
  return d;
}

export function TheRun() {
  const layerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const riderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const svg = svgRef.current;
    const rider = riderRef.current;
    const main = layer?.parentElement;
    if (!layer || !svg || !rider || !main) return;

    const paths = [...svg.querySelectorAll("path")];
    const drawn = paths.filter((p) => p.dataset.drawn !== undefined);
    let route: Route | null = null;

    const measure = () => {
      const d = buildPath(main);
      if (!d) return;
      svg.setAttribute("viewBox", `0 0 ${main.clientWidth} ${main.offsetHeight}`);
      paths.forEach((p) => p.setAttribute("d", d));

      const probe = document.createElementNS(SVG_NS, "path");
      probe.setAttribute("d", d);
      const total = probe.getTotalLength();
      const samples: Sample[] = [];
      // v is "scroll distance". It follows y, but keeps moving on flat stretches
      // so the rider never jumps.
      let v = 0;
      for (let len = 0; ; len = Math.min(total, len + SAMPLE_PX)) {
        const { x, y } = probe.getPointAtLength(len);
        const previous = samples[samples.length - 1];
        v = previous ? Math.max(y, previous.v + 0.4) : y;
        samples.push({ len, x, y, v });
        if (len >= total) break;
      }

      const top = main.getBoundingClientRect().top;
      const lengthAt = (y: number) => samples.find((s) => s.y >= y)?.len ?? total;
      const last = main.querySelector("[data-route-end]")?.closest("section");
      const home = last ? lengthAt(last.getBoundingClientRect().top - top) : total;
      const stops = [...main.querySelectorAll("[data-stop]")].map((el) => {
        const marker = (el.querySelector("[data-marker]") ?? el).getBoundingClientRect();
        return {
          el,
          near: lengthAt(el.getBoundingClientRect().top - top - 120),
          reached: lengthAt(marker.top + marker.height / 2 - top - 24),
        };
      });
      drawn.forEach((p) => (p.style.strokeDasharray = `${total} ${total}`));
      route = { total, samples, home, stops };
    };

    let facing = 1;
    const render = (len: number) => {
      if (!route) return;
      const { samples, total, stops } = route;
      const i = clamp(Math.floor(len / SAMPLE_PX), 0, Math.max(0, samples.length - 2));
      const a = samples[i];
      const b = samples[i + 1] ?? a;
      const t = b.len > a.len ? clamp((len - a.len) / (b.len - a.len), 0, 1) : 0;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      if (Math.abs(dx) > 1.5) facing = Math.sign(dx);
      // Lean into the curve without ever tipping over.
      const lean = clamp((Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI, 0, 90);
      const tilt = Math.abs(dx) < 1.5 ? 0 : Math.min(lean, 90 - lean, 22) * facing;

      drawn.forEach((p) => (p.style.strokeDashoffset = String(total - len)));
      rider.style.transform = `translate3d(${a.x + dx * t}px, ${a.y + dy * t}px, 0) rotate(${tilt}deg) scaleX(${facing})`;
      rider.style.setProperty("--facing", String(facing));
      rider.classList.toggle("is-home", len >= route.home);
      rider.style.opacity = len > 4 ? "1" : "0";
      stops.forEach(({ el, near, reached }) => {
        el.classList.toggle("is-near", len >= near);
        el.classList.toggle("is-reached", len >= reached);
      });
    };

    let disposed = false;
    let stopMotion: (() => void) | null = null;
    let refresh = () => {};

    const showFinal = () => {
      refresh = () => {
        measure();
        if (route) render(route.total);
      };
      refresh();
    };

    const startMotion = async () => {
      // Loaded after the page is interactive; the content never waits for it.
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || reduced.matches) return;
      gsap.registerPlugin(ScrollTrigger);

      const state = { len: 0 };
      const targetLength = () => {
        if (!route) return 0;
        const { samples, total } = route;
        const vh = window.innerHeight;
        const scroll = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        const lastV = samples[samples.length - 1].v;
        // Pull up at the door as soon as the doorstep is comfortably on screen, so the
        // rider is there while the form is being filled in.
        const arrival = Math.min(maxScroll, lastV - vh * DOORSTEP_SCREEN_POSITION);
        const gap = Math.max(0, lastV + 20 - (arrival + vh * RIDER_SCREEN_POSITION));
        const nearEnd = clamp((scroll - (arrival - vh)) / vh, 0, 1);
        const target = scroll + vh * RIDER_SCREEN_POSITION + gap * nearEnd;
        // Start from rest at the top, whatever the screen height.
        const startV = samples[0].v;
        const eased = startV + (target - startV) * clamp(scroll / 160, 0, 1);
        if (eased >= lastV) return total;
        let low = 0;
        let high = samples.length - 1;
        while (low < high) {
          const mid = (low + high) >> 1;
          if (samples[mid].v < eased) low = mid + 1;
          else high = mid;
        }
        return samples[low].len;
      };

      const ride = gsap.quickTo(state, "len", {
        duration: 0.45,
        ease: "power3",
        onUpdate: () => render(state.len),
      });

      measure();
      state.len = targetLength();
      render(state.len);
      main.classList.add("run-ready");

      const trigger = ScrollTrigger.create({
        // Open-ended, so it never needs ScrollTrigger.refresh() when the form opens.
        // A refresh would cancel the smooth scroll from the role cards.
        start: 0,
        end: 1e7,
        onUpdate: () => ride(targetLength()),
        onRefresh: () => ride(targetLength()),
      });
      refresh = () => {
        measure();
        render(Math.min(state.len, route?.total ?? 0));
        ride(targetLength());
      };
      stopMotion = () => {
        trigger.kill();
        gsap.killTweensOf(state);
        main.classList.remove("run-ready");
      };
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const begin = () => {
      stopMotion?.();
      stopMotion = null;
      if (reduced.matches) showFinal();
      else void startMotion().catch(showFinal);
    };

    // Start when the browser is idle, or as soon as the visitor scrolls.
    let started = false;
    const beginOnce = () => {
      if (started || disposed) return;
      started = true;
      window.removeEventListener("scroll", beginOnce);
      begin();
    };
    window.addEventListener("scroll", beginOnce, { passive: true });
    const timer = window.setTimeout(beginOnce, 1500);

    const onPreference = () => started && begin();
    reduced.addEventListener("change", onPreference);

    // The form opening, fonts loading and rotation all change the page height.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => refresh());
    });
    observer.observe(main);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", beginOnce);
      reduced.removeEventListener("change", onPreference);
      cancelAnimationFrame(frame);
      observer.disconnect();
      stopMotion?.();
    };
  }, []);

  return (
    // The road sits under the content, the rider rides over it.
    <div ref={layerRef} aria-hidden>
      <svg ref={svgRef} className="pointer-events-none absolute inset-0 z-[1] size-full" fill="none">
        <path stroke="var(--control)" strokeWidth="3" strokeDasharray="4 12" />
        <path data-drawn="" stroke="var(--charcoal)" strokeWidth="14" strokeDasharray="0 99999" />
        <path data-drawn="" stroke="var(--plantain)" strokeWidth="6" strokeDasharray="0 99999" />
      </svg>
      <div ref={riderRef} className="run-rider pointer-events-none z-[3]">
        <Rider />
      </div>
    </div>
  );
}
