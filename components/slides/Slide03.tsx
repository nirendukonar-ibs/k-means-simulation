'use client';

import { motion } from 'framer-motion';
import SlideWrapper from '@/components/SlideWrapper';
import ScatterPlot from '@/components/ScatterPlot';
import RightPanel, { PanelText, HighlightBox } from '@/components/RightPanel';
import { COLORS } from '@/lib/kmeans-data';

const K_OPTIONS = [
  { k: 'K=1', label: 'Underfitted', desc: 'One giant blob — no useful grouping', bad: true },
  { k: 'K=3', label: 'Just Right', desc: 'Three meaningful segments', good: true },
  { k: 'K=10', label: 'Overfitted', desc: 'Too many tiny groups — not useful', bad: true },
];

export default function Slide03() {
  return (
    <SlideWrapper slideNumber={3} totalSlides={12} title='Step 2: Choose K = 3'>
      <div className="flex h-full">
        <motion.div
          className="flex-[0_0_65%] p-4 flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* K option boxes above plot */}
          <div className="flex gap-3 mb-3 px-2">
            {K_OPTIONS.map((opt, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-lg px-3 py-2 text-center"
                style={{
                  backgroundColor: opt.good ? `${COLORS.teal}20` : '#1E3A5F40',
                  border: opt.good ? `2px solid ${COLORS.teal}` : '1px solid #2E4A6F',
                  boxShadow: opt.good ? `0 0 12px ${COLORS.teal}40` : 'none',
                }}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.4 }}
              >
                <div
                  className="font-montserrat text-base"
                  style={{ color: opt.good ? COLORS.teal : '#9BBBD4' }}
                >
                  {opt.k}
                </div>
                <div className="text-xs font-lato font-bold mt-0.5" style={{ color: opt.good ? COLORS.teal : '#6A8FAF' }}>
                  {opt.label}
                </div>
                <div className="text-[10px] font-lato mt-1 text-[#6A8FAF]">{opt.desc}</div>
              </motion.div>
            ))}
          </div>
          <div className="flex-1">
            <ScatterPlot assignments={[]} centroids={[]} />
          </div>
          {/* Annotation arrow */}
          <motion.div
            className="px-4 pb-2 text-[#9BBBD4] text-sm font-lato italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            ↑ Same 15 customers — now we tell the model: find 3 groups.
          </motion.div>
        </motion.div>

        <div className="flex-[0_0_35%]">
          <RightPanel>
            <PanelText>
              We decide <strong className="text-white">K = 3</strong>. This means we want the algorithm
              to find <strong className="text-white">3 customer segments</strong>.
            </PanelText>
            <PanelText>
              Choosing K is a <strong className="text-white">human decision</strong> — we'll learn how
              to validate it later using the Elbow Method.
            </PanelText>
            <HighlightBox color={COLORS.teal}>
              The K in K-Means literally means: how many clusters do you want? The algorithm never decides this for you.
            </HighlightBox>
            <div className="mt-3 p-3 rounded-lg" style={{ backgroundColor: '#0F1B2D', border: `1px solid ${COLORS.amber}40` }}>
              <p className="text-xs font-lato text-[#9BBBD4]">
                Common approaches to choosing K:
              </p>
              <ul className="mt-2 space-y-1">
                {['Domain knowledge (business sense)', 'Elbow Method (slide 12)', 'Silhouette score analysis'].map((item, i) => (
                  <li key={i} className="text-xs font-lato text-[#CBD5E1] flex gap-2">
                    <span style={{ color: COLORS.amber }}>›</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </RightPanel>
        </div>
      </div>
    </SlideWrapper>
  );
}
