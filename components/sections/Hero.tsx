"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="shrink-0"
        >
          <div className="w-40 h-40 lg:w-56 lg:h-56 rounded-full bg-gradient-to-br from-primary-400 to-accent flex items-center justify-center shadow-2xl shadow-primary-500/20">
            <svg
              viewBox="0 0 120 120"
              className="w-28 h-28 lg:w-40 lg:h-40"
              fill="none"
            >
              {/* Simple avatar illustration */}
              <circle cx="60" cy="45" r="22" fill="rgba(255,255,255,0.9)" />
              <path
                d="M25 105c0-19.33 15.67-35 35-35s35 15.67 35 35"
                fill="rgba(255,255,255,0.9)"
              />
              {/* Glasses */}
              <circle
                cx="52"
                cy="43"
                r="7"
                stroke="rgba(15,36,64,0.7)"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="68"
                cy="43"
                r="7"
                stroke="rgba(15,36,64,0.7)"
                strokeWidth="2"
                fill="none"
              />
              <line
                x1="59"
                y1="43"
                x2="61"
                y2="43"
                stroke="rgba(15,36,64,0.7)"
                strokeWidth="2"
              />
              {/* Smile */}
              <path
                d="M54 52c0 0 3 4 6 4s6-4 6-4"
                stroke="rgba(15,36,64,0.5)"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </motion.div>

        {/* Text content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">
              Alan{" "}
              <span className="text-primary-300 font-medium">王宇</span>
            </h1>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-primary-200 mt-3 mb-6">
              <span className="w-2 h-2 bg-accent rounded-full" />
              AI产品经理 · 9年
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-xl lg:text-2xl text-white/90 font-medium leading-relaxed mb-3 max-w-xl"
          >
            做过AI落地，做过教育产品，
            <br className="hidden sm:block" />
            现在做自己孩子的AI成长系统
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="text-base lg:text-lg text-primary-300/80 mb-8 max-w-xl"
          >
            让模糊的教育焦虑，变成可计算的成长路径
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8"
          >
            {["百度AI机器人", "作业帮教育", "AI家庭实践"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm text-primary-200 bg-white/5 border border-white/10 rounded-md"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-400 text-white rounded-lg transition-colors text-base font-medium"
          >
            了解我的项目
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
