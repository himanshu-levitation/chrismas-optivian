"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Christmas } from "@/components/christmas";
import { Mark } from "@/components/mark";
import { MiniSanta } from "@/components/mini-santa";
import { NAV, SITE } from "@/lib/site";

export function Nav() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const current = (href: string) => (path === href || path.startsWith(href) ? ("page" as const) : undefined);

  // The layout stays mounted between pages, so close the mobile menu on navigation.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);

  return (
    <header className="nav">
      <div className="nav-in">
        <div className="nav-pill">
          <Link className="logo" href="/" aria-label="Optivian home">
            <Image src="/brand/optivian-lockup-dark.svg" alt="" width={117} height={20} priority unoptimized />
          </Link>
          <nav aria-label="Main" style={{ display: "contents" }}>
            {NAV.map((n) => (
              <Link key={n.href} className="lnk" href={n.href} aria-current={current(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <details className="menu" ref={menu}>
            <summary>Menu</summary>
            <nav className="menu-panel" aria-label="Menu">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} aria-current={current(n.href)}>
                  {n.label}
                </Link>
              ))}
              <Link href="/compare/">Compare</Link>
              <Link href="/security/">Security</Link>
              <hr />
              <a href={SITE.loginUrl}>Sign in</a>
            </nav>
          </details>
        </div>
        <div className="nav-right">
          <a className="signin" href={SITE.loginUrl}>
            Sign in
          </a>
          <a className="btn btn-sm" href={SITE.signupUrl}>
            <span className="mark" aria-hidden="true">
              <Mark />
            </span>
            <span className="long">{SITE.cta}</span>
            <span className="short">Deploy</span>
            <span className="btn-santa" aria-hidden="true">
              <MiniSanta />
            </span>
            <span className="btn-sleigh" aria-hidden="true">
              <Image src="/Santa Moving.svg" alt="" width={542} height={220} unoptimized />
            </span>
          </a>
        </div>
        <Christmas />
      </div>
    </header>
  );
}
