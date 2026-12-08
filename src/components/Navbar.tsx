'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ZindexLogoMark } from './ZindexLogo';
import { ElevatedButton } from './ElevatedButton';

const CENTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-black/80 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Left Zone: Logo + Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80FB7F] rounded-lg"
        >
          <ZindexLogoMark size={32} />
          <span className="font-mono text-sm font-semibold tracking-tight text-[#F5F5F5] group-hover:text-white transition-colors">
            Zindex Technologies
          </span>
        </Link>

        {/* Center Zone: Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {CENTER_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                href={link.to}
                className={`relative py-1.5 font-mono text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-white font-semibold' : 'text-[#F5F5F5]/65 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #FEF5F5, #80FB7F, #00F9AE, #FB884E)',
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Zone: Contact + Book a Demo */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <Link
            href="/contact"
            className={`font-mono text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 ${
              pathname === '/contact'
                ? 'text-[#80FB7F] font-semibold'
                : 'text-[#F5F5F5]/75 hover:text-white'
            }`}
          >
            Contact
          </Link>
          <ElevatedButton
            to="/book-demo"
            variant="mint"
            size="sm"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            Book a Demo
          </ElevatedButton>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-[#F5F5F5] hover:bg-white/5 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-6"
          >
            <div className="flex flex-col gap-1">
              {[...CENTER_LINKS, { label: 'Contact', to: '/contact' }].map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    className={`min-h-[44px] flex items-center justify-between px-3 rounded-lg font-mono text-sm transition-colors ${
                      active
                        ? 'bg-white/[0.07] text-[#80FB7F] font-semibold'
                        : 'text-[#F5F5F5]/80 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10">
                <ElevatedButton
                  to="/book-demo"
                  variant="mint"
                  size="md"
                  className="w-full"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                >
                  Book a Demo
                </ElevatedButton>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
