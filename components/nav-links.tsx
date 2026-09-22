"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <div className="nav-links">
      {NAV.map((n) => {
        const active = pathname === n.href || pathname.startsWith(n.href);
        return (
          <Link key={n.href} href={n.href} className={active ? "on" : undefined} aria-current={active ? "page" : undefined}>
            {n.label}
          </Link>
        );
      })}
    </div>
  );
}
