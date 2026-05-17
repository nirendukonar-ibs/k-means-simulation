'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox, FormulaBox } from '@/components/RightPanel';
import { INIT_CENTROIDS, ITER1_ASSIGNMENTS, COLORS } from '@/lib/kmeans-data';

export default function Slide05() {
  return (
    <SlideWrapper slideNumber={5} totalSlides={12} title='Step 4: Assign Each Point to Nearest Centroid'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ScatterPlot
            assignments={ITER1_ASSIGNMENTS}
            centroids={INIT_CENTROIDS}
            showLines={true}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              Each customer is assigned to whichever centroid is <strong className="text-white">closest</strong>.
              We measure closeness using <strong className="text-white">Euclidean distance</strong>.
            </PanelText>

            <FormulaBox>
              d = √[(x₂−x₁)² + (y₂−y₁)²]
            </FormulaBox>

            <HighlightBox color={COLORS.coral}>
              <strong>Worked example:</strong><br />
              Customer at (2, 3)<br />
              → d(C₁) = √[(2−4)²+(3−9)²] = <strong>6.3</strong><br />
              → d(C₂) = √[(2−9)²+(3−6)²] = <strong>7.6</strong><br />
              → d(C₃) = √[(2−11)²+(3−3)²] = <strong>9.0</strong><br />
              <strong style={{ color: COLORS.coral }}>→ Assigned to C₁ (Coral) ✓</strong>
            </HighlightBox>

            <PanelText>
              Dashed lines show each point's connection to its assigned centroid.
              Points change colour one by one from left to right.
            </PanelText>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
