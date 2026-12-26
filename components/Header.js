"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { studio } from "../lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/classes#schedule", label: "Schedule" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#cafe", label: "Café" },
  { href: "/#about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href) => href.split("#")[0] === pathname && !href.includes("#");

  return (
    <header>
      <div className="topbar">
        <div className="wrap">
          <span>{studio.address}</span>
          <span>Mon – Sat · Reformer · Mat · Yoga · Café</span>
          <span>{studio.phoneDisplay}</span>
        </div>
      </div>
      <nav className="main">
        <Link href="/" className="logo">
          <img src="/images/mh-monogram-brown.png" alt="Mova Haus monogram" />
          <b>mova haus</b>
        </Link>
        <div className="navlinks">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className={isActive(l.href) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="/book" className="btn">Book a class →</Link>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </nav>
      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className={isActive(l.href) ? "active" : ""} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/book" onClick={() => setOpen(false)}>Book a class →</Link>
        </div>
      )}
    </header>
  );
}
