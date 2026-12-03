"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ease } from "@/components/motion";
import { openAdvisor } from "@/features/advisor/open-advisor";
import { formatNaira } from "@/lib/format";
import type { Package } from "@/lib/types";

const BARS = [14, 26, 36, 22, 32, 16, 28, 38, 20, 30, 12, 24];
const BAR_DELAYS = [0.1, 0.3, 0.5, 0.2, 0.7, 0.4, 0.6, 0.15, 0.55, 0.35, 0.8, 0.25];

/** A collage piece that arrives on load, then floats on its own rhythm. */
function Piece({
  className,
  delay,
  float,
  children,
}: {
  className: string;
  delay: number;
  float: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, ease, delay }}
    >
      <div
        className="animate-float h-full w-full motion-reduce:animate-none"
        style={{ animationDelay: `-${float}s` }}
      >
        {children}
      </div>
    </motion.div>
  );
}

/**
 * The black hero card: headline and line on the left, a floating collage on the right
 * (a stock portrait card, a "Hello" bubble, Melissa's real hand fans on an orange card,
 * the advisor's voice pill and a round portrait). On phones the collage sits under
 * the words and keeps its proportions, because it scales with its own width.
 */
export function Hero({ packages }: { packages: Package[] }) {
  const from = packages[0]?.startingPrice;

  return (
    <section id="top" className="px-3 pt-[72px] sm:px-6 sm:pt-[88px] lg:px-10">
      <div className="relative mx-auto grid max-w-[1360px] overflow-hidden rounded-[28px] bg-black shadow-[0_0_0_1px_rgb(255_255_255/.07)] sm:rounded-[36px] lg:min-h-[620px] lg:grid-cols-2 xl:min-h-[680px] xl:grid-cols-[minmax(0,590fr)_minmax(0,770fr)]">
        <div className="relative z-10 flex flex-col px-6 pt-10 pb-8 sm:px-12 sm:pt-14 lg:pt-16 lg:pr-6 lg:pb-14 lg:pl-12 xl:pt-[70px] xl:pb-[70px] xl:pl-[73px]">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="text-[52px] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-[76px] lg:text-[clamp(52px,5.4vw,64px)] xl:text-[clamp(72px,6.6vw,96px)]"
          >
            One studio.
            <br />
            Every surface.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.25 }}
            className="mt-6 max-w-[470px] text-[17px] leading-[1.45] text-white/66 sm:mt-7 sm:text-[21px] lg:text-[18px] xl:text-[21px]"
          >
            Branding, printing and creative solutions that help businesses of every size look
            professional.{from ? ` Packages start from ${formatNaira(from)}.` : ""}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-3 lg:hidden"
          >
            <Link
              href="/enquire"
              className="bg-orange rounded-pill flex h-12 items-center px-6 text-[15px] font-semibold text-white"
            >
              Enquire
            </Link>
            <Link
              href="#work"
              className="rounded-pill flex h-12 items-center border border-white/25 px-6 text-[15px] font-medium text-white"
            >
              See our works
            </Link>
          </motion.div>
          <div className="mt-auto hidden items-center gap-3 pt-10 lg:flex">
            <Image src="/brand/logo-mark-light.png" alt="" width={58} height={38} />
            <span className="text-[24px] font-semibold tracking-[-0.03em] whitespace-nowrap xl:text-[30px]">
              melissa branded
            </span>
          </div>
        </div>

        {/* The collage keeps the canvas proportions (770 x 674) at every width. */}
        <div className="[container-type:inline-size] relative aspect-[770/674] w-full lg:mt-[110px] lg:aspect-auto lg:h-auto xl:mt-[90px]">
          <div className="absolute inset-0 lg:relative lg:aspect-[770/674]">
            <Piece className="top-[2.8%] left-[24%] h-[65.3%] w-[42.6%]" delay={0.35} float={0}>
              <Link
                href="#work"
                className="group flex h-full w-full flex-col gap-[2.3cqw] rounded-[3.4cqw] bg-white p-[2.9cqw] text-[#111] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:-rotate-1 hover:shadow-[0_30px_60px_rgb(0_0_0/.45)]"
              >
                <span className="text-[4.4cqw] leading-none font-medium tracking-[-0.03em]">
                  Brand identity
                </span>
                <span className="relative flex-1 overflow-hidden rounded-[2.1cqw] bg-[#e9e6e1]">
                  <Image
                    src="/photos/portrait-gele.jpg"
                    alt="A woman in a yellow gele and white lace, arms folded"
                    fill
                    sizes="(min-width: 1024px) 330px, 45vw"
                    className="object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <span className="absolute bottom-[1.6cqw] left-[1.6cqw] flex size-[4.4cqw] items-center justify-center rounded-full bg-[#111]">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-1/2"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </span>
              </Link>
            </Piece>

            <Piece className="top-[23.3%] left-[68.4%] h-[21.6%] w-[27.9%]" delay={0.5} float={1.5}>
              <div aria-hidden="true" className="relative h-full w-full">
                <div className="bg-orange flex h-[90%] w-full items-center justify-center rounded-full text-[5.7cqw] font-semibold tracking-[-0.03em]">
                  Hello
                </div>
                <svg
                  viewBox="0 0 40 26"
                  className="absolute bottom-0 left-[16%] w-[19%]"
                  aria-hidden="true"
                >
                  <path d="M0 0h40L6 26c2-8 0-17-6-26z" fill="#ef6c1a" />
                </svg>
              </div>
            </Piece>

            <Piece className="top-[47.8%] left-[68.4%] h-[62.3%] w-[39%]" delay={0.6} float={3}>
              <div className="bg-orange h-full w-full rounded-[3.4cqw] pt-[3.1cqw] pl-[3.6cqw]">
                <div className="flex items-center gap-[1cqw]">
                  <span className="block rounded-[0.9cqw] bg-white px-[0.65cqw] py-[0.4cqw]">
                    <Image
                      src="/brand/logo-mark.png"
                      alt=""
                      width={30}
                      height={20}
                      className="h-[1.95cqw] w-auto"
                    />
                  </span>
                  <span className="text-[2.2cqw] font-semibold tracking-[-0.02em]">
                    melissa branded
                  </span>
                </div>
                <div className="relative mt-[3.4cqw] ml-[6cqw] h-[42.9cqw] overflow-hidden rounded-[2.6cqw]">
                  <Image
                    src="/work/hand-fans.jpg"
                    alt="Pink branded hand fans for a hair business, with QR codes, made by Melissa Branded"
                    fill
                    sizes="(min-width: 1024px) 260px, 30vw"
                    className="object-cover object-[50%_40%]"
                  />
                </div>
              </div>
            </Piece>

            <Piece className="top-[72%] left-0 h-[12.5%] w-[33.1%]" delay={0.75} float={4.5}>
              <button
                type="button"
                onClick={openAdvisor}
                aria-label="Talk to the package advisor"
                className="flex h-full w-full items-center justify-between rounded-full bg-white pr-[1.3cqw] pl-[3.9cqw] transition-transform duration-300 hover:scale-[1.03]"
              >
                <span aria-hidden="true" className="flex h-[5.2cqw] items-center gap-[0.52cqw]">
                  {BARS.map((h, k) => (
                    <span
                      key={k}
                      className="animate-wave w-[0.52cqw] rounded-sm bg-[#111] motion-reduce:animate-none"
                      style={{
                        height: `${(h / 40) * 5.2}cqw`,
                        animationDelay: `-${BAR_DELAYS[k]}s`,
                      }}
                    />
                  ))}
                </span>
                <span
                  aria-hidden="true"
                  className="flex aspect-square h-[76%] items-center justify-center rounded-full bg-[#111]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[38%]"
                  >
                    <rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                </span>
              </button>
            </Piece>

            <Piece
              className="top-[72.4%] left-[35.3%] aspect-square w-[22.7%]"
              delay={0.85}
              float={1.5}
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#ddd]">
                <Image
                  src="/photos/portrait-man.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 175px, 23vw"
                  className="object-cover object-[50%_18%]"
                />
              </div>
            </Piece>
          </div>
        </div>
      </div>
    </section>
  );
}
