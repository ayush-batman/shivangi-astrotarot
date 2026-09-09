"use client";
import Link from "next/link";
import { useRef } from "react";
const links = [
  ["Home", "/"],
  ["Meet Shivangi", "/about"],
  ["Services", "/services"],
  ["Shop", "/shop"],
  ["Journal", "/blog"],
  ["Book a consultation", "/contact"],
];
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      className="mobile-menu"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Open navigation">☰</summary>
      <nav aria-label="Mobile navigation">
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            onClick={() => {
              if (ref.current) ref.current.open = false;
            }}
          >
            {label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
