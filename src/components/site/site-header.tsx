import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Menu, X, User } from "lucide-react";
import { SidebarMenu } from "./sidebar-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { siteSettingsQuery } from "@/lib/queries";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const { data: settings } = useQuery(siteSettingsQuery);
  const avatarUrl = settings?.avatar_url ?? null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-[72px] transition-colors ${
          scrolled ? "bg-void/70 backdrop-blur-xl border-hairline border-t-0 border-x-0" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-6 md:px-10 lg:px-12">
          <Link to="/" className="text-snow text-[15px] tracking-tight">
            <span className="text-snow font-normal">Deo</span>
            <span className="text-signal-blue">.</span>
            <span className="text-fog">Siatah</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-[14px] text-snow/92">
            <a href="/projects" className="hover:text-snow transition-colors">Projects</a>
            <Link to="/stack" className="hover:text-snow transition-colors">Stack</Link>
            <a href="/#experience" className="hover:text-snow transition-colors">Experience</a>
            <a href="/#contact" className="hover:text-snow transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="mailto:deosiatah0@gmail.com"
              className="hidden sm:inline-flex items-center rounded-[10px] bg-bone px-5 py-2 text-[14px] font-normal text-ink shadow-[0_1px_4px_rgba(0,0,0,0.1),0_0_1px_rgba(0,0,0,0.1)] hover:bg-snow transition-colors"
            >
              Hire Me
            </a>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border-hairline text-snow/80 hover:text-snow hover:bg-white/5 transition-colors"
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setAvatarOpen(true)}
              aria-label="View profile picture"
              className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-signal-blue"
            >
              <Avatar className="h-9 w-9 ring-2 ring-signal-blue/70 ring-offset-2 ring-offset-void transition-transform duration-200 hover:scale-105">
                {avatarUrl ? <AvatarImage src={avatarUrl} alt="Deo Siatah" /> : null}
                <AvatarFallback className="bg-graphite text-snow text-[12px]">DS</AvatarFallback>
              </Avatar>
            </button>
          </div>
        </div>
      </header>
      <SidebarMenu open={open} onClose={() => setOpen(false)} />
      <AvatarModal open={avatarOpen} onClose={() => setAvatarOpen(false)} src={avatarUrl} />
    </>
  );
}

function AvatarModal({ open, onClose, src }: { open: boolean; onClose: () => void; src: string | null }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Profile picture"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-void/80 backdrop-blur-md p-6 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border-hairline bg-white/[0.06] text-snow/80 hover:text-snow hover:bg-white/[0.12] transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-300"
      >
        {src ? (
          <img
            src={src}
            alt="Deo Siatah"
            className="max-h-[80vh] max-w-[90vw] rounded-[20px] object-contain ring-1 ring-white/10 shadow-2xl"
          />
        ) : (
          <div className="flex h-[320px] w-[320px] flex-col items-center justify-center gap-3 rounded-[20px] border-hairline bg-graphite text-fog">
            <User className="h-16 w-16 text-steel" />
            <p className="text-[13px] text-steel">No profile picture yet</p>
          </div>
        )}
      </div>
    </div>
  );
}