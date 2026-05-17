'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as d3 from 'd3';
import { DATA_POINTS, COLORS, CLUSTER_COLORS, FINAL_ASSIGNMENTS } from '@/lib/kmeans-data';

export default function Slide01() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'white' | 'colored'>('white');

  useEffect(() => {
    const timer = setTimeout(() => setPhase('colored'), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;
    const w = containerRef.current.clientWidth || 700;
    const h = containerRef.current.clientHeight || 480;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', w).attr('height', h);

    const xScale = d3.scaleLinear().domain([0, 17]).range([40, w - 40]);
    const yScale = d3.scaleLinear().domain([0, 13]).range([h - 40, 40]);

    DATA_POINTS.forEach((pt, i) => {
      const ci = FINAL_ASSIGNMENTS[i];
      const targetColor = phase === 'colored' ? CLUSTER_COLORS[ci] : COLORS.white;

      svg.append('circle')
        .attr('cx', xScale(pt.x))
        .attr('cy', yScale(pt.y))
        .attr('r', 9)
        .attr('fill', phase === 'colored' ? targetColor : 'none')
        .attr('stroke', targetColor)
        .attr('stroke-width', 2)
        .attr('opacity', 0)
        .transition()
        .delay(i * 120)
        .duration(500)
        .attr('opacity', 1);
    });
  }, [phase]);

  return (
    <div className="slide-container flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background dots decoration */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: CLUSTER_COLORS[i % 3],
            }}
          />
        ))}
      </div>

      {/* Shopping cart icon top-right */}
      <div className="absolute top-6 right-8 text-4xl opacity-30">🛒</div>

      {/* Center content */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 px-8 w-full max-w-6xl">
        {/* Scatter plot */}
        <div ref={containerRef} className="w-full lg:w-1/2 h-64 lg:h-96">
          <svg ref={svgRef} className="w-full h-full" />
        </div>

        {/* Title area */}
        <div className="flex flex-col items-center lg:items-start gap-4 lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex gap-3 mb-4">
              {[COLORS.coral, COLORS.teal, COLORS.amber].map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
              ))}
            </div>
            <h1
              className="font-montserrat text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(24px, 3.5vw, 52px)' }}
            >
              K-Means Clustering
              <br />
              <span style={{ color: COLORS.teal }}>A Visual Simulation</span>
            </h1>
            <p className="text-[#9BBBD4] font-lato" style={{ fontSize: 'clamp(14px, 1.4vw, 20px)' }}>
              How machines find hidden customer groups — step by step
            </p>
          </motion.div>

          <motion.div
            className="flex gap-4 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            {['Budget Visitors', 'Loyal Regulars', 'High-Value Occasionals'].map((label, i) => (
              <div
                key={i}
                className="px-3 py-1.5 rounded-full text-white font-lato text-xs font-bold"
                style={{ backgroundColor: `${CLUSTER_COLORS[i]}30`, border: `1px solid ${CLUSTER_COLORS[i]}80` }}
              >
                {label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-4 left-0 right-0 text-center text-[#4A6080] font-lato text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        K-Means Simulation | Commerce AI Literacy Series | Faculty Development Program
      </motion.div>
    </div>
  );
}
