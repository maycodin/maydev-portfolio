import Link from "next/link";
import { draft, person } from "@/content/site";

/** A dashed note marking something the site still needs. Hidden once draft is false. */
export function Needed({ children }: { children: React.ReactNode }) {
  return draft ? <span className="needed">{children}</span> : null;
}

export function Header() {
  return (
    <header className="nav">
      <Link href="/" className="brand">{person.name}</Link>
      <nav aria-label="Main">
        <Link href="/#about">About</Link>
        <Link href="/#work">Work</Link>
        <Link href="/#pharmacy">Pharmacy</Link>
        <Link href="/#prevention">Prevention</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Working on something in health?</h2>
        <p>I would like to hear about it, whether you run a pharmacy, a clinic, a health programme or a product team.</p>
        <ul className="links">
          {person.email ? <li><a href={`mailto:${person.email}`}>{person.email}</a></li> : draft && <li><Needed>Email address to add</Needed></li>}
          {person.instagram ? <li><a href={person.instagram}>Instagram</a></li> : draft && <li><Needed>Instagram link to add</Needed></li>}
          {person.linkedin ? <li><a href={person.linkedin}>LinkedIn</a></li> : draft && <li><Needed>LinkedIn link to add</Needed></li>}
          <li><a href={person.github}>GitHub</a></li>
        </ul>
        <p className="small">© {new Date().getFullYear()} {person.name}</p>
      </div>
    </footer>
  );
}
