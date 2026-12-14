'use client';

import React from 'react';
import Link from 'next/link';
import { founders } from '@/data/site';
import Avatar from '@/components/ui/Avatar';
import { LinkedinIcon } from '@/components/ui/SocialIcons';
import { ArrowRight, UserCheck } from 'lucide-react';

export default function FounderBlock() {
  const primaryFounder = founders[0]; // Shiv Raj Singh

  return (
    <section
      id="team"
      className="scene-container relative py-20 px-6 max-w-5xl mx-auto z-10 border-t border-hair"
    >
      <div className="flex flex-col items-center text-center gap-3 mb-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-glass border border-hair text-xs font-mono font-semibold uppercase tracking-widest text-signal">
          <UserCheck className="w-3.5 h-3.5 text-signal" />
          <span>Leadership</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink">
          Who is behind AutenTech
        </h2>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-xl">
          Small team. Direct access to the people building it. Honest about what we have done so far.
        </p>
      </div>

      <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl glass-panel border border-hair shadow-2 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden bg-bg-2/80">
        <div className="shrink-0">
          <Avatar
            name={primaryFounder.name}
            photo={primaryFounder.photo}
            size={76}
          />
        </div>

        <div className="flex-1 flex flex-col gap-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
            <div>
              <h3 className="font-display font-bold text-xl text-ink">
                {primaryFounder.name}
              </h3>
              <div className="text-xs font-mono font-semibold text-signal mt-0.5">
                {primaryFounder.role}
              </div>
            </div>

            {primaryFounder.linkedin && (
              <a
                href={primaryFounder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border border-hair hover:border-signal/50 bg-glass text-xs text-ink-soft hover:text-signal transition-colors focus-visible:outline-signal w-fit mx-auto sm:mx-0"
                aria-label={`${primaryFounder.name} LinkedIn Profile`}
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          <p className="text-xs sm:text-sm text-ink-soft leading-relaxed border-t border-hair/50 pt-3">
            {primaryFounder.bio && !primaryFounder.bio.startsWith('[')
              ? primaryFounder.bio
              : 'Leading software engineering, AI architecture, and cloud infrastructure at AutenTech. Working directly with clients from concept through production deployment.'}
          </p>

          <div className="pt-2">
            <Link
              href="/about"
              className="text-xs font-semibold text-ink-soft hover:text-signal transition-colors inline-flex items-center gap-1"
            >
              <span>Learn more on About page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
