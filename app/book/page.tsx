'use client';

import React, { useState, useEffect, Suspense, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import Cal, { getCalApi } from '@calcom/embed-react';
import { copy } from '@/data/copy';
import {
  DEPARTMENTS,
  DEPARTMENT_LABELS,
  BUDGET_TIERS,
  BUDGET_LABELS,
  TIMELINES,
  TIMELINE_LABELS,
  PROJECT_SIZES,
  PROJECT_SIZE_LABELS,
  CURRENCIES,
} from '@/data/formOptions';
import { whatsappUrl, PUBLIC_EMAIL, PHONE_DISPLAY } from '@/data/site';
import { track } from '@/lib/analytics';
import {
  CheckCircle2,
  AlertCircle,
  Calendar,
  Mail,
  Phone,
  MessageSquare,
  ShieldAlert,
  Send,
  RefreshCw,
} from 'lucide-react';
import PageFeedback from '@/components/ui/PageFeedback';

function BookContent() {
  const searchParams = useSearchParams();

  // URL search params pre-fill (§13)
  const paramDept = searchParams.get('department');
  const paramSize = searchParams.get('size');
  const paramTimeline = searchParams.get('timeline');
  const sentParam = searchParams.get('sent');
  const errorParam = searchParams.get('error');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    location: '',
    department: DEPARTMENTS.includes(paramDept as typeof DEPARTMENTS[number])
      ? (paramDept as typeof DEPARTMENTS[number])
      : 'software-engineering',
    currency: 'INR' as typeof CURRENCIES[number],
    budgetTier: 'tier-2' as typeof BUDGET_TIERS[number],
    timeline: TIMELINES.includes(paramTimeline as typeof TIMELINES[number])
      ? (paramTimeline as typeof TIMELINES[number])
      : '1-3-months',
    projectSize: PROJECT_SIZES.includes(paramSize as typeof PROJECT_SIZES[number])
      ? (paramSize as typeof PROJECT_SIZES[number])
      : 'growing',
    bottleneck: '',
    preferredTimes: '',
    website: '', // Honeypot
    consent: false,
    startedAt: 0,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(false);
  const [successLeadId, setSuccessLeadId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(
    errorParam ? 'Submission failed. Please try again or reach us via WhatsApp.' : null
  );

  // Cal.com embed status (§16.4, §23.3)
  const [calLoaded, setCalLoaded] = useState(false);
  const [calFailed, setCalFailed] = useState(false);

  const calLink = process.env.NEXT_PUBLIC_CAL_LINK;

  useEffect(() => {
    // Set time trap timestamp on mount (§23.3)
    setFormData((prev) => ({ ...prev, startedAt: Date.now() }));

    // Currency selector timezone check (§14.1)
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && !tz.includes('Kolkata') && !tz.includes('Calcutta')) {
        setFormData((prev) => ({ ...prev, currency: 'USD' }));
      }
    } catch (e) {}

    // Init Cal API
    (async function () {
      try {
        const cal = await getCalApi();
        cal('ui', {
          theme: 'dark',
          styles: { branding: { brandColor: '#c6ff3d' } },
          hideEventTypeDetails: false,
          layout: 'month_view',
        });
        setCalLoaded(true);
        track('calendar_loaded');
      } catch (err) {
        // Fallback after error
      }
    })();

    // 8-second Cal timeout fallback (§23.3)
    const calTimer = setTimeout(() => {
      if (!calLoaded) {
        setCalFailed(true);
        track('calendar_fallback_shown');
      }
    }, 8000);

    return () => clearTimeout(calTimer);
  }, [calLoaded]);

  const handleFieldFocus = () => {
    track('form_start');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});
    setServerError(null);

    // Offline check (§27.3)
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setServerError(copy.offline.formNotice);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
          track('form_submit_error', { reason: data.reason || 'validation' });
        } else {
          setServerError(copy.form.error);
          track('form_submit_error', { reason: 'server' });
        }
      } else {
        setSuccessLeadId(data.leadId);
        track('form_submit_success', {
          department: formData.department,
          currency: formData.currency,
        });
      }
    } catch (err) {
      setServerError(copy.form.error);
      track('form_submit_error', { reason: 'network' });
    } finally {
      setLoading(false);
    }
  };

  const currentBudgetLabels =
    formData.currency === 'USD' ? BUDGET_LABELS.USD : BUDGET_LABELS.INR;

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-28 flex flex-col gap-12">
      {/* 1. "What we don't do" glass notice banner (§6, §13) */}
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

      {/* Main Row: Qualification Form (Left) + Cal.com Calendar (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Form (7 columns) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel border-hair shadow-2 flex flex-col gap-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Book a Free Architecture Call
            </h1>
            <p className="text-xs sm:text-sm text-ink-soft mt-1">
              {copy.form.intro}
            </p>
          </div>

          {successLeadId || sentParam === '1' ? (
            <div className="p-6 rounded-2xl bg-signal/15 border border-signal/40 flex flex-col gap-3 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-signal font-bold text-base">
                <CheckCircle2 className="w-5 h-5" />
                <span>Enquiry received successfully!</span>
              </div>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                {copy.form.success.replace('{name}', formData.fullName || 'there')}
              </p>
              <div className="text-xs font-mono text-ink-faint">
                Reference Lead ID: {successLeadId || 'Registered'}
              </div>
            </div>
          ) : (
            <form
              method="post"
              action="/api/lead"
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 text-xs"
            >
              {/* Hidden honeypot field (§6, §17.1) */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <input type="hidden" name="startedAt" value={formData.startedAt} />

              {/* Server Failure Banner (§16.4) */}
              {serverError && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-200 flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <span>{serverError}</span>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-100 font-semibold"
                    >
                      Try again
                    </button>
                    <a
                      href={whatsappUrl(
                        `Hi, my name is ${formData.fullName}. I need help with ${formData.department}: ${formData.bottleneck}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal underline inline-flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Continue on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {/* Name & Work Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="fullName" className="block font-semibold text-ink mb-1">
                    Full Name <span className="text-signal">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    onFocus={handleFieldFocus}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal min-h-[44px]"
                  />
                  {fieldErrors.fullName && (
                    <span className="text-red-400 text-[11px] mt-1 block">
                      {fieldErrors.fullName[0]}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block font-semibold text-ink mb-1">
                    Work Email <span className="text-signal">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rahul@company.com"
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal min-h-[44px]"
                  />
                  {fieldErrors.email && (
                    <span className="text-red-400 text-[11px] mt-1 block">
                      {fieldErrors.email[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* Phone (Optional) & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="phone" className="block font-semibold text-ink mb-1">
                    Phone / WhatsApp <span className="text-ink-faint font-normal">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal min-h-[44px]"
                  />
                  {fieldErrors.phone && (
                    <span className="text-red-400 text-[11px] mt-1 block">
                      {fieldErrors.phone[0]}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block font-semibold text-ink mb-1">
                    Company / Organization <span className="text-signal">*</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal min-h-[44px]"
                  />
                </div>
              </div>

              {/* City and Country */}
              <div>
                <label htmlFor="location" className="block font-semibold text-ink mb-1">
                  City and Country <span className="text-signal">*</span>
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Bangalore, India or London, UK"
                  className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal min-h-[44px]"
                />
              </div>

              {/* Department & Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label htmlFor="department" className="block font-semibold text-ink mb-1">
                    Department Needed <span className="text-signal">*</span>
                  </label>
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        department: e.target.value as typeof DEPARTMENTS[number],
                      })
                    }
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink focus-visible:outline-signal min-h-[44px]"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {DEPARTMENT_LABELS[d]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="currency" className="block font-semibold text-ink mb-1">
                    Currency
                  </label>
                  <select
                    id="currency"
                    name="currency"
                    value={formData.currency}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        currency: e.target.value as typeof CURRENCIES[number],
                      })
                    }
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink focus-visible:outline-signal min-h-[44px]"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </div>
              </div>

              {/* Budget Tier & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="budgetTier" className="block font-semibold text-ink mb-1">
                    Budget Range <span className="text-signal">*</span>
                  </label>
                  <select
                    id="budgetTier"
                    name="budgetTier"
                    value={formData.budgetTier}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        budgetTier: e.target.value as typeof BUDGET_TIERS[number],
                      })
                    }
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink focus-visible:outline-signal min-h-[44px]"
                  >
                    {BUDGET_TIERS.map((tier) => (
                      <option key={tier} value={tier}>
                        {formData.currency === 'OTHER'
                          ? tier === 'not-sure'
                            ? "Let's discuss on the call"
                            : tier
                          : currentBudgetLabels[tier]}
                      </option>
                    ))}
                  </select>
                  <span className="text-[10px] text-ink-faint mt-1 block">
                    {copy.form.budgetHelper}
                  </span>
                </div>

                <div>
                  <label htmlFor="timeline" className="block font-semibold text-ink mb-1">
                    Timeline <span className="text-signal">*</span>
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        timeline: e.target.value as typeof TIMELINES[number],
                      })
                    }
                    className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink focus-visible:outline-signal min-h-[44px]"
                  >
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>
                        {TIMELINE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bottleneck Textarea */}
              <div>
                <label htmlFor="bottleneck" className="block font-semibold text-ink mb-1">
                  Biggest Technology Bottleneck <span className="text-signal">*</span>
                </label>
                <textarea
                  id="bottleneck"
                  name="bottleneck"
                  required
                  rows={4}
                  minLength={10}
                  maxLength={1000}
                  value={formData.bottleneck}
                  onChange={(e) => setFormData({ ...formData, bottleneck: e.target.value })}
                  placeholder="Describe what you want to build or what's currently slow or broken in your systems..."
                  className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal"
                />
                <div className="flex items-center justify-between text-[10px] text-ink-faint mt-1">
                  <span>Minimum 10 characters</span>
                  <span>{formData.bottleneck.length}/1000</span>
                </div>
                {fieldErrors.bottleneck && (
                  <span className="text-red-400 text-[11px] mt-1 block">
                    {fieldErrors.bottleneck[0]}
                  </span>
                )}
              </div>

              {/* Optional Preferred Times Free-text (§6, §23.3) */}
              <div>
                <label htmlFor="preferredTimes" className="block font-semibold text-ink mb-1">
                  Best Times to Talk with Time Zone <span className="text-ink-faint font-normal">(Optional)</span>
                </label>
                <input
                  id="preferredTimes"
                  name="preferredTimes"
                  type="text"
                  maxLength={200}
                  value={formData.preferredTimes}
                  onChange={(e) => setFormData({ ...formData, preferredTimes: e.target.value })}
                  placeholder="e.g. Weekday mornings, 10 AM to 1 PM IST / 2 PM GMT"
                  className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-ink placeholder:text-ink-faint focus-visible:outline-signal min-h-[44px]"
                />
                <span className="text-[10px] text-ink-faint mt-1 block">
                  Optional. We'll confirm a time by email.
                </span>
              </div>

              {/* Required Consent Checkbox (§6, §17.3) */}
              <div className="flex items-start gap-2.5 pt-2">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded border-hair bg-bg-2 text-signal focus:ring-signal"
                />
                <label htmlFor="consent" className="text-xs text-ink-soft cursor-pointer">
                  {copy.form.consent}
                </label>
              </div>
              {fieldErrors.consent && (
                <span className="text-red-400 text-[11px]">
                  {fieldErrors.consent[0]}
                </span>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="primary-cta-btn w-full py-3.5 px-6 text-sm font-semibold flex items-center justify-center gap-2 mt-3 min-h-[44px] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Submitting enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Request Free Architecture Consultation</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Cal.com Calendar or 4-Action Fallback (5 columns) */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl glass-panel border-hair shadow-2 flex flex-col gap-6 sticky top-24">
          <div>
            <div className="flex items-center gap-2 text-signal text-xs font-mono font-bold uppercase tracking-wider mb-1">
              <Calendar className="w-4 h-4" />
              <span>Direct Calendar</span>
            </div>
            <h3 className="font-display text-xl font-bold text-ink">
              Schedule Your Free Call
            </h3>
            <p className="text-xs text-ink-soft mt-1">
              Times are shown in your local time zone.
            </p>
          </div>

          {calLink && !calFailed ? (
            <div className="w-full min-h-[480px] rounded-2xl overflow-hidden bg-bg-2/50 border border-hair/50 relative">
              <Cal
                calLink={calLink}
                style={{ width: '100%', height: '100%', minHeight: '480px' }}
                config={{ layout: 'month_view' }}
              />
            </div>
          ) : (
            /* 4-Action Fallback Card (§16.4, §23.3) */
            <div className="p-6 rounded-2xl bg-bg-2 border border-hair flex flex-col gap-4 text-xs">
              <span className="font-semibold text-ink">
                Prefer to book directly or discuss instantly?
              </span>
              <p className="text-ink-soft leading-relaxed">
                If the calendar embed is slow to load, you can access any of our alternative channels:
              </p>

              <div className="flex flex-col gap-2.5 pt-2">
                {calLink && (
                  <a
                    href={`https://cal.com/${calLink}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border border-hair bg-glass hover:border-signal/50 text-ink font-semibold flex items-center justify-between min-h-[44px]"
                  >
                    <span>Open booking page in new tab</span>
                    <Calendar className="w-4 h-4 text-signal" />
                  </a>
                )}

                <a
                  href={`mailto:${PUBLIC_EMAIL}?subject=Architecture Consultation Enquiry`}
                  className="p-3 rounded-xl border border-hair bg-glass hover:border-signal/50 text-ink font-semibold flex items-center justify-between min-h-[44px]"
                >
                  <span>Email: {PUBLIC_EMAIL}</span>
                  <Mail className="w-4 h-4 text-signal" />
                </a>

                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-hair bg-glass hover:border-signal/50 text-ink font-semibold flex items-center justify-between min-h-[44px]"
                >
                  <span>WhatsApp: {PHONE_DISPLAY}</span>
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                </a>

                <div className="p-3 rounded-xl bg-violet/10 border border-violet/20 text-ink-soft">
                  Prefer a call at a specific time? Add your best times (with your time zone) in the form.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <PageFeedback />
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-xs text-signal">Loading booking suite...</div>}>
      <BookContent />
    </Suspense>
  );
}
