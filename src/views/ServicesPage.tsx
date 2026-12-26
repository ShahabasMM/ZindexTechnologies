'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { SpotlightCanvas } from '../components/SpotlightCanvas';
import { ElevatedButton } from '../components/ElevatedButton';
import { ServicesAccordion, SERVICES_LIST } from '../components/ServicesAccordion';

export function ServicesPage() {
  const [hashId, setHashId] = useState<string | null>(null);

  useEffect(() => {
    const readHash = () => setHashId(window.location.hash.slice(1) || null);
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  const validHashId =
    hashId && SERVICES_LIST.some((service) => service.id === hashId) ? hashId : null;

  return (
    <div className="bg-black text-[#F5F5F5] pt-28 sm:pt-36">
      {/* Page Hero */}
      <section className="relative pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] overflow-hidden">
        <SpotlightCanvas intensity="subtle" />
        <div className="relative max-w-7xl mx-auto">
          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#80FB7F] mb-4">
            Services
          </p>
          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white max-w-4xl leading-[1.1] text-balance">
            Technology, Built With Purpose.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#F5F5F5]/70 max-w-2xl leading-relaxed">
            Zindex Technologies develops custom software, web applications and business automation for organizations in Kerala and beyond. Select a discipline below to explore our approach.
          </p>
        </div>
      </section>

      {/* Minimal Services Accordion List */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-8 font-mono text-xl sm:text-2xl font-semibold text-white">Software development services</h2>
          <ServicesAccordion initialExpandedId={validHashId} />
        </div>
      </section>

      {/* Bottom Conversion Strip */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FB884E] mb-2">
              Project Scoping
            </p>
            <h2 className="font-mono text-2xl sm:text-3xl font-semibold text-white text-balance">
              Ready to architect your next software initiative?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ElevatedButton
              to="/book-demo"
              variant="mint"
              size="md"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Book a Demo
            </ElevatedButton>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl border border-white/15 font-mono text-sm text-[#F5F5F5] hover:border-[#80FB7F]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Contact Engineering
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
