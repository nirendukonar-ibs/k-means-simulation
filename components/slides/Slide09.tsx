'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { ITER2_CENTROIDS, FINAL_CENTROIDS, ITER3_ASSIGNMENTS, ITER3_SWITCHES, COLORS } from '@/lib/kmeans-data';

export default function Slide09() {
  return (
    <SlideWrapper slideNumber={9} totalSlides={12} title='Step 8: One More Pass — Iteration 3'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={ITER3_ASSIGNMENTS}
            centroids={FINAL_CENTROIDS}
            oldCentroids={ITER2_CENTROIDS}
            switchingIndices={ITER3_SWITCHES}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              By iteration 3, the clusters are <strong className="text-white">almost stable</strong>.
              The centroids barely move. We're close to the final answer.
            </PanelText>

            <HighlightBox color={COLORS.amber}>
              <strong>2 points changed cluster:</strong><br />
              (5, 10) and (4.5, 11) moved from Coral → Teal as the Teal centroid shifted upward.
            </HighlightBox>

            <div className="p-3 rounded-lg mb-4" style={{ backgroundColor: '#0F1B2D', border: `1px solid #1E3A5F` }}>
              <p className="text-xs font-lato text-[#9BBBD4] mb-2">Convergence meter:</p>
              <div className="w-full h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#1E3A5F' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.amber})` }}
                  initial={{ width: '65%' }}
                  animate={{ width: '85%' }}
                  transition={{ duration: 1.0, delay: 0.5 }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[10px] font-lato text-[#6A8FAF]">
                <span>Convergence</span>
                <span>85%</span>
              </div>
            </div>

            <p className="text-xs font-lato text-[#6A8FAF]">
              The centroid arrows are now much shorter than in slides 6 and 8 — the algorithm is stabilising.
            </p>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
