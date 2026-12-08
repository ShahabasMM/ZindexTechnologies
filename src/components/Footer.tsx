import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { ZindexLogoMark } from './ZindexLogo';

export function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/[0.08] overflow-hidden">
      {/* Subtle Z-gradient atmospheric footer glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[780px] h-[220px] rounded-full blur-[110px] opacity-30"
        style={{
          background:
            'linear-gradient(120deg, rgba(254, 245, 245, 0.16), rgba(128, 251, 127, 0.22), rgba(0, 249, 174, 0.2), rgba(251, 136, 78, 0.2))',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        {/* Compact Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 pb-7">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-2.5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <ZindexLogoMark size={28} />
              <span className="font-mono text-sm font-semibold text-white">
                Zindex Technologies
              </span>
            </Link>
            <p className="text-xs text-[#F5F5F5]/60 leading-relaxed max-w-xs">
              Intelligent software, scalable web systems, and enterprise products moving organizations forward.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[#F5F5F5]/65">
              <a
                href="mailto:zindextechnology@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[#80FB7F] transition-colors"
              >
                <Mail className="w-3 h-3 text-[#00F9AE]" />
                <span>zindextechnology@gmail.com</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]/50">
                <MapPin className="w-3 h-3 text-[#FB884E]" />
                <span>Kerala, India</span>
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]/45">
              Navigation
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]/45">
              Services
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/services#custom-software" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Custom Software Development
                </Link>
              </li>
              <li>
                <Link href="/services#web-applications" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Web Application Development
                </Link>
              </li>
              <li>
                <Link href="/services#enterprise-solutions" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Enterprise Solutions &amp; AI
                </Link>
              </li>
              <li>
                <Link href="/services#ui-ux-design" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  UI/UX &amp; Technology Consulting
                </Link>
              </li>
            </ul>
          </div>

          {/* Products & Social */}
          <div className="lg:col-span-3 space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]/45">
              Products &amp; Connect
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/products" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Zindex ERP Platform
                </Link>
              </li>
              <li>
                <Link href="/book-demo" className="text-[#F5F5F5]/70 hover:text-white transition-colors">
                  Schedule a Live Demo
                </Link>
              </li>
            </ul>
            <div className="pt-1.5 flex items-center gap-3 text-[11px] font-mono text-[#F5F5F5]/55">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#80FB7F] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00F9AE] transition-colors"
              >
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FB884E] transition-colors"
              >
                X
              </a>
            </div>
          </div>
        </div>

        {/* Compact Copyright Row */}
        <div className="pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#F5F5F5]/45">
          <p>&copy; {new Date().getFullYear()} Zindex Technologies. All rights reserved.</p>
          <p className="font-mono">Engineering What Comes Next.</p>
        </div>
      </div>
    </footer>
  );
}
