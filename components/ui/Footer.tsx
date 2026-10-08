'use client';

import React from 'react';
import Link from 'next/link';
import Logo from './Logo';
import {
  PUBLIC_EMAIL,
  PHONE_DISPLAY,
  LOCATION,
  LOCATION_SUB,
  WORKING_HOURS,
  founders,
  registrationInfo,
  whatsappUrl,
} from '@/data/site';
import { departmentList } from '@/data/departments';
import { copy } from '@/data/copy';
import { Mail, Phone, MapPin, MessageSquare, Download } from 'lucide-react';
import { LinkedinIcon } from '@/components/ui/SocialIcons';
import { setAnalyticsConsent } from '@/lib/analytics';

export default function Footer() {
  const handleResetConsent = () => {
    try {
      localStorage.removeItem('lumavane_consent');
      window.location.reload();
    } catch (e) {
      // ignore
    }
  };

  const handleInstallClick = () => {
    window.dispatchEvent(new CustomEvent('lumavane_scope_complete'));
  };

  return (
    <footer className="w-full bg-bg-2 border-t border-hair pt-16 pb-24 md:pb-16 text-ink-soft relative z-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-hair">
        {/* Brand Column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Logo size="lg" />
          <p className="text-sm text-ink-soft max-w-sm leading-relaxed">
            {copy.meta.description}
          </p>
          <div className="flex items-center gap-3 pt-2">
            {founders[0].linkedin && (
              <a
                href={founders[0].linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-hair hover:border-signal/50 text-ink-soft hover:text-signal transition-colors focus-visible:outline-signal"
                aria-label="Shivraj Singh LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-hair hover:border-signal/50 text-[#25D366] transition-colors focus-visible:outline-signal"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Departments Column */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-semibold text-sm text-ink uppercase tracking-wider">
            Departments
          </h4>
          <ul className="flex flex-col gap-2 text-sm">
            {departmentList.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/services/${d.slug}`}
                  className="hover:text-signal transition-colors"
                >
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation & Company */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-semibold text-sm text-ink uppercase tracking-wider">
            Lumavane
          </h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-signal transition-colors">
                About Us & Founders
              </Link>
            </li>
            <li>
              <Link href="/#process" className="hover:text-signal transition-colors">
                How We Work
              </Link>
            </li>
            <li>
              <Link href="/#work" className="hover:text-signal transition-colors">
                Concept Projects
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-signal transition-colors font-semibold text-signal">
                Book Architecture Call
              </Link>
            </li>
            <li>
              <button
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 hover:text-signal transition-colors text-left"
              >
                <Download className="w-3.5 h-3.5" />
                Install Web App
              </button>
            </li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div className="flex flex-col gap-3 text-sm">
          <h4 className="font-display font-semibold text-sm text-ink uppercase tracking-wider">
            Direct Contact
          </h4>
          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${PUBLIC_EMAIL}`}
              className="inline-flex items-center gap-2 hover:text-signal transition-colors"
            >
              <Mail className="w-4 h-4 text-signal shrink-0" />
              <span className="truncate">{PUBLIC_EMAIL}</span>
            </a>
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-signal transition-colors"
            >
              <Phone className="w-4 h-4 text-signal shrink-0" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <div className="inline-flex items-start gap-2 text-ink-faint">
              <MapPin className="w-4 h-4 text-signal shrink-0 mt-0.5" />
              <div>
                <div>{LOCATION}</div>
                <div className="text-xs">{LOCATION_SUB}</div>
              </div>
            </div>
            <div className="text-xs text-ink-faint mt-1">
              Working hours: {WORKING_HOURS}. Calls scheduled in all time zones.
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Legal & Cookie Controls */}
      <div className="max-w-6xl mx-auto px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-faint">
        <div>
          © {new Date().getFullYear()} Lumavane. All rights reserved.
          {registrationInfo.name && registrationInfo.number && (
            <span className="ml-2">
              Registered: {registrationInfo.name} ({registrationInfo.number})
            </span>
          )}
        </div>

        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-ink transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-ink transition-colors">
            Terms of Service
          </Link>
          <button
            onClick={handleResetConsent}
            className="hover:text-signal transition-colors underline"
          >
            Cookie Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
