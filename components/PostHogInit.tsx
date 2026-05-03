'use client';

import posthog from 'posthog-js';
import { useEffect } from 'react';

export function PostHogInit() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local')) return;

    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
    if (!key || !apiHost) return;

    posthog.init(key, {
      api_host: apiHost,
      person_profiles: 'identified_only',
      capture_pageview: 'history_change',
      autocapture: true,
      session_recording: { maskAllInputs: true },
      ip: false,
    });
  }, []);

  return null;
}
