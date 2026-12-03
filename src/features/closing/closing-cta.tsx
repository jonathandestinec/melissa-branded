import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";

/**
 * The farewell at the bottom of the homepage: a huddle of friends under a halftone
 * and a dark fade, one long line about staying with the client, and the way in.
 */
export function ClosingCta() {
  return (
    <section
      aria-labelledby="farewell-title"
      className="relative isolate flex min-h-[640px] flex-col overflow-hidden sm:min-h-[760px] lg:min-h-[900px]"
    >
      <Image
        src="/photos/huddle.jpg"
        alt="Friends in a huddle look down at the camera, smiling, palm leaves and sky behind them"
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_38%] saturate-[.92]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-45 mix-blend-multiply"
        style={{
          backgroundImage: "radial-gradient(rgb(0 0 0 / .55) 1px, transparent 1.6px)",
          backgroundSize: "5px 5px",
        }}
      />
      <div aria-hidden="true" className="grain absolute inset-0 -z-10 opacity-30" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgb(14 14 16 / .35) 0%, rgb(14 14 16 / .05) 26%, rgb(14 14 16 / .5) 55%, #0b0b0c 100%)",
        }}
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pt-24 pb-14 sm:px-10 sm:pt-28 lg:px-16 lg:pb-20">
        <p className="text-[24px] leading-[0.9] font-extrabold tracking-[-0.045em] sm:text-[30px]">
          melissa
          <br />
          branded
        </p>

        <div className="mt-auto">
          <Reveal>
            <h2
              id="farewell-title"
              className="max-w-[900px] text-[38px] leading-[1.02] font-normal! tracking-[-0.045em] sm:text-[56px] lg:text-[76px]"
            >
              <span className="font-bold italic">We are not just your printers,</span> but a studio
              that knows you, grows with you and stays with you
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-col-reverse items-start gap-8 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
            <svg
              width="64"
              height="64"
              viewBox="0 0 72 72"
              aria-hidden="true"
              className="animate-spin-slow size-12 motion-reduce:animate-none sm:size-[72px]"
            >
              <g stroke="#ef6c1a" strokeWidth="13" strokeLinecap="round">
                <path d="M36 8v56M8 36h56M16 16l40 40M56 16L16 56" />
              </g>
            </svg>
            <Link
              href="/enquire"
              className="group rounded-pill text-coal flex h-14 items-center gap-4 bg-[#ffe3cf] pr-1.5 pl-6 text-[17px] font-semibold transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-white sm:h-[66px] sm:pr-2 sm:pl-[30px] sm:text-xl"
            >
              Start your brand
              <span className="bg-coal flex size-11 items-center justify-center rounded-full sm:size-[50px]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
