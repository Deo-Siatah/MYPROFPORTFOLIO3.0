import { useEffect, useState } from "react";
import { BrandIcon } from "./brand-icon";

const socials = [
  { label: "GitHub", href: "https://github.com/Deo-Siatah/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deo-siatah-325681320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  { label: "WhatsApp", href: "https://wa.me/254768659047" },
  { label: "TikTok", href: "https://www.tiktok.com/@codewithdeo?_t=ZM-904XqY887Qa&_r=1" },
  { label: "Mail", href: "mailto:deosiatah0@gmail.com" },
];

export function SiteFooter() {
  const [showArrow, setShowArrow] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setShowArrow(false), 6000);
    const dismiss = () => setShowArrow(false);
    window.addEventListener("pointerdown", dismiss, { once: true });
    window.addEventListener("keydown", dismiss, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);

  return (
    <footer id="contact" className="border-hairline border-x-0 border-b-0 bg-void">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12 py-24">
        <div className="flex flex-col items-center gap-8 text-center">
          <p className="text-[13px] uppercase tracking-[0.2em] text-steel">Have a project in mind ?</p>
          <div className="relative inline-flex items-center justify-center">
            <a
              href="mailto:deosiatah0@gmail.com"
              className="text-[22px] md:text-[28px] font-bold text-snow tracking-[-0.02em] leading-[1.1] hover:text-signal-blue transition-colors break-all"
            >
              deosiatah0@gmail.com
            </a>
            {showArrow && (
              <span
                aria-hidden
                className="tap-arrow pointer-events-none absolute -right-9 top-1/2 -translate-y-1/2 text-signal-blue"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11V6a2 2 0 0 1 4 0v5" />
                  <path d="M13 11V4a2 2 0 0 1 4 0v9" />
                  <path d="M17 11V6a2 2 0 0 1 4 0v10a6 6 0 0 1-6 6h-2a6 6 0 0 1-5.2-3l-3.3-5.7a2 2 0 0 1 3.4-2L9 14" />
                </svg>
              </span>
            )}
          </div>
          <ul className="flex flex-wrap justify-center gap-3 pt-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border-hairline bg-white/[0.02] text-fog hover:text-snow hover:bg-white/[0.05] transition-colors"
                >
                  <BrandIcon name={s.label} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-20 flex items-center justify-between border-hairline border-x-0 border-b-0 pt-6">
          <p className="text-[12px] text-fog">Designed &amp; built by Deo Siatah</p>
          <p className="text-[12px] text-steel">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}