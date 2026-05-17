'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { ELBOW_DATA, COLORS } from '@/lib/kmeans-data';

const MARGIN = { top: 30, right: 30, bottom: 60, left: 70 };

export default function ElbowChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const containerWidth = containerRef.current.clientWidth || 600;
    const containerHeight = containerRef.current.clientHeight || 420;
    const width = containerWidth - MARGIN.left - MARGIN.right;
    const height = containerHeight - MARGIN.top - MARGIN.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', containerWidth).attr('height', containerHeight);

    const g = svg.append('g').attr('transform', `translate(${MARGIN.left},${MARGIN.top})`);

    const xScale = d3.scaleLinear().domain([1, 8]).range([0, width]);
    const yScale = d3.scaleLinear().domain([0, 340]).range([height, 0]);

    // Grid lines
    g.append('g')
      .selectAll('line')
      .data(yScale.ticks(6))
      .join('line')
      .attr('x1', 0).attr('x2', width)
      .attr('y1', d => yScale(d)).attr('y2', d => yScale(d))
      .attr('stroke', COLORS.grid).attr('stroke-width', 1);

    g.append('g')
      .selectAll('line')
      .data(xScale.ticks(8))
      .join('line')
      .attr('x1', d => xScale(d)).attr('x2', d => xScale(d))
      .attr('y1', 0).attr('y2', height)
      .attr('stroke', COLORS.grid).attr('stroke-width', 1);

    // Axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(8).tickFormat(d => `K=${d}`))
      .call(ax => {
        ax.select('.domain').attr('stroke', '#4A6080');
        ax.selectAll('line').attr('stroke', '#4A6080');
        ax.selectAll('text').attr('fill', '#9BBBD4').attr('font-size', '12px');
      });

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(6))
      .call(ax => {
        ax.select('.domain').attr('stroke', '#4A6080');
        ax.selectAll('line').attr('stroke', '#4A6080');
        ax.selectAll('text').attr('fill', '#9BBBD4').attr('font-size', '12px');
      });

    // Axis labels
    g.append('text')
      .attr('x', width / 2).attr('y', height + 52)
      .attr('text-anchor', 'middle')
      .attr('fill', '#9BBBD4').attr('font-size', '13px').attr('font-family', 'Lato, sans-serif')
      .text('Number of Clusters (K)');

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height / 2).attr('y', -56)
      .attr('text-anchor', 'middle')
      .attr('fill', '#9BBBD4').attr('font-size', '13px').attr('font-family', 'Lato, sans-serif')
      .text('WCSS (Within-Cluster Sum of Squares)');

    // Gradient fill under curve
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient')
      .attr('id', 'elbow-gradient')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '0%').attr('y2', '100%');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', COLORS.teal).attr('stop-opacity', 0.25);
    gradient.append('stop').attr('offset', '100%').attr('stop-color', COLORS.teal).attr('stop-opacity', 0.02);

    const areaGen = d3.area<{ k: number; wcss: number }>()
      .x(d => xScale(d.k))
      .y0(height)
      .y1(d => yScale(d.wcss))
      .curve(d3.curveCatmullRom.alpha(0.5));

    g.append('path')
      .datum(ELBOW_DATA)
      .attr('d', areaGen)
      .attr('fill', 'url(#elbow-gradient)');

    // Line
    const lineGen = d3.line<{ k: number; wcss: number }>()
      .x(d => xScale(d.k))
      .y(d => yScale(d.wcss))
      .curve(d3.curveCatmullRom.alpha(0.5));

    g.append('path')
      .datum(ELBOW_DATA)
      .attr('d', lineGen)
      .attr('fill', 'none')
      .attr('stroke', COLORS.teal)
      .attr('stroke-width', 3);

    // Data point circles
    g.selectAll('circle')
      .data(ELBOW_DATA)
      .join('circle')
      .attr('cx', d => xScale(d.k))
      .attr('cy', d => yScale(d.wcss))
      .attr('r', d => d.k === 3 ? 9 : 5)
      .attr('fill', d => d.k === 3 ? COLORS.amber : COLORS.teal)
      .attr('stroke', COLORS.white)
      .attr('stroke-width', d => d.k === 3 ? 2.5 : 1);

    // Vertical dashed teal line at K=3
    g.append('line')
      .attr('x1', xScale(3)).attr('x2', xScale(3))
      .attr('y1', 0).attr('y2', height)
      .attr('stroke', COLORS.teal)
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '6,4')
      .attr('stroke-opacity', 0.8);

    // Elbow label
    g.append('rect')
      .attr('x', xScale(3) + 8).attr('y', yScale(52) - 22)
      .attr('width', 180).attr('height', 26)
      .attr('fill', '#0F2040').attr('rx', 4)
      .attr('stroke', COLORS.teal).attr('stroke-width', 1.5);

    g.append('text')
      .attr('x', xScale(3) + 98).attr('y', yScale(52) - 5)
      .attr('text-anchor', 'middle')
      .attr('fill', COLORS.teal).attr('font-size', '12px').attr('font-weight', 'bold')
      .attr('font-family', 'Lato, sans-serif')
      .text('Elbow point — optimal K=3');

  }, []);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center">
      <svg ref={svgRef} className="max-w-full max-h-full" />
    </div>
  );
}
