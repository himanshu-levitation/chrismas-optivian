import Link from "next/link";
import LogoMark from "@/components/logo-mark";
import NavLinks from "@/components/nav-links";
import { SITE } from "@/lib/site";

export function Nav() {
  return (
    <nav>
      <div className="wrap">
        <Link href="/" className="logo">
          <LogoMark size={20} />
          Optivian
        </Link>
        <NavLinks />
        <div className="nav-right">
          <a href={SITE.loginUrl} className="login">
            Log in
          </a>
          <a href={SITE.signupUrl} className="btn btn-y">
            Start deploying
          </a>
        </div>
      </div>
    </nav>
  );
}
