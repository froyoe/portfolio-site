"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/timeline";

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold text-primary-900 text-center mb-16"
        >
          职业历程
        </motion.h2>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-300 via-primary-400 to-gray-200 lg:-translate-x-px" />

          {timeline.map((entry, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={entry.period}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-start mb-12 last:mb-0 ${
                  entry.isMuted ? "opacity-60" : ""
                }`}
              >
                {/* Node dot */}
                <div
                  className={`absolute left-6 lg:left-1/2 w-4 h-4 rounded-full border-2 -translate-x-1/2 z-10 ${
                    entry.isCurrent
                      ? "bg-accent border-accent shadow-lg shadow-accent/30 animate-pulse"
                      : "bg-primary-500 border-primary-400"
                  }`}
                />

                {/* Content card */}
                <div
                  className={`ml-14 lg:ml-0 lg:w-[calc(50%-2rem)] ${
                    isLeft
                      ? "lg:mr-auto lg:pr-0 lg:text-right"
                      : "lg:ml-auto lg:pl-0"
                  }`}
                >
                  <div className="bg-primary-50/50 border border-primary-100 rounded-lg p-5 hover:border-primary-300 transition-colors">
                    <div
                      className={`flex items-center gap-2 mb-1 ${
                        isLeft ? "lg:justify-end" : ""
                      }`}
                    >
                      <span className="font-metric text-sm font-medium text-primary-500">
                        {entry.period}
                      </span>
                      {entry.isCurrent && (
                        <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">
                          进行中
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-primary-900">
                      {entry.company}
                    </h3>
                    <p className="text-sm text-primary-600 font-medium mb-2">
                      {entry.role}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
