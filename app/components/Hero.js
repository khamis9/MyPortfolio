import AsciiPortrait from "./AsciiPortrait";
import LetterGlitch from "./LetterGlitch";
import { site, hero } from "@/lib/content";

export default function Hero() {
  const p = hero.portrait;
  return (
    <div className="relative -mt-[76px] overflow-hidden pt-[76px]">
      <LetterGlitch />
      <section
        id="top"
        className="kh-sec kh-hero relative mx-auto max-w-[1200px] overflow-hidden px-8 pt-[72px] pb-14"
      >
        <div className="kh-herorow relative flex flex-wrap items-center gap-12">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
            <div className="kh-t13 flex flex-wrap gap-2.5 font-mono text-[13px]">
              <span className="flex items-center gap-2 rounded-full border border-accent/22 bg-[#0d1610] px-3 py-1.5 text-[#d9ddd9]">
                <span className="kh-dot size-2 rounded-full bg-accent" />
                {hero.status}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-[15px] text-muted">
                <span className="text-accent">$</span> {hero.prompt}
              </p>
              <h1 className="kh-h1 font-mono text-[clamp(48px,7vw,92px)] leading-[0.98] font-bold tracking-[-0.045em] text-[#f4f6f4]">
                {hero.firstName}
                <br />
                {hero.lastName}
              </h1>
            </div>

            <p className="max-w-[32em] text-[19px] leading-[1.55] text-body text-pretty">
              {hero.lede}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={hero.primaryCta.href}
                className="flex min-h-12 items-center gap-2.5 rounded-[10px] bg-accent px-[22px] font-semibold text-on-accent"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="flex min-h-12 items-center rounded-[10px] border border-white/14 px-[22px] font-medium text-text"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="kh-t13 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-muted">
              <span>{hero.location}</span>
              <a href={site.github} className="text-muted">{site.githubLabel}</a>
              <a href={site.linkedin} className="text-muted">linkedin</a>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_460px] justify-center">
            <figure
              id="portrait"
              className="w-full max-w-[580px] overflow-hidden rounded-[14px] border border-white/9 bg-[rgba(8,10,9,0.9)] shadow-[0_30px_90px_-40px_rgba(74,222,128,0.22)]"
            >
              <div className="kh-t12 flex items-center gap-2 border-b border-white/7 px-4 py-3 font-mono text-[12px] text-muted">
                <span className="size-2.5 rounded-full bg-[#3a3f3a]" />
                <span className="size-2.5 rounded-full bg-[#3a3f3a]" />
                <span className="size-2.5 rounded-full bg-accent/70" />
                <span className="ml-2">{p.filename}</span>
                <span className="kh-desk ml-auto">{p.hintDesktop}</span>
                <span className="kh-mob ml-auto">{p.hintMobile}</span>
              </div>
              <div className="kh-canvwrap flex justify-center px-4 pt-[18px] pb-2.5">
                <AsciiPortrait />
              </div>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
