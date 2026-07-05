import * as simpleIcons from "simple-icons";

type SimpleIcon = { title: string; slug: string; hex: string; path: string };

// Map our tool display names to simple-icons slugs.
// If a slug is null, we render a labeled placeholder.
const NAME_TO_SLUG: Record<string, string | null> = {
  HTML: "html5",
  CSS: "css",
  JavaScript: "javascript",
  Tailwind: "tailwindcss",
  React: "react",
  Python: "python",
  NodeJs: "nodedotjs",
  ExpressJs: "express",
  Mongoose: "mongoose",
  MongoDB: "mongodb",
  MySQL: "mysql",
  Git: "git",
  Github: "github",
  Postman: "postman",
  // Socials / contact
  GitHub: "github",
  LinkedIn: "linkedin",
  WhatsApp: "whatsapp",
  TikTok: "tiktok",
  Mail: "gmail",
  Email: "gmail",
};

function getIcon(slug: string): SimpleIcon | null {
  const key = "si" + slug.charAt(0).toUpperCase() + slug.slice(1);
  // @ts-expect-error index access on module namespace
  const icon = simpleIcons[key] as SimpleIcon | undefined;
  return icon ?? null;
}

export function BrandIcon({
  name,
  size = 32,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const slug = NAME_TO_SLUG[name] ?? null;
  const icon = slug ? getIcon(slug) : null;

  if (!icon) {
    return (
      <span
        role="img"
        aria-label={name}
        title={name}
        className={`inline-flex items-center justify-center border-hairline border-dashed text-[9px] uppercase tracking-[0.12em] text-fog ${className}`}
        style={{ width: size, height: size, borderRadius: 4 }}
      >
        {name.slice(0, 4)}
      </span>
    );
  }

  return (
    <svg
      role="img"
      aria-label={name}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block" }}
    >
      <title>{name}</title>
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}