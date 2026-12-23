import Link from "next/link";
import { Fragment } from "react";
import { FoodStrip } from "@/components/food-strip";
import {
  DoorScene,
  DoorstepScene,
  HeroRider,
  MapScene,
  PhoneScene,
} from "@/components/illustrations";
import { Logo, MarkCrop } from "@/components/logo";
import { RoleBlocks } from "@/components/role-blocks";
import { SiteFooter } from "@/components/site-footer";
import { TheRun } from "@/components/the-run";
import { WaitlistForm } from "@/components/waitlist-form";
import { WaitlistProvider } from "@/components/waitlist-provider";

/** Grouped so the desktop headline always breaks as: Good food / is on / the run. */
const HEADLINE = [["Good", "food"], ["is", "on"], ["the", "run."]];

const STOPS = [
  {
    title: "Pick your food",
    line: "Browse local restaurants and stores, then choose what you're craving.",
    Scene: PhoneScene,
    // Desktop only: column widths push the route from side to side.
    grid: "lg:grid-cols-[6fr_140px_5fr]",
    flip: false,
  },
  {
    title: "Track your rider live",
    line: "Watch your order move on the map, from the kitchen to your street.",
    Scene: MapScene,
    grid: "lg:grid-cols-[9fr_140px_13fr]",
    flip: true,
  },
  {
    title: "Open the door",
    line: "Your rider is outside. Collect your food and chop.",
    Scene: DoorScene,
    grid: "lg:grid-cols-[13fr_140px_9fr]",
    flip: false,
  },
];

