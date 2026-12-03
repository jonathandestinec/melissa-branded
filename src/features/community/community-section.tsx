import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";

const AVATARS = [
  { src: "/photos/portrait-gele.jpg", pos: "50% 20%", bg: "#ffcf6b" },
  { src: "/photos/portrait-man.jpg", pos: "50% 15%", bg: "#b9a6f5" },
  { src: "/photos/portrait-client.jpg", pos: "45% 18%", bg: "#8fb7ff" },
];

/** "Join our client family": a white card that says the studio stays after the package. */
export function CommunitySection() {
  return (
    <section
      aria-labelledby="community-title"
      className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-20 sm:px-10 sm:py-28 lg:flex-row lg:justify-center lg:gap-24 lg:py-[120px]"
    >
      <Reveal className="w-full max-w-[560px] lg:w-[420px]">
        <p className="font-mono text-[12px] tracking-[0.14em] text-white/50 uppercase">
          After your package
        </p>
        <h2 className="mt-4 text-[34px] leading-[1.06] sm:text-[44px] lg:text-[48px]">
          You don&apos;t just get files. You get a studio that stays.
        </h2>
        <p className="mt-4 text-[17px] leading-normal text-white/66 sm:text-[18px]">
          Reprints, new flyers and small changes go faster once Melissa knows your brand.
        </p>
      </Reveal>

      <Reveal delay={0.15} className="w-full max-w-[560px]">
        <article className="text-coal [container-type:inline-size] relative aspect-[560/520] w-full overflow-hidden rounded-[28px] bg-white sm:rounded-[36px]">
          <div className="absolute inset-0 p-[8.6cqw]">
            <h3
              id="community-title"
              className="text-[11.4cqw] leading-[0.98] font-semibold! tracking-[-0.045em]!"
            >
              Join our
              <br />
              client family
            </h3>
            <div className="group mt-[5.4cqw] flex items-center">
              {AVATARS.map((a, i) => (
                <div
                  key={a.src}
                  className="relative size-[21cqw] overflow-hidden rounded-full border-[0.9cqw] border-white transition-transform duration-400 group-hover:-translate-y-1.5"
                  style={{ background: a.bg, marginLeft: i ? "-4.6cqw" : 0 }}
                >
                  <Image
                    src={a.src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                    style={{ objectPosition: a.pos }}
                  />
                </div>
              ))}
              <Link
                href="/enquire"
                aria-label="Start your enquiry"
                className="relative -ml-[4.6cqw] flex size-[21cqw] items-center justify-center rounded-full border-[0.9cqw] border-white bg-[linear-gradient(135deg,#ff9a3c,#ef6c1a_55%,#e2481f)] transition-transform duration-400 hover:scale-105 hover:rotate-90"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="size-[34%]"
                >
                  <path d="M20 6v28M6 20h28" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="absolute bottom-[7.1cqw] left-[8.6cqw] flex items-center gap-[1.6cqw]">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={36}
              height={23}
              className="h-[4.1cqw] w-auto"
            />
            <span className="text-[3.4cqw] font-semibold tracking-[-0.02em]">melissa branded</span>
          </div>
          {/* A puffy orange mark, like a soft 3D button. */}
          <div
            aria-hidden="true"
            className="animate-float absolute right-[6cqw] bottom-[5.4cqw] size-[30cqw] -rotate-[13deg] rounded-[8.6cqw] motion-reduce:animate-none"
            style={{
              background:
                "radial-gradient(120% 120% at 25% 20%, #ffb27a 0%, #ef6c1a 45%, #c84a10 100%)",
              boxShadow:
                "inset -14px -18px 30px rgb(120 30 0 / .45), inset 14px 16px 26px rgb(255 235 215 / .55), 0 30px 40px rgb(239 108 26 / .28)",
            }}
          >
            <div
              className="absolute right-[13%] bottom-[13%] size-[34%] rounded-[30%]"
              style={{
                background:
                  "radial-gradient(120% 120% at 30% 25%, #fff 0%, #ffe6d3 55%, #f2b994 100%)",
                boxShadow:
                  "inset -6px -8px 14px rgb(160 70 20 / .35), 0 8px 14px rgb(120 40 0 / .25)",
              }}
            />
          </div>
        </article>
      </Reveal>
    </section>
  );
}
