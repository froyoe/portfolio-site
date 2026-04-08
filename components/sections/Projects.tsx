"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectModal from "@/components/ui/ProjectModal";
import type { Project } from "@/data/projects";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 bg-primary-50/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold text-primary-900 text-center mb-4"
        >
          项目案例
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 text-center mb-14 max-w-lg mx-auto"
        >
          从AI工程落地到教育场景深耕，再到个人实践验证
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15 }}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer bg-white rounded-xl border border-primary-100 overflow-hidden hover:border-primary-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
            >
              {/* Top accent bar */}
              <div className="h-1 bg-gradient-to-r from-primary-500 to-accent" />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-primary-500 mb-1">
                      {project.company} · {project.period}
                    </p>
                    <h3 className="text-xl font-bold text-primary-900 group-hover:text-primary-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                  {project.summary}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-primary-50/60 rounded-lg p-3"
                    >
                      <div
                        className={`font-metric text-xl font-bold ${
                          metric.highlight
                            ? "text-primary-500"
                            : "text-primary-700"
                        }`}
                      >
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-primary-100/50 text-primary-600 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex items-center text-sm text-primary-500 font-medium group-hover:gap-2 transition-all">
                  查看详情
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
