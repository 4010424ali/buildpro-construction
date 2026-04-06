'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/',          label: 'Home' },
  { href: '/services',  label: 'Services' },
  { href: '/projects',  label: 'Projects' },
  { href: '/about',     label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <Link href="/" className="navbar-logo" onClick={() => setOpen(false)}>
              <div className="logo-icon">🏗</div>
              Build<span className="logo-accent">Pro</span>
            </Link>

            {/* Desktop links */}
            <ul className="navbar-links">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={pathname === l.href ? 'active' : ''}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="nav-cta">
                  Free Quote
                </Link>
              </li>
            </ul>

            {/* Hamburger */}
            <button
              className="hamburger"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span style={open ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
              <span style={open ? { opacity: 0 } : {}} />
              <span style={open ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={pathname === l.href ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className="nav-cta-mobile" onClick={() => setOpen(false)}>
          Get a Free Quote →
        </Link>
      </div>
    </>
  );
}
