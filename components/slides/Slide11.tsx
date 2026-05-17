'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { FINAL_CENTROIDS, FINAL_ASSIGNMENTS, COLORS, CLUSTER_COLORS } from '@/lib/kmeans-data';

const CLUSTER_INFO = [
  {
    name: 'Budget Visitors',
    color: COLORS.coral,
    desc: 'Low spend, low frequency',
    detail: 'Price-sensitive customers.',
    strategy: 'Offer discounts & value deals',
  },
  {
    name: 'Loyal Regulars',
    color: COLORS.teal,
    desc: 'Mid spend, high frequency',
    detail: 'Core customer base.',
    strategy: 'Loyalty rewards & early access',
  },
  {
    name: 'High-Value Occasionals',
    color: COLORS.amber,
    desc: 'High spend, low visits',
    detail: 'Premium buyers.',
    strategy: 'Exclusive events & VIP offers',
  },
];

const CLUSTER_LABELS = CLUSTER_INFO.map(c => `${c.name} — ${c.desc}`);

export default function Slide11() {
  return (
    <SlideWrapper slideNumber={11} totalSlides={12} title='Step 10: What Do the Clusters Mean?'>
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
            clusterLabels={CLUSTER_LABELS}
          />
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              K-Means doesn't <strong className="text-white">label</strong> the groups — <strong className="text-white">YOU do</strong>.
              Use domain knowledge to interpret each cluster.
            </PanelText>

            <div className="space-y-3 mb-4">
              {CLUSTER_INFO.map((c, i) => (
                <motion.div
                  key={i}
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: `${c.color}15`, border: `1px solid ${c.color}50` }}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.18, duration: 0.4 }}
                >
                  <div className="font-montserrat text-sm mb-1" style={{ color: c.color }}>
                    {c.name}
                  </div>
                  <div className="text-xs font-lato text-[#CBD5E1]">{c.desc}. {c.detail}</div>
                  <div className="text-xs font-lato mt-1.5 flex items-center gap-1.5">
                    <span style={{ color: c.color }}>Strategy →</span>
                    <span className="text-[#9BBBD4]">{c.strategy}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <HighlightBox color={COLORS.amber}>
              These insights drive <strong>marketing strategy</strong>, pricing decisions, and loyalty programs.
            </HighlightBox>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
