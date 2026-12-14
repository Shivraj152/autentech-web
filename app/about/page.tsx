import React from 'react';
import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { founders, gmailUrl, PHONE_DISPLAY, PUBLIC_EMAIL, whatsappUrl } from '@/data/site';
import Avatar from '@/components/ui/Avatar';
import PageFeedback from '@/components/ui/PageFeedback';
import { ShieldAlert, CheckCircle2, Cpu, MessageCircle, Mail } from 'lucide-react';
import { LinkedinIcon } from '@/components/ui/SocialIcons';

export const metadata: Metadata = {
  title: 'About Us & Founders',
  description:
    'Meet the engineering founders behind AutenTech. Remote-first technology & creative studio serving clients across India and worldwide.',
};

export default function AboutPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-24 sm:py-28 flex flex-col gap-12 sm:gap-16">
      {/* Hero Header */}
      <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-bold text-signal uppercase tracking-widest">
          About AutenTech
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
          {copy.pages.about.title}
        </h1>
        <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
          {copy.pages.about.intro}
        </p>
      </div>

      {/* Two Founder Cards (§6, §13.1, §15.1, §25.4) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {founders.map((founder, idx) => (
          <div
            key={idx}
            className="p-5 sm:p-8 rounded-3xl glass-panel border-hair shadow-2 flex flex-col justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <Avatar name={founder.name} size={72} />
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg sm:text-xl text-ink">{founder.name}</h3>
                <div className="text-xs font-semibold text-signal mt-0.5">{founder.role}</div>
                {founder.linkedin && (
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-ink-soft hover:text-signal transition-colors mt-1 min-h-[38px] sm:min-h-0"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed border-t border-hair/50 pt-4">
              {founder.bio}
            </p>
          </div>
        ))}
      </div>

      {/* How We Work: 3 Principles (§13.1) */}
      <div className="flex flex-col gap-6 p-8 rounded-3xl bg-bg-2 border border-hair">
        <h2 className="font-display text-2xl font-bold text-ink">
          How We Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.pages.about.principles.map((p, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-signal font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{p.title}</span>
              </div>
              <p className="text-xs text-ink-soft leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tools We Work With (§13.1) */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-signal" />
          <h2 className="font-display text-xl font-bold text-ink">
            {copy.pages.about.toolsTitle}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {copy.pages.about.tools.map((tool, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-xl bg-glass border border-hair text-xs font-mono font-medium text-ink"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* "What we don't do" glass card (§6, §13) */}
      <div className="p-6 rounded-2xl glass-panel border-hair bg-glass/60 flex flex-col sm:flex-row items-start gap-4">
        <div className="p-2.5 rounded-xl bg-violet/20 text-violet shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-display font-semibold text-sm text-ink">
            {copy.whatWeDontDo.heading}
          </h3>
          <p className="text-xs text-ink-soft">{copy.whatWeDontDo.sub}</p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2 text-xs text-ink-soft list-disc list-inside">
            {copy.whatWeDontDo.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center flex flex-col items-center gap-4 py-6 border-t border-hair/50">
        <h3 className="font-display text-2xl font-bold text-ink">
          Want to discuss your systems with us directly?
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="primary"
            className="px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-sm font-bold inline-flex items-center gap-2 min-h-[44px] transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>WhatsApp ({PHONE_DISPLAY})</span>
          </a>
          <a
            href={gmailUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta-btn px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2 min-h-[44px]"
          >
            <Mail className="w-4 h-4" />
            <span>Gmail ({PUBLIC_EMAIL})</span>
          </a>
        </div>
      </div>

      <PageFeedback />
    </div>
  );
}
