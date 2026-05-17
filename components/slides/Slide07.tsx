'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { ITER1_CENTROIDS, ITER2_ASSIGNMENTS, ITER2_SWITCHES, COLORS } from '@/lib/kmeans-data';

export default function Slide07() {
  return (
    <SlideWrapper slideNumber={7} totalSlides={12} title='Step 6: Reassign — Iteration 2'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={ITER2_ASSIGNMENTS}
            centroids={ITER1_CENTROIDS}
            switchingIndices={ITER2_SWITCHES}
            showLines={true}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              With centroids in <strong className="text-white">new positions</strong>, some points may now
              be closer to a different centroid. Those points <strong className="text-white">switch clusters</strong>.
            </PanelText>

            <PanelText>
              This is the heart of the algorithm — it <strong className="text-white">self-corrects</strong>{' '}
              with every iteration.
            </PanelText>

            <HighlightBox color={COLORS.amber}>
              <strong>1 point changed cluster!</strong><br />
              Point (6, 10.5) switched from Coral → Teal because the Teal centroid moved closer.
            </HighlightBox>

            <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: '#0F1B2D', border: '1px solid #1E3A5F' }}>
              <p className="text-xs font-lato text-[#9BBBD4] mb-2">Iteration progress:</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.teal }} />
                <span className="text-xs font-lato text-[#CBD5E1]">Iteration 1 → Iteration 2</span>
              </div>
              <div className="mt-2 w-full h-1.5 rounded-full" style={{ backgroundColor: '#1E3A5F' }}>
                <div className="h-full rounded-full" style={{ width: '40%', backgroundColor: COLORS.teal }} />
              </div>
              <div className="mt-1 text-[10px] font-lato text-[#6A8FAF] text-right">40% converged</div>
            </div>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
