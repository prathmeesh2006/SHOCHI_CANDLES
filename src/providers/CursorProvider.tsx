'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import { createContext, useContext } from 'react';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

type CursorMode = 'default' | 'view' | 'explore' | 'glow';

interface CursorContextType {
  x: number;
  y: number;
  mode: CursorMode;
  setMode: (mode: CursorMode) => void;
  visible: boolean;
  setVisible: (v: boolean) => void;
}

const CursorContext = createContext<CursorContextType | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(true);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  // hide on touch devices
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setVisible(!isTouch && !reduced);
  }, [reduced]);

  return (
    <CursorContext.Provider value={{ x: pos.x, y: pos.y, mode, setMode, visible, setVisible }}>
      {children}
      {!reduced && visible && (
        <CustomCursor x={pos.x} y={pos.y} mode={mode} />
      )}
    </CursorContext.Provider>
  );
}

function CustomCursor({ x, y, mode }: { x: number; y: number; mode: CursorMode }) {
  const labels: Record<CursorMode, string> = {
    default: '',
    view: 'VIEW',
    explore: 'EXPLORE',
    glow: '',
  };

  return (
    <div
      className={`custom-cursor ${mode !== 'default' ? mode : ''}`}
      style={{ left: x, top: y }}
      data-label={labels[mode]}
    />
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error('useCursor must be used within CursorProvider');
  return ctx;
}