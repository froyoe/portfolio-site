"use client";

import { motion } from "framer-motion";
import { competencies } from "@/data/competencies";

export default function Competencies() {
  return (
    <section id="competencies" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold text-primary-900 text-center mb-14"
        >
          核心能力
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {competencies.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="group bg-gradient-to-br from-primary-50/80 to-white border border-primary-100 rounded-xl p-6 hover:border-primary-300 hover:shadow-md hover:shadow-primary-500/5 transition-all duration-300"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-bold text-primary-900 mb-3">
                {item.title}
              </h3>
              <ul className="space-y-2">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
