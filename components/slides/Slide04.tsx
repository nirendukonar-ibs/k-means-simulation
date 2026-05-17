'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { INIT_CENTROIDS, COLORS, CLUSTER_COLORS } from '@/lib/kmeans-data';

export default function Slide04() {
  return (
    <SlideWrapper slideNumber={4} totalSlides={12} title='Step 3: Place 3 Random Centroids'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={[]}
            centroids={INIT_CENTROIDS}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              The algorithm <strong className="text-white">randomly places 3 centroids (◆)</strong> anywhere
              in the data space. These are our starting "group centers" — completely random at this stage.
            </PanelText>

            <div className="space-y-3 mb-4">
              {['C₁ (Coral)', 'C₂ (Teal)', 'C₃ (Amber)'].map((label, i) => {
                const positions = ['(4, 9)', '(9, 6)', '(11, 3)'];
                return (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-lg"
                    style={{ backgroundColor: `${CLUSTER_COLORS[i]}15`, border: `1px solid ${CLUSTER_COLORS[i]}40` }}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.2, duration: 0.4 }}
                  >
                    <div
                      className="w-5 h-5 flex-shrink-0"
                      style={{
                        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                        backgroundColor: CLUSTER_COLORS[i],
                      }}
                    />
                    <div>
                      <div className="text-sm font-lato font-bold" style={{ color: CLUSTER_COLORS[i] }}>
                        {label}
                      </div>
                      <div className="text-xs font-lato text-[#9BBBD4]">
                        Position: {positions[i]}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <HighlightBox color={COLORS.coral}>
              These starting positions are <strong>random</strong>. K-Means may give different results
              depending on initialisation — a known limitation.
            </HighlightBox>

            <p className="text-xs font-lato text-[#6A8FAF] mt-2">
              ★ Watch the centroids drop in one by one with a bounce!
            </p>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
