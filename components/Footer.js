import Link from "next/link";
import { studio, classes } from "../lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-logo">
              <img src="/images/mh-monogram-cream.png" alt="Mova Haus monogram" />
              <b>mova haus</b>
            </div>
            <p>A modern Pilates studio for intentional movement, strength and wellbeing — with a café to slow down in.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/classes">Classes</Link></li>
              <li><Link href="/classes#schedule">Schedule</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/#cafe">Café</Link></li>
              <li><Link href="/#about">About</Link></li>
            </ul>
          </div>
          <div>
            <h4>Classes</h4>
            <ul>
              {classes.map((c) => (
                <li key={c.slug}><Link href="/classes">{c.name} · {c.style.replace(" Pilates", "")}</Link></li>
              ))}
              <li><Link href="/pricing">Private sessions</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li>{studio.address}</li>
              <li>Mon – Sat</li>
              <li><a href={`https://wa.me/${studio.whatsapp}`}>{studio.phoneDisplay}</a></li>
              <li><a href={studio.instagramUrl} target="_blank" rel="noreferrer">{studio.instagram}</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 Mova Haus. All rights reserved.</span>
          <span>{studio.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
