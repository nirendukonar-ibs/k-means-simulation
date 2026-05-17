'use client';

import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SlideWrapperProps {
  children: ReactNode;
  slideNumber: number;
  totalSlides: number;
  title?: string;
  showTitle?: boolean;
}

export default function SlideWrapper({
  children,
  slideNumber,
  totalSlides,
  title,
  showTitle = true,
}: SlideWrapperProps) {
  const progress = (slideNumber / totalSlides) * 100;

  return (
    <motion.div
      className="slide-container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {/* Progress bar */}
      <div className="w-full h-1 bg-[#1E3A5F] flex-shrink-0">
        <motion.div
          className="h-full bg-[#1D9E75]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>

      {/* Slide title bar */}
      {showTitle && title && (
        <div className="px-8 pt-4 pb-2 flex-shrink-0">
          <motion.h1
            className="font-montserrat text-white leading-tight"
            style={{ fontSize: 'clamp(22px, 2.6vw, 38px)' }}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {title}
          </motion.h1>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>

      {/* Slide number */}
      <div className="absolute bottom-3 right-5 text-xs text-[#4A6080] font-lato">
        {slideNumber} / {totalSlides}
      </div>
    </motion.div>
  );
}
