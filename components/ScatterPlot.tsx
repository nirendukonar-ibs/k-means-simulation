'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { DATA_POINTS, COLORS, CLUSTER_COLORS } from '@/lib/kmeans-data';

interface Centroid {
  x: number;
  y: number;
}

interface ScatterPlotProps {
  assignments?: number[];          // -1 = unassigned (white)
  centroids?: Centroid[];          // array of {x,y}
  oldCentroids?: Centroid[];       // ghost centroids for movement slide
  showLines?: boolean;             // dashed lines to centroids
  showHulls?: boolean;             // shaded convex hulls
  clusterLabels?: string[];        // annotation labels per cluster
  switchingIndices?: number[];     // points that are switching (flash)
  animateIn?: boolean;
}

const MARGIN = { top: 24, right: 24, bottom: 56, left: 64 };
const X_DOMAIN = [0, 17];
const Y_DOMAIN = [0, 13];

export default function ScatterPlot({
  assignments = [],
  centroids = [],
  oldCentroids = [],
  showLines = false,
  showHulls = false,
  clusterLabels = [],
  switchingIndices = [],
}: ScatterPlotProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const containerWidth = containerRef.current.clientWidth || 780;
    const containerHeight = containerRef.current.clientHeight || 500;
    const width = containerWidth - MARGIN.left - MARGIN.right;
    const height = containerHeight - MARGIN.top - MARGIN.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    svg
      .attr('width', containerWidth)
      .attr('height', containerHeight);

    const g = svg.append('g').attr('transform', `translate(${MARGIN.left},${MARGIN.top})`);

    const xScale = d3.scaleLinear().domain(X_DOMAIN).range([0, width]);
    const yScale = d3.scaleLinear().domain(Y_DOMAIN).range([height, 0]);

    // Grid lines
    g.append('g')
      .attr('class', 'grid-x')
      .selectAll('line')
      .data(xScale.ticks(8))
      .join('line')
      .attr('x1', d => xScale(d))
      .attr('x2', d => xScale(d))
      .attr('y1', 0)
      .attr('y2', height)
      .attr('stroke', COLORS.grid)
      .attr('stroke-width', 1);

    g.append('g')
      .attr('class', 'grid-y')
      .selectAll('line')
      .data(yScale.ticks(7))
      .join('line')
      .attr('x1', 0)
      .attr('x2', width)
      .attr('y1', d => yScale(d))
      .attr('y2', d => yScale(d))
      .attr('stroke', COLORS.grid)
      .attr('stroke-width', 1);

    // Axes
    const xAxis = d3.axisBottom(xScale).ticks(8).tickSize(4);
    const yAxis = d3.axisLeft(yScale).ticks(7).tickSize(4);

    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(xAxis)
      .call(ax => {
        ax.select('.domain').attr('stroke', '#4A6080');
        ax.selectAll('line').attr('stroke', '#4A6080');
        ax.selectAll('text').attr('fill', '#9BBBD4').attr('font-size', '11px');
      });

    g.append('g')
      .call(yAxis)
      .call(ax => {
        ax.select('.domain').attr('stroke', '#4A6080');
        ax.selectAll('line').attr('stroke', '#4A6080');
        ax.selectAll('text').attr('fill', '#9BBBD4').attr('font-size', '11px');
      });

    // Axis labels
    g.append('text')
      .attr('x', width / 2)
      .attr('y', height + 46)
      .attr('text-anchor', 'middle')
      .attr('fill', '#9BBBD4')
      .attr('font-size', '13px')
      .attr('font-family', 'Lato, sans-serif')
      .text('Monthly Spend (₹ thousands)');

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height / 2)
      .attr('y', -48)
      .attr('text-anchor', 'middle')
      .attr('fill', '#9BBBD4')
      .attr('font-size', '13px')
      .attr('font-family', 'Lato, sans-serif')
      .text('Visit Frequency (per month)');

    // Convex hulls
    if (showHulls && assignments.length > 0) {
      [0, 1, 2].forEach(ci => {
        const pts = DATA_POINTS
          .map((p, i) => ({ ...p, i }))
          .filter((_, i) => assignments[i] === ci);

        if (pts.length < 2) return;

        const hullPts = pts.map(p => [xScale(p.x), yScale(p.y)] as [number, number]);
        const hull = d3.polygonHull(hullPts);
        if (!hull) return;

        // Expand hull slightly
        const cx = d3.mean(hull, d => d[0]) ?? 0;
        const cy = d3.mean(hull, d => d[1]) ?? 0;
        const expanded = hull.map(([px, py]) => {
          const dx = px - cx;
          const dy = py - cy;
          const len = Math.sqrt(dx * dx + dy * dy) || 1;
          return [px + (dx / len) * 28, py + (dy / len) * 28] as [number, number];
        });

        g.append('path')
          .datum([...expanded, expanded[0]])
          .attr('d', d3.line()(expanded.concat([expanded[0]])))
          .attr('fill', CLUSTER_COLORS[ci])
          .attr('fill-opacity', 0.15)
          .attr('stroke', CLUSTER_COLORS[ci])
          .attr('stroke-opacity', 0.35)
          .attr('stroke-width', 1.5)
          .attr('stroke-dasharray', '4,3');
      });
    }

    // Dashed lines from points to centroids
    if (showLines && assignments.length > 0 && centroids.length > 0) {
      DATA_POINTS.forEach((pt, i) => {
        const ci = assignments[i];
        if (ci < 0 || ci >= centroids.length) return;
        const c = centroids[ci];
        g.append('line')
          .attr('x1', xScale(pt.x))
          .attr('y1', yScale(pt.y))
          .attr('x2', xScale(c.x))
          .attr('y2', yScale(c.y))
          .attr('stroke', CLUSTER_COLORS[ci])
          .attr('stroke-width', 1)
          .attr('stroke-opacity', 0.45)
          .attr('stroke-dasharray', '4,3');
      });
    }

    // Old centroid ghosts with movement arrows
    if (oldCentroids.length > 0 && centroids.length > 0) {
      oldCentroids.forEach((oc, ci) => {
        const nc = centroids[ci];
        const color = CLUSTER_COLORS[ci];

        // Ghost old diamond
        const ghostPath = diamondPath(xScale(oc.x), yScale(oc.y), 12);
        g.append('path')
          .attr('d', ghostPath)
          .attr('fill', 'none')
          .attr('stroke', color)
          .attr('stroke-width', 1.5)
          .attr('stroke-opacity', 0.35)
          .attr('stroke-dasharray', '3,2');

        // Arrow from old to new
        const dx = xScale(nc.x) - xScale(oc.x);
        const dy = yScale(nc.y) - yScale(oc.y);
        const len = Math.sqrt(dx * dx + dy * dy);
        if (len > 4) {
          const ux = dx / len;
          const uy = dy / len;
          const startX = xScale(oc.x) + ux * 16;
          const startY = yScale(oc.y) + uy * 16;
          const endX = xScale(nc.x) - ux * 18;
          const endY = yScale(nc.y) - uy * 18;

          g.append('defs').append('marker')
            .attr('id', `arrow-${ci}`)
            .attr('viewBox', '0 -4 8 8')
            .attr('refX', 6)
            .attr('refY', 0)
            .attr('markerWidth', 6)
            .attr('markerHeight', 6)
            .attr('orient', 'auto')
            .append('path')
            .attr('d', 'M0,-4L8,0L0,4')
            .attr('fill', color);

          g.append('line')
            .attr('x1', startX)
            .attr('y1', startY)
            .attr('x2', endX)
            .attr('y2', endY)
            .attr('stroke', color)
            .attr('stroke-width', 2)
            .attr('marker-end', `url(#arrow-${ci})`);
        }
      });
    }

    // Data points
    DATA_POINTS.forEach((pt, i) => {
      const ci = assignments.length > 0 ? assignments[i] : -1;
      const color = ci >= 0 ? CLUSTER_COLORS[ci] : COLORS.white;
      const isSwitching = switchingIndices.includes(i);

      const circle = g.append('circle')
        .attr('cx', xScale(pt.x))
        .attr('cy', yScale(pt.y))
        .attr('r', 8)
        .attr('fill', ci >= 0 ? color : 'none')
        .attr('stroke', color)
        .attr('stroke-width', ci >= 0 ? 2 : 1.5)
        .attr('fill-opacity', ci >= 0 ? 0.85 : 0);

      if (isSwitching) {
        circle
          .attr('stroke', COLORS.white)
          .attr('stroke-width', 3)
          .attr('r', 10);
      }
    });

    // Centroids as diamonds
    centroids.forEach((c, ci) => {
      const color = CLUSTER_COLORS[ci];
      const cx = xScale(c.x);
      const cy = yScale(c.y);

      g.append('path')
        .attr('d', diamondPath(cx, cy, 14))
        .attr('fill', color)
        .attr('stroke', COLORS.white)
        .attr('stroke-width', 2);

      // Centroid label
      const labels = ['C₁', 'C₂', 'C₃'];
      g.append('text')
        .attr('x', cx + 18)
        .attr('y', cy - 12)
        .attr('fill', color)
        .attr('font-size', '12px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'Lato, sans-serif')
        .text(labels[ci]);
    });

    // Cluster annotation labels (for slide 11)
    if (clusterLabels.length > 0 && centroids.length > 0) {
      const labelPositions = [
        { x: xScale(2.5), y: yScale(2) },
        { x: xScale(6.5), y: yScale(12.2) },
        { x: xScale(13.5), y: yScale(6.5) },
      ];
      clusterLabels.forEach((label, ci) => {
        if (!label) return;
        const pos = labelPositions[ci];
        const color = CLUSTER_COLORS[ci];
        const lines = label.split(' — ');

        const rect = g.append('rect')
          .attr('x', pos.x - 6)
          .attr('y', pos.y - 20)
          .attr('width', 148)
          .attr('height', lines.length > 1 ? 36 : 22)
          .attr('fill', '#0F1B2D')
          .attr('stroke', color)
          .attr('stroke-width', 1.5)
          .attr('rx', 4);

        lines.forEach((line, li) => {
          g.append('text')
            .attr('x', pos.x + 68)
            .attr('y', pos.y - 4 + li * 16)
            .attr('text-anchor', 'middle')
            .attr('fill', li === 0 ? color : '#CBD5E1')
            .attr('font-size', li === 0 ? '11px' : '9.5px')
            .attr('font-weight', li === 0 ? 'bold' : 'normal')
            .attr('font-family', 'Lato, sans-serif')
            .text(line);
        });
      });
    }
  }, [assignments, centroids, oldCentroids, showLines, showHulls, clusterLabels, switchingIndices]);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center">
      <svg ref={svgRef} className="max-w-full max-h-full" />
    </div>
  );
}

function diamondPath(cx: number, cy: number, size: number): string {
  return `M ${cx} ${cy - size} L ${cx + size} ${cy} L ${cx} ${cy + size} L ${cx - size} ${cy} Z`;
}
