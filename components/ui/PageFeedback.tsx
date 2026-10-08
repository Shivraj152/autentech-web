'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { ThumbsUp, ThumbsDown, Send, Check } from 'lucide-react';

export default function PageFeedback() {
  const pathname = usePathname();
  const [answered, setAnswered] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const isAnswered = sessionStorage.getItem(`lumavane_feedback_${pathname}`) === 'true';
      if (isAnswered) setAnswered(true);
    } catch (e) {
      // ignore
    }
  }, [pathname]);

  const handleResponse = async (helpful: boolean) => {
    track('page_feedback', { path: pathname, helpful });

    if (!helpful) {
      setShowComment(true);
    } else {
      setSubmitted(true);
      setAnswered(true);
      try {
        sessionStorage.setItem(`lumavane_feedback_${pathname}`, 'true');
        await fetch('/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: pathname, helpful: true }),
        });
      } catch (e) {
        // fail silently per §23.2
      }
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setAnswered(true);
    try {
      sessionStorage.setItem(`lumavane_feedback_${pathname}`, 'true');
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: pathname,
          helpful: false,
          comment: comment.slice(0, 300),
        }),
      });
    } catch (e) {
      // ignore
    }
  };

  if (answered && !submitted) return null;

  return (
    <div
      className="w-full max-w-xl mx-auto my-12 p-6 rounded-2xl glass-panel border-hair text-center flex flex-col items-center gap-4"
      role="region"
      aria-label="Page Feedback Survey"
    >
      {submitted ? (
        <div
          className="flex items-center gap-2 text-sm font-medium text-signal animate-in fade-in duration-300"
          aria-live="polite"
        >
          <Check className="w-4 h-4" />
          Thank you for your feedback! It helps us improve our documentation.
        </div>
      ) : showComment ? (
        <form onSubmit={handleCommentSubmit} className="w-full flex flex-col gap-3">
          <p className="text-sm text-ink font-medium">What was missing or could be clearer?</p>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={300}
            rows={3}
            placeholder="Please don't include personal details."
            className="w-full p-3 rounded-xl bg-bg-2 border border-hair text-xs text-ink placeholder:text-ink-faint focus-visible:outline-signal"
          />
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-ink-faint">{comment.length}/300</span>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-signal text-bg text-xs font-semibold hover:opacity-90 min-h-[44px] focus-visible:outline-signal"
            >
              <Send className="w-3.5 h-3.5" />
              Send Feedback
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4">
          <span className="text-sm text-ink-soft">Was this page helpful?</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleResponse(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-hair bg-glass hover:border-signal/50 text-xs font-medium text-ink transition-colors min-h-[44px] focus-visible:outline-signal"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-signal" />
              Yes
            </button>
            <button
              onClick={() => handleResponse(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-hair bg-glass hover:border-hair/80 text-xs font-medium text-ink-soft hover:text-ink transition-colors min-h-[44px] focus-visible:outline-signal"
            >
              <ThumbsDown className="w-3.5 h-3.5 text-ink-faint" />
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
