'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RightPanelProps {
  children: ReactNode;
}

export default function RightPanel({ children }: RightPanelProps) {
  return (
    <motion.div
      className="h-full flex flex-col justify-center px-6 py-4 overflow-y-auto"
      style={{ backgroundColor: '#1A2E4A' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function PanelText({ children }: { children: ReactNode }) {
  return (
    <p className="text-[#CBD5E1] font-lato leading-relaxed mb-4" style={{ fontSize: 'clamp(13px, 1.25vw, 17px)' }}>
      {children}
    </p>
  );
}

export function HighlightBox({ children, color = '#1D9E75' }: { children: ReactNode; color?: string }) {
  return (
    <div
      className="rounded-lg p-3 mb-4"
      style={{ backgroundColor: `${color}18`, border: `1.5px solid ${color}55` }}
    >
      <p className="text-[#E2EEF7] font-lato leading-snug" style={{ fontSize: 'clamp(12px, 1.1vw, 15px)' }}>
        {children}
      </p>
    </div>
  );
}

export function FormulaBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg p-3 mb-4 font-mono-lato" style={{ backgroundColor: '#0F1B2D', border: '1px solid #1E3A5F' }}>
      <p className="text-[#1D9E75]" style={{ fontSize: 'clamp(11px, 1vw, 14px)' }}>
        {children}
      </p>
    </div>
  );
}

export function SectionLabel({ children, color = '#1D9E75' }: { children: ReactNode; color?: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
      <span className="font-montserrat text-white" style={{ fontSize: 'clamp(12px, 1.15vw, 16px)' }}>
        {children}
      </span>
    </div>
  );
}
