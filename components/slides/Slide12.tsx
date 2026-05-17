'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ElbowChart from '@/components/ElbowChart';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { COLORS } from '@/lib/kmeans-data';

export default function Slide12() {
  return (
    <SlideWrapper slideNumber={12} totalSlides={12} title='Bonus: How Do We Choose the Right K?'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ElbowChart />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <div className="mb-3 px-2 py-1 rounded text-xs font-lato font-bold inline-block"
              style={{ backgroundColor: `${COLORS.teal}20`, color: COLORS.teal, border: `1px solid ${COLORS.teal}50` }}>
              THE ELBOW METHOD
            </div>

            <PanelText>
              The Elbow Method plots the <strong className="text-white">"tightness"</strong> of clusters
              (WCSS) vs. the number of clusters K.
            </PanelText>

            <PanelText>
              Choose K where the curve <strong className="text-white">bends sharply</strong> — the elbow point.
            </PanelText>

            <div className="space-y-2 mb-4">
              {[
                { label: 'Too few K', desc: 'Underfitting — clusters too broad', color: COLORS.coral },
                { label: 'K = 3', desc: 'Just right — elbow point', color: COLORS.teal },
                { label: 'Too many K', desc: 'Overfitting — meaningless micro-clusters', color: COLORS.amber },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 p-2 rounded-lg"
                  style={{ backgroundColor: `${item.color}12`, border: `1px solid ${item.color}30` }}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                >
                  <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <div>
                    <div className="text-xs font-lato font-bold" style={{ color: item.color }}>{item.label}</div>
                    <div className="text-xs font-lato text-[#9BBBD4]">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <HighlightBox color={COLORS.teal}>
              WCSS = Within-Cluster Sum of Squares — measures how compact each cluster is. Lower = tighter clusters.
            </HighlightBox>
          </RightPanel>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center text-xs font-lato text-[#4A6080]">
        K-Means Simulation | Commerce AI Literacy Series | Faculty Development Program
      </div>
    </SlideWrapper>
  );
}
