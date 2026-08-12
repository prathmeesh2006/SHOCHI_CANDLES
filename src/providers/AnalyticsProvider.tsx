'use client';

import { ReactNode, createContext, useContext } from 'react';

type EventName =
  | 'product_viewed'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'checkout_started'
  | 'light_candle'
  | 'newsletter_signup'
  | 'collection_viewed';

interface AnalyticsEvent {
  name: EventName;
  payload?: Record<string, unknown>;
}

interface AnalyticsContextType {
  track: (event: AnalyticsEvent) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | null>(null);

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const track = (event: AnalyticsEvent) => {
    // No third‑party yet – log to console for dev
    if (process.env.NODE_ENV !== 'production') {
      console.log('[Analytics]', event.name, event.payload ?? '');
    }
    // Future: send to GA, Segment, etc.
  };

  return (
    <AnalyticsContext.Provider value={{ track }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const ctx = useContext(AnalyticsContext);
  if (!ctx) throw new Error('useAnalytics must be used within AnalyticsProvider');
  return ctx;
}