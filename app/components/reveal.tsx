"use client";
import { useEffect, useRef } from "react";
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            node.classList.add("is-visible");
            observer.unobserve(node);
          }
      },
      { threshold: 0.08 },
    );
    node.classList.add("reveal-ready");
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
export function WordReveal() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("word-lit");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 1 },
    );
    ref.current
      .querySelectorAll("span")
      .forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, []);
  return (
    <h2 ref={ref} className="word-reveal">
      {"A space to be heard. A fresh way to see what comes next."
        .split(" ")
        .map((word, i) => (
          <span key={i} style={{ transitionDelay: `${i * 65}ms` }}>
            {word}{" "}
          </span>
        ))}
    </h2>
  );
}
