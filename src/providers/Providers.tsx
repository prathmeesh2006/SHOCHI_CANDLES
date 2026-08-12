'use client';

import { ReactNode } from 'react';
import { LenisProvider } from '@/providers/LenisProvider';
import { CursorProvider } from '@/providers/CursorProvider';
import { CartProvider } from '@/providers/CartProvider';
import { AnalyticsProvider } from '@/providers/AnalyticsProvider';
import { ReducedMotionProvider } from '@/providers/ReducedMotionProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReducedMotionProvider>
      <LenisProvider>
        <CursorProvider>
          <CartProvider>
            <AnalyticsProvider>
              {children}
            </AnalyticsProvider>
          </CartProvider>
        </CursorProvider>
      </LenisProvider>
    </ReducedMotionProvider>
  );
}