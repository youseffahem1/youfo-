"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GitBranch, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCopy } from "@/lib/copy";
import { SPRING_SNAPPY } from "@/lib/motion";
import type { ConceptNode, Lecture } from "@/lib/types";

export function ConceptMapView({ lecture }: { lecture: Lecture }) {
  const { locale } = useApp();
  const t = getCopy(locale);

  const nodes = lecture.conceptMap;
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(lecture.conceptMap[0]?.id ?? "");
    setHoveredId(null);
  }, [lecture.id, lecture.conceptMap]);

  const selectedNode: ConceptNode | undefined = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? nodes[0],
    [nodes, selectedId]
  );

  const edges = useMemo(() => {
    const out: { from: ConceptNode; to: ConceptNode }[] = [];
    for (const node of nodes) {
      for (const targetId of node.connections) {
        const target = nodes.find((n) => n.id === targetId);
        if (target) out.push({ from: node, to: target });
      }
    }
    return out;
  }, [nodes]);

  const connectedSet = useMemo(() => {
    const s = new Set<string>();
    if (!selectedNode) return s;
    s.add(selectedNode.id);
    for (const id of selectedNode.connections) s.add(id);
    for (const n of nodes) {
      if (n.connections.includes(selectedNode.id)) s.add(n.id);
    }
    return s;
  }, [nodes, selectedNode]);

  const tierColors: Record<ConceptNode["tier"], string> = {
    root: "#6366F1",
    core: "#8B5CF6",
    leaf: "#10B981",
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Interactive SVG Canvas */}
      <div className="surface-card print-clean lg:col-span-8 rounded-3xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              {t.workspace.map.eyebrow}
            </div>
            <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">
              {t.workspace.map.hint}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedId(nodes[0]?.id ?? "")}
            className="no-print inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[11px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.workspace.map.resetSelection}</span>
          </button>
        </div>

        {/* Mobile stacked hierarchy (zero overlap on small phones) */}
        <div className="space-y-2.5 sm:hidden">
          {nodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isRelated = connectedSet.has(node.id);
            const dotColor = tierColors[node.tier];
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-colors ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-500/12"
                    : isRelated
                      ? "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-75"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: dotColor }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[var(--fg-primary)]">
                      {node.label[locale]}
                    </div>
                    <div className="text-[10px] text-[var(--fg-muted)]">
                      {node.role[locale]}
                    </div>
                  </div>
                </div>
                <span
                  className="text-[10px] font-bold shrink-0"
                  style={{ color: isSelected ? dotColor : "var(--fg-muted)" }}
                >
                  {isSelected ? "●" : "○"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tablet & Desktop interactive SVG canvas */}
        <div className="hidden sm:block relative w-full aspect-[16/10] min-h-[320px] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
          {/* Subtle animated flowing edges */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {edges.map((edge, idx) => {
              const isHighlighted =
                selectedNode &&
                (edge.from.id === selectedNode.id || edge.to.id === selectedNode.id);
              const midY = (edge.from.y + edge.to.y) / 2;
              const d = `M ${edge.from.x} ${edge.from.y} C ${edge.from.x} ${midY}, ${edge.to.x} ${midY}, ${edge.to.x} ${edge.to.y}`;
              return (
                <g key={idx}>
                  {isHighlighted && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#6366F1"
                      strokeWidth={1.6}
                      strokeOpacity={0.22}
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  <path
                    d={d}
                    fill="none"
                    stroke={isHighlighted ? "#6366F1" : "var(--border-strong)"}
                    strokeWidth={isHighlighted ? 0.65 : 0.35}
                    strokeOpacity={isHighlighted ? 0.95 : 0.45}
                    strokeDasharray={isHighlighted ? "2.4 1.6" : undefined}
                    vectorEffect="non-scaling-stroke"
                  >
                    {isHighlighted && (
                      <animate
                        attributeName="stroke-dashoffset"
                        from="8"
                        to="0"
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    )}
                  </path>
                </g>
              );
            })}
          </svg>

          {/* Interactive CSS Nodes positioned over canvas */}
          {nodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isHovered = hoveredId === node.id;
            const isRelated = connectedSet.has(node.id);
            const dotColor = tierColors[node.tier];

            return (
              <div
                key={node.id}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                className={`absolute ${isSelected ? "z-30" : isHovered ? "z-20" : "z-10"}`}
              >
                {/* Hover tooltip pill */}
                <AnimatePresence>
                  {isHovered && !isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 2, scale: 0.95 }}
                      transition={SPRING_SNAPPY}
                      className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--fg-secondary)] shadow-md"
                    >
                      {node.role[locale]}
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  animate={{ scale: isSelected ? 1.07 : 1 }}
                  whileHover={{ scale: isSelected ? 1.09 : 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  className={`flex max-w-[155px] sm:max-w-[180px] items-center gap-2 rounded-2xl border px-3 py-2 text-start shadow-sm transition-opacity ${
                    isSelected
                      ? "border-indigo-500 bg-[var(--bg-surface)] ring-4 ring-indigo-500/20 shadow-[0_0_24px_rgba(99,102,241,0.32)]"
                      : isRelated
                        ? "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] opacity-50 hover:opacity-100"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: dotColor }}
                  />
                  <span className="text-[11px] sm:text-xs font-semibold leading-tight text-[var(--fg-primary)]">
                    {node.label[locale]}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Tier legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-[var(--fg-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            {t.workspace.map.tiers.root}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            {t.workspace.map.tiers.core}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {t.workspace.map.tiers.leaf}
          </span>
        </div>
      </div>

      {/* Node Inspector Panel */}
      <div className="surface-card print-clean lg:col-span-4 rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_SNAPPY}
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: tierColors[selectedNode.tier] }}
              />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                {selectedNode.role[locale]}
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold text-[var(--fg-primary)]">
              {selectedNode.label[locale]}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
              {selectedNode.summary[locale]}
            </p>

            <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                <GitBranch className="h-3.5 w-3.5" />
                <span>{t.workspace.map.connectedTo}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {nodes
                  .filter(
                    (n) =>
                      n.id !== selectedNode.id &&
                      (selectedNode.connections.includes(n.id) ||
                        n.connections.includes(selectedNode.id))
                  )
                  .map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSelectedId(rel.id)}
                      className="min-h-[36px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--fg-primary)] hover:border-indigo-500/50"
                    >
                      {rel.label[locale]}
                    </button>
                  ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
