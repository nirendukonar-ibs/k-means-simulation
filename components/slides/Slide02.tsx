'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';

export default function Slide02() {
  return (
    <SlideWrapper slideNumber={2} totalSlides={12} title='Step 1: The Raw Dataset'>
      <div className="flex h-full">
        {/* Left: scatter plot */}
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot assignments={[]} centroids={[]} />
        </motion.div>

        {/* Right: panel */}
        <div className="flex-[0_0_35%]">
          <RightPanel>
            <div className="mb-4">
              <span className="text-xs font-lato font-bold px-2 py-1 rounded" style={{ backgroundColor: '#1E3A5F', color: '#9BBBD4' }}>
                DATASET
              </span>
            </div>
            <PanelText>
              We have data on <strong className="text-white">15 customers</strong> — their monthly spending
              and how often they visit our store.
            </PanelText>
            <PanelText>
              Right now, they all look the same to us. Our goal: let the algorithm
              discover <strong className="text-white">natural groups</strong>.
            </PanelText>

            <HighlightBox color="#1D9E75">
              K-Means asks: <strong>"What natural groups exist in this data?"</strong> — with{' '}
              <strong>NO prior labels</strong>.
            </HighlightBox>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-3 text-sm font-lato text-[#9BBBD4]">
                <div className="w-4 h-4 rounded-full border border-white opacity-60" />
                <span>Each circle = 1 customer</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-lato text-[#9BBBD4]">
                <div className="text-xs">X-axis</div>
                <span>Monthly Spend (₹ thousands)</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-lato text-[#9BBBD4]">
                <div className="text-xs">Y-axis</div>
                <span>Visit Frequency (per month)</span>
              </div>
            </div>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
