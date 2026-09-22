import Link from "next/link";
import LogoMark from "@/components/logo-mark";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Link href="/" className="logo" style={{ color: "var(--fg)", marginBottom: 12 }}>
            <LogoMark size={20} />
            Optivian
          </Link>
          <p style={{ fontSize: 13, maxWidth: 260 }}>A cloud platform on our own bare metal, operated by agents.</p>
        </div>
        <div>
          <h6>Product</h6>
          <ul>
            <li><Link href="/platform/">Deploy</Link></li>
            <li><Link href="/agents/">Agents</Link></li>
            <li><Link href="/platform/#domains">Domains</Link></li>
            <li><Link href="/platform/#databases">Databases</Link></li>
          </ul>
        </div>
        <div>
          <h6>Infrastructure</h6>
          <ul>
            <li><Link href="/infrastructure/#regions">Regions</Link></li>
            <li><Link href="/infrastructure/">Architecture</Link></li>
            <li><Link href="/security/">Security</Link></li>
          </ul>
        </div>
        <div>
          <h6>Resources</h6>
          <ul>
            <li><Link href="/docs/">Docs</Link></li>
            <li><Link href="/changelog/">Changelog</Link></li>
            <li><a href={SITE.statusUrl}>Status</a></li>
            <li><Link href="/blog/">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h6>Company</h6>
          <ul>
            <li><Link href="/about/">About</Link></li>
            <li><Link href="/security/">Security</Link></li>
            <li><Link href="/terms/">Terms</Link></li>
            <li><Link href="/privacy/">Privacy</Link></li>
          </ul>
        </div>
        <div className="legal mono">
          <span>© {new Date().getFullYear()} Optivian</span>
          <span>All systems operational</span>
        </div>
      </div>
    </footer>
  );
}
