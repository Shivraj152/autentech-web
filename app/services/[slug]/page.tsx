import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { departments, departmentList } from '@/data/departments';
import { copy } from '@/data/copy';
import { SITE_NAME, PUBLIC_EMAIL, PHONE_DISPLAY, whatsappUrl, gmailUrl } from '@/data/site';
import PageFeedback from '@/components/ui/PageFeedback';
import CreativeMediaShowcase from '@/components/media/CreativeMediaShowcase';
import ServiceCapabilitiesGrid from '@/components/sections/ServiceCapabilitiesGrid';
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  HelpCircle,
  Layers,
  MessageSquare,
  Mail,
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return departmentList.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dept = departments[slug];
  if (!dept) return {};

  return {
    title: `${dept.title} Services`,
    description: `${dept.tagline} Contact AutenTech directly on WhatsApp or Gmail.`,
    openGraph: {
      title: `${dept.title} | ${SITE_NAME}`,
      description: dept.tagline,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const dept = departments[slug];

  if (!dept) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autentech.com';

  // Global FAQ subset for service page (cost, timeline, support per §13.1 & §24.2)
  const globalFaqSubset = copy.faq.items.slice(0, 3);
  const combinedFaq = [
    ...dept.faq,
    ...globalFaqSubset.map((item, i) => ({
      id: `global-${i}`,
      question: item.question,
      answer: item.answer,
    })),
  ];

  // Structured Data: Service + FAQPage + BreadcrumbList (§24.2)
  const jsonLdService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: dept.title,
    description: dept.intro,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
      email: PUBLIC_EMAIL,
      telephone: PHONE_DISPLAY,
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: combinedFaq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  const jsonLdBreadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${siteUrl}/#services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: dept.title,
        item: `${siteUrl}/services/${dept.slug}`,
      },
    ],
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-28 flex flex-col gap-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />

      {/* 5. Breadcrumbs (§24.2) */}
      <nav aria-label="Breadcrumbs" className="flex items-center gap-2 text-xs font-mono text-ink-faint">
        <Link href="/" className="hover:text-signal transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/#services" className="hover:text-signal transition-colors">
          Services
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-signal font-semibold">{dept.title}</span>
      </nav>

      {/* 1. Header & Unique Intro (§24.2) */}
      <div className="flex flex-col gap-5 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/15 border border-signal/30 text-xs font-mono font-semibold text-signal uppercase tracking-wider w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-signal" />
          <span>Department Services</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
          {dept.title}
        </h1>
        <p className="text-lg sm:text-xl text-ink font-medium leading-snug">
          {dept.headline}
        </p>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
          {dept.intro}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <a
            href={whatsappUrl(`Hi AutenTech, I'd like to discuss ${dept.title} for my project.`)}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="primary"
            className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 min-h-[44px] transition-colors"
          >
            <MessageSquare className="w-4 h-4 fill-slate-950" />
            <span>WhatsApp ({PHONE_DISPLAY})</span>
          </a>
          <a
            href={gmailUrl(`${dept.title} Inquiry - AutenTech`, `Hi AutenTech,\n\nI'd like to discuss ${dept.title} for my project.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta-btn px-6 py-3 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Mail className="w-4 h-4" />
            <span>Gmail ({PUBLIC_EMAIL})</span>
          </a>
        </div>
      </div>

      {/* Dedicated Interactive Media Showcase for Creative Media Department */}
      {dept.slug === 'creative-media' && (
        <section className="w-full">
          <CreativeMediaShowcase />
        </section>
      )}

      {/* 2. "What we can help with": Interactive Service Cards */}
      <Suspense fallback={null}>
        <ServiceCapabilitiesGrid services={dept.services} deptTitle={dept.title} />
      </Suspense>

      {/* 3. "Is this right for you?": 3 Lines (§24.2) */}
      <div className="p-8 rounded-3xl bg-bg-2 border border-hair flex flex-col gap-4">
        <h2 className="font-display text-xl font-bold text-ink">
          Is this right for you?
        </h2>
        <ul className="flex flex-col gap-2.5">
          {dept.whoItsFor.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-ink-soft">
              <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. "How we'd start": 5 Process Steps (§13.1) */}
      <div className="flex flex-col gap-6">
        <h2 className="font-display text-2xl font-bold text-ink">
          How We&apos;d Start
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
          {copy.process.steps.map((st) => (
            <div key={st.number} className="p-4 rounded-xl glass-panel border-hair flex flex-col gap-2">
              <span className="font-mono text-sm font-bold text-signal">{st.number}</span>
              <span className="font-semibold text-xs text-ink">{st.title}</span>
              <span className="text-[11px] text-ink-soft leading-relaxed">{st.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Department FAQ (§24.2) */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-signal" />
          <h2 className="font-display text-2xl font-bold text-ink">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {combinedFaq.map((f) => (
            <details
              key={f.id}
              className="group rounded-2xl glass-panel border-hair overflow-hidden transition-all duration-200 open:border-signal/40"
            >
              <summary className="p-5 font-semibold text-sm text-ink flex items-center justify-between cursor-pointer list-none focus-visible:outline-signal">
                <span>{f.question}</span>
                <span className="text-signal font-mono text-xs group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-5 pb-5 text-xs text-ink-soft leading-relaxed border-t border-hair/40 pt-3">
                {f.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* 6. Related Services: 2 Locked Pairs (§24.2) */}
      <div className="flex flex-col gap-6 border-t border-hair/50 pt-10">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-signal" />
          <h2 className="font-display text-xl font-bold text-ink">
            Related Services
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {dept.related.map((rel) => {
            const targetDept = departments[rel.slug];
            return (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="font-display font-bold text-base text-ink">
                    {targetDept.title}
                  </h3>
                  <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                    {rel.reason}
                  </p>
                </div>
                <span className="text-xs font-semibold text-signal inline-flex items-center gap-1.5 mt-2">
                  View department <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <PageFeedback />
    </div>
  );
}
