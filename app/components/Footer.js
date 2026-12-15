import Logo from "./Logo";
import { footer } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[rgba(8,9,8,0.9)]">
      <div className="kh-t13 mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-8 py-7 font-mono text-[13px] text-muted">
        <span>
          <span className="font-bold text-text">
            <Logo />
          </span>{" "}
          · {footer.copyright}
        </span>
        <span>{footer.note}</span>
      </div>
    </footer>
  );
}
