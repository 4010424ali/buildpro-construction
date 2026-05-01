'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, HardHat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ dict = {}, lang = 'sv' }) {
  const nav = dict?.navigation ?? {};

  const links = [
    { href: `/${lang}`,         label: nav.home     || 'Home' },
    { href: `/${lang}/services`, label: nav.services || 'Services' },
    { href: `/${lang}/projects`, label: nav.projects || 'Projects' },
    { href: `/${lang}/about`,    label: nav.about    || 'About' },
  ];

  const pathname = usePathname();
  const [open, setOpen]       = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();

  useEffect(() => { setMounted(true); }, []);
  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  const isDark = theme === 'dark' || (theme === 'system' && systemTheme === 'dark');

  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  /* Build the alternate-language href safely */
  const switchLang = (target) => {
    if (!pathname) return `/${target}`;
    // Replace the leading /<lang> segment only
    return pathname.replace(/^\/[^/]+/, `/${target}`);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full glass border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-700 text-white shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
              <HardHat size={20} />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">
              Build<span className="text-orange-500">Pro</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
                    pathname === l.href
                      ? 'text-orange-500 bg-orange-500/8'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Toggle theme"
            >
              {mounted && isDark
                ? <Sun  size={18} className="text-muted-foreground" />
                : <Moon size={18} className="text-muted-foreground" />
              }
            </button>

            {/* Lang switcher */}
            <div className="flex gap-1 text-xs font-bold border border-border rounded-lg overflow-hidden">
              {['en', 'sv'].map((l) => (
                <Link
                  key={l}
                  href={switchLang(l)}
                  className={`px-2.5 py-1.5 transition-colors uppercase ${
                    lang === l
                      ? 'bg-orange-500 text-white'
                      : 'text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {l}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <Link
              href={`/${lang}/contact`}
              className="px-4 py-2 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-md shadow-orange-500/20 transition-all hover:shadow-orange-500/40 hover:-translate-y-0.5"
            >
              {nav.freeQuote || 'Free Quote'}
            </Link>
          </div>

          {/* Mobile burger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {mounted && isDark
                ? <Sun  size={18} className="text-muted-foreground" />
                : <Moon size={18} className="text-muted-foreground" />
              }
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="p-2 -mr-1 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-border shadow-xl md:hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`p-3 rounded-xl text-base font-semibold transition-colors ${
                    pathname === l.href
                      ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {l.label}
                </Link>
              ))}

              {/* Mobile CTA */}
              <Link
                href={`/${lang}/contact`}
                onClick={() => setOpen(false)}
                className="mt-2 block w-full py-3 text-sm font-bold text-white text-center bg-orange-500 hover:bg-orange-600 rounded-xl shadow-md transition-colors"
              >
                {nav.freeQuote || 'Free Quote'} →
              </Link>

              {/* Mobile lang switcher */}
              <div className="flex justify-center gap-3 mt-3 pb-1 text-sm font-bold">
                {['en', 'sv'].map((l) => (
                  <Link
                    key={l}
                    href={switchLang(l)}
                    onClick={() => setOpen(false)}
                    className={`uppercase px-4 py-2 rounded-lg transition-colors ${
                      lang === l
                        ? 'bg-orange-500 text-white'
                        : 'text-muted-foreground hover:bg-secondary'
                    }`}
                  >
                    {l}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
