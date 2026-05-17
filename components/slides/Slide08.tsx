'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { ITER1_CENTROIDS, ITER2_CENTROIDS, ITER2_ASSIGNMENTS, COLORS, CLUSTER_COLORS } from '@/lib/kmeans-data';

export default function Slide08() {
  return (
    <SlideWrapper slideNumber={8} totalSlides={12} title='Step 7: Recalculate Centroids — Iteration 2'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={ITER2_ASSIGNMENTS}
            centroids={ITER2_CENTROIDS}
            oldCentroids={ITER1_CENTROIDS}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              Centroids move again, but <strong className="text-white">less than before</strong>.
              The algorithm is <strong className="text-white">converging</strong> — each iteration,
              centroids move less and less.
            </PanelText>

            <div className="p-3 rounded-lg mb-4" style={{ backgroundColor: '#0F1B2D', border: `1px solid ${COLORS.teal}40` }}>
              <p className="text-xs font-lato text-[#9BBBD4] mb-2">Iteration: 2 of ~4 | Centroid shift: ↓ smaller</p>
              <div className="space-y-2">
                {CLUSTER_COLORS.map((color, i) => {
                  const shifts = ['0.7 units', '0.6 units', '0 units (stable)'];
                  return (
                    <div key={i} className="flex items-center gap-3 text-xs font-lato text-[#CBD5E1]">
                      <div className="w-2 h-2 flex-shrink-0" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', backgroundColor: color }} />
                      <span>Shifted {shifts[i]}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <HighlightBox color={COLORS.teal}>
              C₃ (Amber) didn't move at all — its cluster membership is already stable!
            </HighlightBox>

            <div className="mt-2">
              <p className="text-xs font-lato text-[#9BBBD4] mb-1">Convergence progress:</p>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: '#1E3A5F' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: COLORS.teal }}
                  initial={{ width: '40%' }}
                  animate={{ width: '65%' }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </div>
              <div className="mt-1 text-[10px] font-lato text-[#6A8FAF] text-right">65% converged</div>
            </div>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
