'use client';

import React from 'react';
import Link from 'next/link';
import Logo from './Logo';
import {
  PUBLIC_EMAIL,
  PHONE_DISPLAY,
  LOCATION,
  LOCATION_SUB,
  TAGLINE,
  SOCIAL_LINKS,
  registrationInfo,
  gmailUrl,
  whatsappUrl,
} from '@/data/site';
import { primaryServicePillars } from '@/data/departments';
import { Phone, MapPin, Download, Bot } from 'lucide-react';
import {
  InstagramIcon,
  LinkedinIcon,
  FacebookIcon,
  YoutubeIcon,
  WhatsAppBrandIcon,
  GmailBrandIcon,
} from '@/components/ui/SocialIcons';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { openAiChat } from '@/components/chat/ChatLauncher';
import { openInstallAppModal } from '@/lib/pwa';

export default function Footer() {
  const handleResetConsent = () => {
    try {
      localStorage.removeItem('autentech_consent');
      localStorage.removeItem('lumavane_consent');
      window.location.reload();
    } catch {
      // ignore
    }
  };

  return (
    <footer className="w-full bg-bg border-t border-hair pt-16 pb-24 md:pb-14 text-ink-soft relative z-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-hair">
        {/* Brand Column (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Logo size="lg" />
          <p className="text-xs font-mono text-cyan leading-relaxed">
            &ldquo;{TAGLINE}&rdquo;
          </p>
          <p className="text-sm text-ink-soft max-w-sm leading-relaxed">
            Full-service agency delivering AI Solutions, Software Development, Digital Marketing, and Creative Media &amp; Video Production under one roof.
          </p>

          {/* Social Icons: Instagram, LinkedIn, Facebook, YouTube */}
          <div className="flex items-center gap-2.5 pt-2">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-hair bg-bg-2 hover:border-signal text-ink-soft hover:text-signal transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="AutenTech Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-hair bg-bg-2 hover:border-signal text-ink-soft hover:text-signal transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="AutenTech LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-hair bg-bg-2 hover:border-signal text-ink-soft hover:text-signal transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="AutenTech Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-hair bg-bg-2 hover:border-cyan text-ink-soft hover:text-cyan transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="AutenTech YouTube"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Services Column (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h4 className="font-display font-semibold text-sm text-ink uppercase tracking-wider">
            Services
          </h4>
          <ul className="flex flex-col gap-1 md:gap-2.5 text-sm">
            {primaryServicePillars.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/services/${d.slug}`}
                  className="hover:text-[#06B6D4] transition-colors inline-flex items-center min-h-[38px] md:min-h-0"
                >
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h4 className="font-display font-semibold text-sm text-ink uppercase tracking-wider">
            Links
          </h4>
          <ul className="flex flex-col gap-1 md:gap-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-[#06B6D4] transition-colors inline-flex items-center min-h-[38px] md:min-h-0">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#services" className="hover:text-[#06B6D4] transition-colors inline-flex items-center min-h-[38px] md:min-h-0">
                Services
              </Link>
            </li>
            <li>
              <Link href="/#work" className="hover:text-[#06B6D4] transition-colors inline-flex items-center min-h-[38px] md:min-h-0">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#06B6D4] transition-colors inline-flex items-center min-h-[38px] md:min-h-0">
                About
              </Link>
            </li>
            <li>
              <Link href="/#cta" className="hover:text-[#3B82F6] transition-colors font-semibold text-[#3B82F6] inline-flex items-center min-h-[38px] md:min-h-0">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Contact Column (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-3 text-sm">
          <h4 className="font-display font-semibold text-sm text-ink uppercase tracking-wider">
            Contact (WhatsApp &amp; Gmail)
          </h4>
          <div className="flex flex-col gap-3">
            <a
              href={gmailUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-[#06B6D4] transition-colors"
            >
              <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm">
                <GmailBrandIcon className="w-5 h-5" />
              </span>
              <span className="truncate font-medium">{PUBLIC_EMAIL}</span>
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-[#25D366] transition-colors"
            >
              <WhatsAppBrandIcon className="w-7 h-7 shrink-0" />
              <span className="font-medium">WhatsApp: {PHONE_DISPLAY}</span>
            </a>
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#06B6D4] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
              <span>Call: {PHONE_DISPLAY}</span>
            </a>
            <div className="inline-flex items-start gap-2.5 p-2.5 rounded-xl bg-signal/10 border border-signal/25 mt-1">
              <MapPin className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-ink">
                  Service Area: <span className="text-[#10B981]">{LOCATION}</span>
                </div>
                <div className="text-[11px] text-ink-soft mt-0.5">{LOCATION_SUB}</div>
              </div>
            </div>
            <button
              onClick={() => openInstallAppModal()}
              className="inline-flex items-center gap-1.5 hover:text-[#06B6D4] transition-colors text-left text-xs pt-1"
            >
              <Download className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>Install AutenTech Web App</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Controls */}
      <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-faint">
        <div>
          © {new Date().getFullYear()} AutenTech. All rights reserved.
          {registrationInfo.name && registrationInfo.number && (
            <span className="ml-2">
              Registered: {registrationInfo.name} ({registrationInfo.number})
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            onClick={() => openAiChat()}
            type="button"
            className="hover:text-[#06B6D4] transition-colors inline-flex items-center gap-1.5 text-[#3B82F6] font-semibold"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Assistant</span>
          </button>
          <ThemeToggle />
          <Link href="/privacy" className="hover:text-ink transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-ink transition-colors">
            Terms of Service
          </Link>
          <button
            onClick={handleResetConsent}
            className="hover:text-[#06B6D4] transition-colors underline"
          >
            Cookie Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
