import {
  ArrowUpRight,
  BookMarked,
  Calculator,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  LayoutGrid,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { SpotlightCanvas } from '../components/SpotlightCanvas';
import { ElevatedButton } from '../components/ElevatedButton';
import { AnimatedReveal, SectionHeading } from '../components/EditorialMotion';
import { ZindexErpShowcase } from '../components/ZindexErpShowcase';

interface ErpHighlightCard {
  title: string;
  description: string;
  accent: string;
  icon: ComponentType<{ className?: string }>;
}

const ERP_CAPABILITY_CARDS: ErpHighlightCard[] = [
  {
    title: '50+ Integrated Modules',
    description:
      'Admissions, masters, timetable, exams, student TC, ID cards, and campus administration working from one core.',
    accent: '#80FB7F',
    icon: LayoutGrid,
  },
  {
    title: 'Integrated Report System',
    description:
      'Every module includes built-in live reports, monthly summaries, department filters, and one-click PDF exports.',
    accent: '#00F9AE',
    icon: FileSpreadsheet,
  },
  {
    title: 'Integrated Library',
    description:
      'Catalog search, reservations, student and staff book issues, and real-time copy availability in one place.',
    accent: '#FEF5F5',
    icon: BookMarked,
  },
  {
    title: 'Integrated Accounts',
    description:
      'Full accounting workspace with groups, ledgers, voucher entries, Day Book, Trial Balance, and Balance Sheet.',
    accent: '#FB884E',
    icon: Calculator,
  },
  {
    title: 'Smart Attendance & Exams',
    description:
      'Hour-wise student attendance, internal marks, and live result publishing synced automatically across cohorts.',
    accent: '#FFE047',
    icon: GraduationCap,
  },
  {
    title: 'Connected Website CMS',
    description:
      'Publish courses, faculty profiles, calendars, flash news, and student portals straight from Zindex ERP.',
    accent: '#80FB7F',
    icon: Globe,
  },
];

export function ProductsPage() {
  return (
    <div className="bg-black text-[#F5F5F5] pt-28 sm:pt-36">
      {/* Product Launch Hero */}
      <section className="relative pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] overflow-hidden">
        <SpotlightCanvas intensity="subtle" />
        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#80FB7F] mb-4">
                Flagship Enterprise Product
              </p>
              <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1] text-balance">
                Zindex <span className="z-gradient-text">ERP</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-[#F5F5F5]/75 leading-relaxed max-w-2xl">
                Zindex ERP is college management software for admissions, student attendance, exams, library, accounts and everyday academic administration.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <ElevatedButton
                to="/book-demo?product=Zindex+ERP"
                variant="mint"
                size="lg"
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Discover Zindex ERP
              </ElevatedButton>
            </div>
          </div>
        </div>
      </section>

      {/* Real 3D MacBook Pro Video Showcase */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <ZindexErpShowcase />
        </div>
      </section>

      {/* Simple & Clean Ecosystem Cards */}
      <section
        className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-black"
        data-testid="erp-ecosystem-cards"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Unified Campus Suite"
            title="50+ modules engineered as one institutional backbone."
            description="Every department shares real-time data with built-in reports, library management, accounting, and web publishing."
            className="mb-12"
          />

          <AnimatedReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ERP_CAPABILITY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#060608] p-6 sm:p-7 hover:border-white/20 transition-colors space-y-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: card.accent }} className="shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-mono text-base sm:text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#F5F5F5]/65 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </AnimatedReveal>
        </div>
      </section>

      {/* Extensible Product Ecosystem CTA */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FB884E] mb-2">
              Product Ecosystem
            </p>
            <h2 className="font-mono text-2xl sm:text-3xl font-semibold text-white text-balance">
              Built on an extensible core for tomorrow&apos;s Zindex suite.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5F5F5]/65 leading-relaxed">
              Alongside Zindex ERP, our product engineering division builds dedicated vertical software and custom enterprise platforms tailored to emerging institutional needs.
            </p>
          </div>
          <ElevatedButton
            to="/book-demo?product=Zindex+ERP"
            variant="mint"
            size="md"
            icon={<ArrowUpRight className="w-4 h-4" />}
          >
            Schedule Zindex ERP Demo
          </ElevatedButton>
        </div>
      </section>
    </div>
  );
}
