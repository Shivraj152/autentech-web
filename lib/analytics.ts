/**
 * Unified privacy-aware analytics wrapper per §17.3, §17.4, §23.2
 */

export interface AnalyticsEvents {
  cta_click: { location: string; label?: string };
  whatsapp_click: { location: string };
  picker_select: { scene: string };
  scope_check_start: Record<string, never>;
  scope_check_step: { step: number; value: string };
  scope_check_complete: { department: string; size?: string; timeline?: string };
  form_start: Record<string, never>;
  form_submit_success: { department: string; currency: string };
  form_submit_error: { reason: string };
  calendar_loaded: Record<string, never>;
  calendar_fallback_shown: Record<string, never>;
  lite_mode_toggle: { on: boolean };
  theme_toggle: { theme: 'dark' | 'light' };
  webgl_fallback: { reason: 'unsupported' | 'context_lost' | 'low_fps' | 'slow_network' | 'load_timeout' | string };
  faq_open: { question_id: string };
  page_feedback: { path: string; helpful: boolean };
  demo_play: { project_id: string };
  demo_replay: { project_id: string };
  app_tab: { tab: 'home' | 'services' | 'work' | 'contact' | 'book' };
  chat_open: { location: 'launcher' | 'app-top-bar' | 'navbar' | 'global_event' };
  chat_handoff_book: Record<string, never>;
  chat_message_sent: { index: number };
  pwa_prompt_shown: { platform: 'android' | 'ios' | 'desktop' };
  pwa_manual_open: { platform: 'android' | 'ios' | 'desktop' };
  pwa_prompt_accepted: { platform: 'android' | 'ios' | 'desktop' };
  pwa_prompt_dismissed: { platform: 'android' | 'ios' | 'desktop' };
  pwa_installed: { platform: 'android' | 'ios' | 'desktop' };
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return (localStorage.getItem('autentech_consent') || localStorage.getItem('lumavane_consent')) === 'accepted';
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(accepted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('autentech_consent', accepted ? 'accepted' : 'declined');
    if (accepted && typeof (window as unknown as { loadGA?: () => void }).loadGA === 'function') {
      (window as unknown as { loadGA: () => void }).loadGA();
    }
  } catch {
    // Ignore storage errors
  }
}

export function track<E extends keyof AnalyticsEvents>(
  event: E,
  props?: AnalyticsEvents[E]
): void {
  if (typeof window === 'undefined') return;

  try {
    // 1. Google Analytics (only if consent granted & loaded)
    if (hasAnalyticsConsent()) {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', event, props || {});
      }
    }

    // 2. Plausible (cookieless, runs without consent if configured)
    const win = window as unknown as { plausible?: (event: string, opts?: { props: unknown }) => void };
    if (typeof win.plausible === 'function') {
      win.plausible(event, { props: props || {} });
    }

    // 3. Dispatch local event for testing / debug hooks
    window.dispatchEvent(
      new CustomEvent('autentech_analytics', {
        detail: { event, props },
      })
    );
  } catch {
    // Never throw or block UI per §23.2
  }
}
