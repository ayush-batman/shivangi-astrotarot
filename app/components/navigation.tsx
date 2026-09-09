"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [
  ["Home", "/"],
  ["Meet Shivangi", "/about"],
  ["Services", "/services"],
  ["Shop", "/shop"],
  ["Journal", "/blog"],
];
export function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          aria-current={
            pathname === href ||
            (href !== "/" && pathname.startsWith(href + "/"))
              ? "page"
              : undefined
          }
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
