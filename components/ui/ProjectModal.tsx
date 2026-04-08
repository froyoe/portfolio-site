"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-900/60 modal-backdrop"
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.97 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-gradient-to-r from-primary-800 to-primary-700 px-8 py-6 rounded-t-2xl">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <p className="text-primary-300 text-sm mb-1">
              {project.company} · {project.period}
            </p>
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            <p className="text-primary-200 text-sm mt-2">{project.summary}</p>
          </div>

          {/* Metrics bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-8 py-6 bg-primary-50/50 border-b border-primary-100">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div
                  className={`font-metric text-2xl font-bold ${
                    metric.highlight ? "text-primary-500" : "text-primary-700"
                  }`}
                >
                  {metric.value}
                </div>
                <div className="text-xs text-gray-500 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="px-8 py-6 space-y-8">
            {/* Challenge */}
            <div>
              <h3 className="text-sm font-bold text-primary-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-5 h-px bg-primary-500" />
                挑战
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {project.detail.challenge}
              </p>
            </div>

            {/* Approach */}
            <div>
              <h3 className="text-sm font-bold text-primary-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-5 h-px bg-primary-500" />
                方案
              </h3>
              <ul className="space-y-3">
                {project.detail.approach.map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-700 leading-relaxed">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-600 text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Insight */}
            <div className="bg-primary-50 border-l-4 border-primary-500 rounded-r-lg p-5">
              <h3 className="text-sm font-bold text-primary-600 mb-2">
                洞察
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed italic">
                &ldquo;{project.detail.insight}&rdquo;
              </p>
            </div>

            {/* Takeaway */}
            <div className="bg-gradient-to-r from-primary-800 to-primary-700 rounded-lg p-5">
              <p className="text-sm text-primary-200 font-medium mb-1">
                从这个项目中，我带走了什么 →
              </p>
              <p className="text-white text-sm leading-relaxed">
                {project.takeaway}
              </p>
            </div>
          </div>

          {/* Footer tags */}
          <div className="px-8 py-4 border-t border-primary-100 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 bg-primary-50 text-primary-600 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
