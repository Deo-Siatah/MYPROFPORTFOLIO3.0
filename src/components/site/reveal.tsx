import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  as?: "div" | "li" | "section" | "span";
  className?: string;
  style?: CSSProperties;
};

export function Reveal({ children, delay = 0, as: Tag = "div", className, style }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const combinedStyle: CSSProperties = {
    transitionDelay: visible ? `${delay}ms` : "0ms",
    ...style,
  };

  const Component = Tag as any;
  return (
    <Component
      ref={ref as any}
      data-visible={visible ? "true" : "false"}
      className={`reveal ${className ?? ""}`.trim()}
      style={combinedStyle}
    >
      {children}
    </Component>
  );
}