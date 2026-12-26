'use client';

import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { SpotlightCanvas } from '../components/SpotlightCanvas';
import { HeroZLogoReveal } from '../components/ZindexLogo';
import { ElevatedButton } from '../components/ElevatedButton';
import { AnimatedReveal, SectionHeading } from '../components/EditorialMotion';
import { ZindexErpShowcase } from '../components/ZindexErpShowcase';
import { ServicesAccordion } from '../components/ServicesAccordion';

export function HomePage() {
  const skipIntro =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const scrollToWork = () => {
    const el = document.getElementById('home-capabilities');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black text-[#F5F5F5]">
      {/* HERO SECTION — THE SIGNATURE EXPERIENCE */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-14 overflow-hidden bg-black">
        <SpotlightCanvas intensity="hero" />

        <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Central Animated Z Logo */}
          <div className="mb-6 sm:mb-8">
            <HeroZLogoReveal />
          </div>

          {/* Staggered Brand Name */}
          <motion.p
            initial={skipIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: skipIntro ? 0 : 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs sm:text-sm tracking-[0.28em] uppercase text-[#F5F5F5]/80 mb-4"
          >
            ZINDEX TECHNOLOGIES
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={skipIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: skipIntro ? 0 : 0.86, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-[clamp(2.25rem,5vw,4.25rem)] font-semibold tracking-tight text-white leading-[1.1] text-balance"
          >
            Engineering What Comes{' '}
            <span className="z-gradient-text">Next.</span>
          </motion.h1>

          {/* Supporting Description */}
          <motion.p
            initial={skipIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: skipIntro ? 0 : 0.98, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-lg text-[#F5F5F5]/72 max-w-2xl leading-relaxed"
          >
            Zindex Technologies builds custom software, college ERP solutions, mobile applications and modern websites for businesses and educational institutions in Kerala, India.
          </motion.p>

          {/* Signature Elevated 3D CTAs */}
          <motion.div
            initial={skipIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: skipIntro ? 0 : 1.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
          >
            <ElevatedButton
              to="/products"
              variant="cream"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Our Work
            </ElevatedButton>
            <ElevatedButton
              to="/book-demo"
              variant="mint"
              size="lg"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Book a Demo
            </ElevatedButton>
          </motion.div>
        </div>

        {/* Minimal Animated Scroll Indicator */}
        <motion.button
          type="button"
          onClick={scrollToWork}
          aria-label="Scroll to capabilities section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: skipIntro ? 0 : 1.25 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-1.5 text-[#F5F5F5]/45 hover:text-[#80FB7F] transition-colors cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-[0.24em] uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </section>

      {/* SECTION 2: CORE ENGINEERING DISCIPLINES */}
      <section
        id="home-capabilities"
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-[#050505]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <SectionHeading
              eyebrow="Capabilities"
              title="Technology, Built With Purpose."
              description="From foundational software architecture to intelligent automation, every system we ship is engineered for clarity, durability, and real operational impact."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-sm text-[#80FB7F] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ServicesAccordion />
        </div>
      </section>

      {/* SECTION 3: FLAGSHIP PRODUCT SPOTLIGHT — ZINDEX ERP */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Flagship Product"
              title="Zindex ERP"
              description="An intelligent college management platform designed to simplify academic administration, institutional operations, and everyday workflows."
            />
            <ElevatedButton
              to="/products"
              variant="mint"
              size="md"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Discover Zindex ERP
            </ElevatedButton>
          </div>

          <ZindexErpShowcase compact />
        </div>
      </section>

      {/* SECTION 4: ENGINEERING PHILOSOPHY */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <AnimatedReveal className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#FB884E] mb-4">
              Philosophy
            </p>
            <h2 className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance leading-[1.18]">
              We Think Beyond Software.
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <p className="text-lg sm:text-xl text-[#F5F5F5]/85 leading-relaxed">
              Great software does not overwhelm its users with complexity. It removes friction, clarifies decisions, and scales quietly alongside the organization it serves.
            </p>
            <p className="text-base text-[#F5F5F5]/65 leading-relaxed max-w-2xl">
              At Zindex Technologies, engineering rigor meets restrained product design. Every system begins with first-principles problem framing and ends with measurable operational velocity.
            </p>
            <div className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-mono text-sm text-[#FEF5F5] border-b border-[#80FB7F]/60 pb-1 hover:text-[#80FB7F] transition-colors"
              >
                <span>Explore our services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedReveal>
        </div>
      </section>
    </div>
  );
}
