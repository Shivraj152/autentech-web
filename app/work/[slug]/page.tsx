import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getVisibleCaseStudies, caseStudies } from '@/data/caseStudies';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { ChevronRight, MessageCircle, Mail } from 'lucide-react';
import PageFeedback from '@/components/ui/PageFeedback';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getVisibleCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug && cs.approved && cs.permissionConfirmed);
  if (!study) return {};

  return {
    title: `${study.title} | Case Study`,
    description: study.result,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug && cs.approved && cs.permissionConfirmed);

  if (!study) {
    notFound();
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-28 flex flex-col gap-12">
      <nav aria-label="Breadcrumbs" className="flex items-center gap-2 text-xs font-mono text-ink-faint">
        <Link href="/" className="hover:text-signal transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/#work" className="hover:text-signal transition-colors">
          Work
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-signal font-semibold">{study.client}</span>
      </nav>

      <div className="flex flex-col gap-4">
        <span className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
          Client Case Study · {study.client}
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink">
          {study.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 rounded-3xl glass-panel border-hair">
        <div className="flex flex-col gap-2">
          <h2 className="font-display font-bold text-lg text-ink">The Problem</h2>
          <p className="text-sm text-ink-soft leading-relaxed">{study.problem}</p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-display font-bold text-lg text-ink">What We Built</h2>
          <p className="text-sm text-ink-soft leading-relaxed">{study.built}</p>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-bg-2 border border-hair flex flex-col gap-4">
        <h2 className="font-display font-bold text-xl text-ink">Measured Results</h2>
        <p className="text-base text-ink-soft leading-relaxed">{study.result}</p>
      </div>

      {study.quote && (
        <blockquote className="p-8 rounded-3xl bg-glass border border-signal/30 flex flex-col gap-3 italic">
          <p className="text-base text-ink">&ldquo;{study.quote.text}&rdquo;</p>
          <cite className="not-italic text-xs text-signal font-semibold">
            — {study.quote.name}, {study.quote.role}
          </cite>
        </blockquote>
      )}

      <div className="text-center pt-8 border-t border-hair/50 flex flex-col items-center gap-4">
        <h3 className="font-display text-2xl font-bold text-ink">
          Ready to achieve similar results for your business?
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={whatsappUrl(`Hi AutenTech, I'd like to discuss a project similar to "${study.title}".`)}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="primary"
            className="px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-sm font-bold inline-flex items-center gap-2 min-h-[44px] transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href={gmailUrl(`Case Study Inquiry: ${study.title}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta-btn px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2 min-h-[44px]"
          >
            <Mail className="w-4 h-4" />
            <span>Email via Gmail</span>
          </a>
        </div>
      </div>

      <PageFeedback />
    </div>
  );
}