export default function Home() {
  return (
    <WaitlistProvider>
      <a
        href="#join-form"
        className="sr-only z-50 bg-charcoal px-5 py-4 font-semibold text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the waitlist form
      </a>

      <main className="relative overflow-x-clip">
        <TheRun />

        {/* 1. Hero */}
        <section className="grid lg:min-h-[calc(100svh-96px)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <div className="relative z-[2] flex flex-col px-4 pb-6 pt-4 sm:px-8 lg:px-12 lg:pb-12 lg:pt-8 xl:pl-20">
            <Logo className="h-8 self-start lg:h-11" />
            <h1
              aria-label="Good food is on the run."
              className="mt-5 text-[clamp(2.75rem,12.2vw,5.5rem)] lg:mt-auto lg:pt-8 lg:text-[clamp(4rem,min(7.6vw,13vh),6rem)]"
            >
              {HEADLINE.map((group, line) => (
                <span key={line} aria-hidden className="lg:block">
                  {group.map((word, i) => (
                    <Fragment key={word}>
                      <span className="word" style={{ "--i": line * 2 + i } as React.CSSProperties}>
                        <span>{word}</span>
                      </span>{" "}
                    </Fragment>
                  ))}
                </span>
              ))}
            </h1>
            <p className="mt-3 max-w-[46ch] text-base leading-normal lg:mt-6 lg:text-lg">
              Chop Runz is bringing your favourite restaurants and stores to your door. Join the waitlist and be first
              to order.
            </p>
            <div className="settle mt-4 w-full max-w-xl lg:mb-auto lg:mt-7">
              <WaitlistForm placement="hero" />
            </div>
          </div>

          <div className="relative bg-plantain">
            {/* Stays in view on desktop when the form opens and the hero grows. */}
            <div className="relative flex h-[320px] items-end overflow-hidden sm:h-[440px] lg:sticky lg:top-0 lg:h-[calc(100svh-96px)] lg:min-h-[560px]">
            <MarkCrop className="-top-[8%] left-[14%] h-[135%] w-auto max-w-none text-plantain-deep" />
            <div className="absolute inset-x-0 bottom-0 h-7 bg-charcoal lg:h-12" />
            <div className="ride-in relative mx-auto mb-[22px] w-[80%] max-w-[400px] lg:mb-10 lg:w-[84%] lg:max-w-[640px]">
              <HeroRider className="h-auto w-full" />
            </div>
            </div>
            <span data-route-lane className="absolute left-[42px] top-full size-px lg:left-1/2" />
          </div>
        </section>

        <FoodStrip />

        {/* 2. How it works */}
        <section aria-labelledby="how" className="px-4 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-40 lg:pt-28">
          <div className="mx-auto max-w-[1280px]">
            <h2 id="how" className="relative z-[2] pl-[68px] text-[2.5rem] lg:max-w-[45%] lg:pl-0 lg:text-[3.5rem]">
              How it works
            </h2>
            <ol className="mt-12 grid gap-20 lg:mt-24 lg:gap-52">
              {STOPS.map(({ title, line, Scene, grid, flip }, i) => (
                <li
                  key={title}
                  data-stop
                  className={`grid grid-cols-[52px_minmax(0,1fr)] gap-x-4 lg:items-center lg:gap-x-10 ${grid}`}
                >
                  <div
                    data-route-lane
                    className="col-start-1 row-span-2 row-start-1 self-stretch lg:col-start-2 lg:row-span-1"
                  >
                    <span
                      data-marker
                      data-pop="marker"
                      aria-hidden
                      className="relative z-[2] grid size-[52px] place-items-center bg-pepper text-2xl font-extrabold text-white lg:top-1/2 lg:mx-auto lg:-mt-10 lg:size-20 lg:text-4xl"
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div className={`relative z-[2] row-start-1 ${flip ? "lg:col-start-1" : "lg:col-start-3"}`}>
                    <h3 className="text-3xl lg:text-4xl">{title}</h3>
                    <p className="mt-3 max-w-[36ch] text-lg leading-normal">{line}</p>
                  </div>
                  <div
                    data-pop="scene"
                    className={`relative z-[2] col-start-2 row-start-2 mt-6 lg:row-start-1 lg:mt-0 ${flip ? "lg:col-start-3" : "lg:col-start-1"}`}
                  >
                    <Scene className="h-auto w-full" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Three ways to join */}
        <section aria-labelledby="ways" data-stop className="bg-sand py-16 lg:py-28">
          <div className="grid grid-cols-[68px_minmax(0,1fr)] pl-4 sm:pl-8 lg:grid-cols-[140px_minmax(0,1fr)] lg:pl-12">
            <div data-route-lane className="self-stretch">
              <span
                data-marker
                data-pop="marker"
                aria-hidden
                className="relative z-[2] block size-[52px] bg-pepper p-3 lg:mx-auto lg:size-20 lg:p-5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
                  <path d="M12 1v22M12 12 3 3M12 12l9-9" />
                </svg>
              </span>
            </div>
            <div className="relative z-[2]">
              <h2 id="ways" className="pr-4 text-[2.5rem] lg:text-[3.5rem]">
                Three ways to join
              </h2>
              <div className="mt-8 lg:mt-14">
                <RoleBlocks />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Final form, where the rider arrives */}
        <section aria-labelledby="join" className="on-red relative overflow-clip bg-pepper text-white">
          <MarkCrop className="-right-[22%] -top-[6%] h-[70%] w-auto max-w-none text-pepper-deep lg:-right-[8%] lg:-top-[12%] lg:h-[135%]" />
          <div className="grid gap-y-8 px-4 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-x-16 lg:px-12 lg:py-20">
            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-[52px_minmax(0,1fr)] gap-x-4 lg:grid-cols-[140px_minmax(0,1fr)] lg:gap-x-0">
                <div data-route-lane />
                <div className="relative z-[2]">
                  <h2 id="join" className="text-[2.5rem] lg:text-[3.5rem]">
                    Save your spot at the door
                  </h2>
                  <p className="mt-4 max-w-[36ch] text-lg leading-normal">
                    Tell us how you want to join. We&apos;ll contact you when we launch.
                  </p>
                </div>
              </div>
              <div className="relative pt-8 lg:mt-auto">
                {/* A yellow block, so the red scooter stands out when it arrives. */}
                <div className="absolute -inset-x-4 bottom-0 top-0 bg-plantain sm:-inset-x-8 lg:-left-12 lg:right-0" />
                <div className="relative max-w-[600px]">
                  <DoorstepScene className="relative z-[2] h-auto w-full" />
                  <span data-route-end className="absolute left-[33%] top-[95%] size-px" />
                </div>
                <div className="absolute -inset-x-4 bottom-0 h-3 bg-charcoal sm:-inset-x-8 lg:-left-12 lg:right-0" />
              </div>
            </div>
            <div
              id="join-form"
              tabIndex={-1}
              role="group"
              aria-label="Waitlist form"
              className="relative z-[2] scroll-mt-4 self-end outline-none"
            >
              <WaitlistForm placement="final" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter privacyLink={<Link href="/privacy">Privacy</Link>} />
    </WaitlistProvider>
  );
}
