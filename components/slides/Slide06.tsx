'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox, FormulaBox } from '@/components/RightPanel';
import { INIT_CENTROIDS, ITER1_CENTROIDS, ITER1_ASSIGNMENTS, COLORS } from '@/lib/kmeans-data';

export default function Slide06() {
  return (
    <SlideWrapper slideNumber={6} totalSlides={12} title='Step 5: Move Centroids to Cluster Mean'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={ITER1_ASSIGNMENTS}
            centroids={ITER1_CENTROIDS}
            oldCentroids={INIT_CENTROIDS}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              The centroid moves to the <strong className="text-white">MEAN (average) position</strong> of
              all points in its cluster.
            </PanelText>

            <FormulaBox>
              New C₁: x̄ = (2+2.5+3+5+4.5+6+4)/7 = 3.86{'\n'}
              ȳ = (3+4+3.5+10+11+10.5+7)/7 = 7.0{'\n'}
              → C₁ moves to (3.86, 7.0)
            </FormulaBox>

            <HighlightBox color={COLORS.teal}>
              Centroids shift toward the "centre of gravity" of their group.
              Ghost outlines show the old positions.
            </HighlightBox>

            <div className="mt-2 space-y-2">
              <p className="text-sm font-lato text-[#9BBBD4]">New centroid positions:</p>
              {[
                ['C₁ Coral', '(3.86, 7.0)', COLORS.coral],
                ['C₂ Teal', '(8.13, 7.63)', COLORS.teal],
                ['C₃ Amber', '(13.38, 3.13)', COLORS.amber],
              ].map(([label, pos, color], i) => (
                <div key={i} className="flex justify-between items-center text-sm font-lato">
                  <span style={{ color: color as string }}>{label}</span>
                  <span className="font-mono-lato text-[#CBD5E1] text-xs">{pos}</span>
                </div>
              ))}
            </div>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
