'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

// Dynamic imports to avoid SSR issues with D3
const Slide01 = dynamic(() => import('@/components/slides/Slide01'), { ssr: false });
const Slide02 = dynamic(() => import('@/components/slides/Slide02'), { ssr: false });
const Slide03 = dynamic(() => import('@/components/slides/Slide03'), { ssr: false });
const Slide04 = dynamic(() => import('@/components/slides/Slide04'), { ssr: false });
const Slide05 = dynamic(() => import('@/components/slides/Slide05'), { ssr: false });
const Slide06 = dynamic(() => import('@/components/slides/Slide06'), { ssr: false });
const Slide07 = dynamic(() => import('@/components/slides/Slide07'), { ssr: false });
const Slide08 = dynamic(() => import('@/components/slides/Slide08'), { ssr: false });
const Slide09 = dynamic(() => import('@/components/slides/Slide09'), { ssr: false });
const Slide10 = dynamic(() => import('@/components/slides/Slide10'), { ssr: false });
const Slide11 = dynamic(() => import('@/components/slides/Slide11'), { ssr: false });
const Slide12 = dynamic(() => import('@/components/slides/Slide12'), { ssr: false });

const SLIDES = [
  Slide01, Slide02, Slide03, Slide04,
  Slide05, Slide06, Slide07, Slide08,
  Slide09, Slide10, Slide11, Slide12,
];

const SLIDE_TITLES = [
  'Title', 'Raw Data', 'Choose K', 'Init Centroids',
  'Assign (1)', 'Recalculate (1)', 'Assign (2)', 'Recalculate (2)',
  'Assign (3)', 'Convergence', 'Interpretation', 'Elbow Method',
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showNav, setShowNav] = useState(false);

  const goNext = useCallback(() => {
    setCurrentSlide(s => Math.min(s + 1, SLIDES.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlide(s => Math.max(s - 1, 0));
  }, []);

  const goTo = useCallback((index: number) => {
    setCurrentSlide(index);
    setShowNav(false);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      }
      if (e.key === 'Escape') {
        setShowNav(v => !v);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  const SlideComponent = SLIDES[currentSlide];

  return (
    <div
      className="w-screen h-screen overflow-hidden bg-[#0F1B2D] relative select-none"
      onClick={goNext}
    >
      <AnimatePresence mode="wait">
        <div key={currentSlide} className="w-full h-full">
          <SlideComponent />
        </div>
      </AnimatePresence>

      {/* Navigation controls */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-50"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={goPrev}
          disabled={currentSlide === 0}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all"
          style={{
            backgroundColor: currentSlide === 0 ? '#1E3A5F50' : '#1E3A5F',
            opacity: currentSlide === 0 ? 0.4 : 1,
          }}
          title="Previous slide (← arrow)"
        >
          ‹
        </button>

        {/* Slide dots */}
        <div className="flex gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === currentSlide ? 20 : 6,
                height: 6,
                backgroundColor: i === currentSlide ? '#1D9E75' : '#1E3A5F',
              }}
              title={`Slide ${i + 1}: ${SLIDE_TITLES[i]}`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={currentSlide === SLIDES.length - 1}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all"
          style={{
            backgroundColor: currentSlide === SLIDES.length - 1 ? '#1E3A5F50' : '#1E3A5F',
            opacity: currentSlide === SLIDES.length - 1 ? 0.4 : 1,
          }}
          title="Next slide (→ arrow)"
        >
          ›
        </button>

        {/* Menu button */}
        <button
          onClick={() => setShowNav(v => !v)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white ml-2"
          style={{ backgroundColor: '#1E3A5F' }}
          title="Slide menu (Esc)"
        >
          ☰
        </button>
      </div>

      {/* Click hint on first slide */}
      {currentSlide === 0 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-[#4A6080] text-xs font-lato animate-pulse pointer-events-none">
          Click anywhere or press → to advance
        </div>
      )}

      {/* Slide nav overlay */}
      {showNav && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(15,27,45,0.92)' }}
          onClick={() => setShowNav(false)}
        >
          <div
            className="rounded-2xl p-6 max-w-2xl w-full mx-4"
            style={{ backgroundColor: '#1A2E4A', border: '1px solid #1E3A5F' }}
            onClick={e => e.stopPropagation()}
          >
            <h2 className="font-montserrat text-white text-xl mb-4">Slide Navigator</h2>
            <div className="grid grid-cols-3 gap-2">
              {SLIDE_TITLES.map((title, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="p-3 rounded-lg text-left transition-all"
                  style={{
                    backgroundColor: i === currentSlide ? '#1D9E7530' : '#0F1B2D',
                    border: i === currentSlide ? '1.5px solid #1D9E75' : '1px solid #1E3A5F',
                  }}
                >
                  <div className="text-xs text-[#6A8FAF] font-lato mb-0.5">Slide {i + 1}</div>
                  <div className="text-sm text-white font-lato">{title}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-[#4A6080] mt-4 font-lato">
              Click a slide to jump · Press Esc to close · Arrow keys to navigate · Click anywhere to advance
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
