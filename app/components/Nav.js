import Logo from "./Logo";
import Icon from "./Icon";
import NavMenuButton from "./NavMenuButton";
import { site, nav } from "@/lib/content";

// base: "" on the home page, "/" on other pages so #anchors point home.
export default function Nav({ base = "" }) {
  return (
    <header className="kh-header sticky top-4 z-30 flex justify-center px-5 pt-4">
      <nav
        aria-label="Main"
        className="kh-navpill kh-t13 flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/9 bg-[rgba(12,14,12,0.82)] py-1.5 pr-1.5 pl-[18px] font-mono text-[13px] backdrop-blur-[14px]"
      >
        <a
          href={`${base}#top`}
          className="mr-2.5 text-[15px] font-bold tracking-[0.02em] text-[#f2f4f2]"
        >
          <Logo />
        </a>
        <div className="kh-navlinks flex gap-0.5">
          {nav.links.map((l) => (
            <a key={l.href} href={`${base}${l.href}`} className="kh-link px-3 py-2 text-muted-2">
              {l.label}
            </a>
          ))}
        </div>
        <NavMenuButton />
        <a
          href={site.cv}
          download={site.cvFilename}
          className="flex min-h-9 items-center gap-1.5 rounded-full bg-accent px-4 font-bold text-on-accent"
        >
          <Icon name="file" size={16} />
          {nav.cvLabel}
        </a>
      </nav>
    </header>
  );
}
