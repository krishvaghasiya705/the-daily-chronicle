import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Reveal({ children, delay = 0, y = 30, className = "" }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay,
        ease: "power3.out",
        scrollTrigger: undefined,
      },
    );
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(el, { y: 0, opacity: 1, duration: 1, delay, ease: "power3.out" });
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    gsap.set(el, { y, opacity: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay, y]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerHeadline({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const chars = ref.current.querySelectorAll<HTMLSpanElement>("span[data-c]");
    gsap.fromTo(
      chars,
      { y: 120, opacity: 0, rotateX: -60 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.1, stagger: 0.025, ease: "power4.out" },
    );
  }, [text]);
  return (
    <h1 ref={ref} className={`headline ${className}`}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0">
          {word.split("").map((c, j) => (
            <span key={j} data-c className="inline-block">
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
