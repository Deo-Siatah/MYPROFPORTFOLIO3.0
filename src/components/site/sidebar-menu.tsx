import { Github, Linkedin, MessageCircle, Music2, X } from "lucide-react";
import { useEffect } from "react";

const socials = [
  { label: "Github", href: "https://github.com/Deo-Siatah/", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deo-siatah-325681320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    icon: Linkedin,
  },
  { label: "Whatsapp", href: "https://wa.me/254768659047", icon: MessageCircle },
  { label: "Tiktok", href: "https://www.tiktok.com/@codewithdeo?_t=ZM-904XqY887Qa&_r=1", icon: Music2 },
];

const menu = [
  { label: "🟣 Projects", href: "/#projects" },
  { label: "🟢 Stack", href: "/stack" },
  { label: "🔵 Experience", href: "/#experience" },
  { label: "🟡 Contact", href: "/#contact" },
];

export function SidebarMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close menu backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-void/70 backdrop-blur-sm"
      />
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-[360px] bg-graphite border-hairline border-r-0 p-6 flex flex-col gap-8 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.2em] text-steel">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border-hairline text-snow/80 hover:text-snow hover:bg-white/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <section className="flex flex-col gap-3">
          <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Socials</p>
          <ul className="grid grid-cols-2 gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-[10px] border-hairline bg-white/[0.02] px-3 py-2.5 text-[13px] text-snow/90 hover:bg-white/[0.05] transition-colors"
                >
                  <s.icon className="h-4 w-4 text-fog" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Menu</p>
          <ul className="flex flex-col gap-1">
            {menu.map((m) => (
              <li key={m.label}>
                <a
                  href={m.href}
                  onClick={onClose}
                  className="flex items-center rounded-[10px] px-3 py-2.5 text-[15px] text-snow/90 hover:bg-white/[0.04] transition-colors"
                >
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-auto flex flex-col gap-2">
          <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Get in touch</p>
          <a
            href="mailto:deosiatah0@gmail.com"
            className="text-[15px] text-snow hover:text-signal-blue transition-colors"
          >
            deosiatah0@gmail.com
          </a>
        </section>
      </aside>
    </div>
  );
}