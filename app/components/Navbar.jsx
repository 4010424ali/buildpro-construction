'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, HardHat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ dict = { navigation: {} }, lang = 'sv' }) {
  const links = [
    { href: `/${lang}`,          label: dict.navigation.home || 'Home' },
    { href: `/${lang}/services`,  label: dict.navigation.services || 'Services' },
    { href: `/${lang}/projects`,  label: dict.navigation.projects || 'Projects' },
    { href: `/${lang}/about`,     label: dict.navigation.about || 'About' },
  ];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    const current = theme === 'system' ? systemTheme : theme;
    setTheme(current === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-lg shadow-blue-600/20 group-hover:shadow-blue-600/40 transition-shadow">
            <HardHat size={20} />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">
            Build<span className="text-blue-600">Pro</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === l.href ? 'text-blue-600' : 'text-muted-foreground'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="flex items-center gap-4 border-l border-border/50 pl-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {mounted && (theme === 'dark' || (theme === 'system' && systemTheme === 'dark')) ? (
                <Sun size={18} className="text-muted-foreground hover:text-foreground transition-colors" />
              ) : (
                <Moon size={18} className="text-muted-foreground hover:text-foreground transition-colors" />
              )}
            </button>
            <Link 
              href={`/${lang}/contact`} 
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md shadow-blue-600/20 transition-all hover:shadow-blue-600/40 hover:-translate-y-0.5"
            >
              {dict.navigation.freeQuote || 'Free Quote'}
            </Link>
            <div className="flex gap-2 text-sm font-bold ml-2">
              <Link href={pathname.replace(`/${lang}`, '/en')} className={lang === 'en' ? 'text-blue-600' : 'text-muted-foreground hover:text-foreground'}>EN</Link>
              <span className="text-muted-foreground border-l border-border pl-2">
                <Link href={pathname.replace(`/${lang}`, '/sv')} className={lang === 'sv' ? 'text-blue-600' : 'text-muted-foreground hover:text-foreground'}>SV</Link>
              </span>
            </div>
          </li>
        </ul>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-3">
           <button
             onClick={toggleTheme}
             className="p-2 rounded-full hover:bg-secondary transition-colors"
           >
             {mounted && (theme === 'dark' || (theme === 'system' && systemTheme === 'dark')) ? (
               <Sun size={18} className="text-muted-foreground" />
             ) : (
               <Moon size={18} className="text-muted-foreground" />
             )}
           </button>
          <button
            className="p-2 -mr-2 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full glass border-b border-border shadow-lg md:hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`p-3 rounded-lg text-base font-semibold transition-colors ${
                    pathname === l.href 
                      ? 'bg-blue-600/10 text-blue-600 border border-blue-600/20' 
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 text-center">
                 <Link 
                   href={`/${lang}/contact`} 
                   className="block w-full py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md"
                   onClick={() => setOpen(false)}
                 >
                   {dict.navigation.freeQuote || 'Free Quote'} →
                 </Link>
                 <div className="flex justify-center gap-4 mt-4 text-sm font-bold">
                   <Link href={pathname.replace(`/${lang}`, '/en')} className={lang === 'en' ? 'text-blue-600' : 'text-muted-foreground'} onClick={() => setOpen(false)}>EN</Link>
                   <Link href={pathname.replace(`/${lang}`, '/sv')} className={lang === 'sv' ? 'text-blue-600' : 'text-muted-foreground'} onClick={() => setOpen(false)}>SV</Link>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
