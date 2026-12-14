import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ subtitle, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-2xl mx-auto mb-14"
    >
      <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-widest uppercase rounded-full bg-purple-500/10 text-purple-600 dark:text-cyan-400 border border-purple-500/20 dark:border-cyan-400/20">
        {subtitle}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
