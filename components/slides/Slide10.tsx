'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { FINAL_CENTROIDS, FINAL_ASSIGNMENTS, COLORS } from '@/lib/kmeans-data';

export default function Slide10() {
  return (
    <SlideWrapper slideNumber={10} totalSlides={12} title='Step 9: Convergence — Final Clusters!'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={FINAL_ASSIGNMENTS}
            centroids={FINAL_CENTROIDS}
            showHulls={true}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <motion.div
              className="flex items-center gap-3 mb-4 p-3 rounded-lg"
              style={{ backgroundColor: `${COLORS.teal}20`, border: `2px solid ${COLORS.teal}` }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <span className="text-2xl">✓</span>
              <div>
                <div className="font-montserrat text-white text-sm">Stable — algorithm complete</div>
                <div className="text-xs font-lato text-[#9BBBD4] mt-0.5">No more cluster switches</div>
              </div>
            </motion.div>

            <PanelText>
              The algorithm has <strong className="text-white">CONVERGED</strong>. No more points switch
              clusters. Centroids no longer move. These 3 groups are the <strong className="text-white">final output</strong> of K-Means.
            </PanelText>

            <HighlightBox color={COLORS.teal}>
              The shaded regions show each cluster's territory. The algorithm ran 3 iterations to reach this stable state.
            </HighlightBox>

            <div className="mt-2 p-3 rounded-lg" style={{ backgroundColor: '#0F1B2D', border: '1px solid #1E3A5F' }}>
              <p className="text-xs font-lato text-[#9BBBD4] mb-2">Final cluster sizes:</p>
              <div className="space-y-1.5">
                {[
                  ['Coral', '4 customers', COLORS.coral],
                  ['Teal', '7 customers', COLORS.teal],
                  ['Amber', '4 customers', COLORS.amber],
                ].map(([label, size, color]) => (
                  <div key={label} className="flex justify-between items-center text-xs font-lato">
                    <span style={{ color: color as string }}>{label}</span>
                    <span className="text-[#CBD5E1]">{size}</span>
                  </div>
                ))}
              </div>
            </div>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
