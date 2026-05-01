import Link from 'next/link';
import { HardHat, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer({ dict = { footer: {}, navigation: {} }, lang = 'sv' }) {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-900 mt-auto">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={`/${lang}`} className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                <HardHat size={22} />
              </div>
              <span className="font-heading font-bold text-2xl text-white tracking-tight">
                Build<span className="text-blue-600">Pro</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              {dict.footer?.desc || "Delivering premium construction and refurbishment across Scandinavia."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-6 uppercase tracking-wider text-sm">{dict.footer?.quickLinks || "Quick Links"}</h3>
            <ul className="space-y-3 text-sm font-medium">
              {[
                { href: `/${lang}/about`, label: dict.navigation?.about || 'About Us' },
                { href: `/${lang}/projects`, label: dict.navigation?.projects || 'Our Portfolio' },
                { href: `/${lang}/services`, label: dict.navigation?.services || 'Services' },
                { href: `/${lang}/contact`, label: dict.navigation?.contact || 'Contact' }
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-blue-600 transition-colors flex items-center gap-2">
                    <span className="h-1 w-1 bg-blue-600 rounded-full opacity-0 -ml-3 transition-all"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-6 uppercase tracking-wider text-sm">{dict.navigation?.services || "Services"}</h3>
            <ul className="space-y-3 text-sm font-medium">
              {(dict.footer?.servicesList || [
                'Commercial Construction',
                'Residential Projects',
                'Industrial Facilities',
                'Renovation & Remodeling',
                'Project Management'
              ]).map(s => (
                <li key={s} className="hover:text-white transition-colors cursor-pointer text-zinc-400">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-6 uppercase tracking-wider text-sm">{dict.footer?.contact || "Contact Us"}</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="text-blue-600 shrink-0 mt-0.5" size={18} />
                <span className="text-zinc-400">{dict.footer?.address || "123 Nordic Way, Stockholm, Sweden"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-blue-600 shrink-0" size={18} />
                <span className="text-zinc-400">+46 8 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-600 shrink-0" size={18} />
                <span className="text-zinc-400">info@buildpro.se</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-800/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-zinc-500">
          <p>© {new Date().getFullYear()} BuildPro. {dict.footer?.rights || "All rights reserved."}</p>
          <div className="flex gap-6">
            <Link href={`/${lang}/privacy`} className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href={`/${lang}/terms`} className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
