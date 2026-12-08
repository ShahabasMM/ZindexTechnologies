'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Plus } from 'lucide-react';
import Link from 'next/link';
import type { ServiceVisualId } from './ServiceVisual';

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  visual: ServiceVisualId;
  deliverables: string[];
  outcome: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'custom-software',
    num: '01.',
    title: 'Custom Software Development',
    tagline: 'Tailored software solutions designed around business requirements.',
    description:
      'We architect bespoke platforms from the ground up when off-the-shelf tools force compromises—delivering clean domain models, reliable APIs, and maintainable systems built for longevity.',
    visual: 'custom-software',
    deliverables: [
      'Domain-driven system architecture & API design',
      'Legacy system modernization & data migration',
      'Role-based access control & audit logging',
    ],
    outcome: 'Software aligned 1:1 with how your teams actually operate.',
  },
  {
    id: 'web-applications',
    num: '02.',
    title: 'Web Application Development',
    tagline: 'Modern, scalable, and high-performance web applications.',
    description:
      'Fast, responsive browser applications engineered with strict type safety, predictable state management, and fluid interface responsiveness across desktop and mobile.',
    visual: 'web-applications',
    deliverables: [
      'Full-stack TypeScript & React / Next.js applications',
      'High-density data grids, reporting & live workflows',
      'Performance optimization & accessibility compliance',
    ],
    outcome: 'Sub-second interactions that teams enjoy using every day.',
  },
  {
    id: 'enterprise-solutions',
    num: '03.',
    title: 'Enterprise Solutions',
    tagline: 'Intelligent systems that simplify complex business operations.',
    description:
      'Unify multi-department workflows, financial ledgers, institutional records, and executive reporting into one coherent, secure operating backbone.',
    visual: 'enterprise-solutions',
    deliverables: [
      'Multi-campus & multi-tenant ERP architectures',
      'Automated approval pipelines & compliance reporting',
      'Third-party payment, identity & ERP integrations',
    ],
    outcome: 'Eliminate spreadsheet silos and manual cross-team reconciliation.',
  },
  {
    id: 'ai-automation',
    num: '04.',
    title: 'AI & Automation',
    tagline: 'Practical AI-powered experiences and workflow automation.',
    description:
      'We deploy targeted AI capabilities and deterministic workflow pipelines that classify documents, summarize operational signals, and automate repetitive coordination.',
    visual: 'ai-automation',
    deliverables: [
      'Intelligent document intake & structured extraction',
      'Human-in-the-loop workflow orchestration',
      'Natural-language search & operational assistants',
    ],
    outcome: 'Hours of manual triage reduced to verified seconds.',
  },
  {
    id: 'ui-ux-design',
    num: '05.',
    title: 'UI/UX & Product Design',
    tagline: 'Beautiful, intuitive, and functional digital experiences.',
    description:
      'Intentional visual systems, clean information hierarchy, and tactile interaction design that make complex software feel effortless from the very first session.',
    visual: 'ui-ux-design',
    deliverables: [
      'Design systems & component architecture',
      'Interactive prototypes & user workflow mapping',
      'Responsive dark & light interface craft',
    ],
    outcome: 'Higher adoption and dramatically shorter onboarding cycles.',
  },
  {
    id: 'tech-consulting',
    num: '06.',
    title: 'Technology Consulting',
    tagline: 'Helping organizations make smarter technology decisions.',
    description:
      'Clear technical advisory on architecture selection, build-vs-buy trade-offs, security posture, and phased delivery roadmaps before engineering resources are committed.',
    visual: 'tech-consulting',
    deliverables: [
      'Architecture audits & technical due diligence',
      'Cloud infrastructure & cost efficiency roadmaps',
      'Product strategy & engineering team enablement',
    ],
    outcome: 'Confident technical decisions backed by real engineering experience.',
  },
];

interface ServicesAccordionProps {
  initialExpandedId?: string | null;
}

export function ServicesAccordion({ initialExpandedId = null }: ServicesAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(initialExpandedId);

  useEffect(() => {
    if (initialExpandedId) {
      setExpandedId(initialExpandedId);
    }
  }, [initialExpandedId]);

  return (
    <div
      className="divide-y divide-white/[0.08] border-y border-white/[0.08]"
      data-testid="services-accordion"
    >
      {SERVICES_LIST.map((service) => {
        const isOpen = expandedId === service.id;
        const panelId = `service-panel-${service.id}`;

        return (
          <div
            key={service.id}
            id={service.id}
            className="transition-colors duration-300"
          >
            {/* Minimal Header Row: Index + Service Name + Plus Icon Toggle */}
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setExpandedId(isOpen ? null : service.id)}
              className="group w-full py-6 sm:py-7 px-1 sm:px-2 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80FB7F] rounded-lg"
            >
              <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                <span
                  className={`font-mono text-xs sm:text-sm tracking-[0.18em] shrink-0 transition-colors duration-200 ${
                    isOpen ? 'text-[#80FB7F]' : 'text-[#00F9AE]/80 group-hover:text-[#80FB7F]'
                  }`}
                >
                  {service.num}
                </span>
                <h3
                  className={`font-mono text-lg sm:text-2xl lg:text-[1.7rem] font-medium tracking-tight transition-colors duration-200 truncate sm:whitespace-normal ${
                    isOpen ? 'text-white' : 'text-[#F5F5F5]/90 group-hover:text-white'
                  }`}
                >
                  {service.title}
                </h3>
              </div>

              <span
                aria-hidden="true"
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? 'border-[#80FB7F]/70 bg-[#80FB7F]/15 text-[#80FB7F]'
                    : 'border-white/15 bg-white/[0.03] text-[#F5F5F5]/75 group-hover:border-[#80FB7F]/55 group-hover:bg-[#80FB7F]/10 group-hover:text-[#80FB7F]'
                }`}
              >
                <Plus
                  className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                />
              </span>
            </button>

            {/* Smooth Expandable Details Panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 pt-2 sm:pl-14 lg:pl-[4.75rem] pr-1 sm:pr-2 max-w-3xl space-y-4">
                    <p className="font-mono text-sm sm:text-base text-[#FEF5F5]/95">
                      {service.tagline}
                    </p>

                    <p className="text-sm sm:text-base text-[#F5F5F5]/68 leading-relaxed">
                      {service.description}
                    </p>

                    <Link
                      href={`/contact?subject=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 pt-1 font-mono text-xs text-[#FFE047] hover:underline"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
