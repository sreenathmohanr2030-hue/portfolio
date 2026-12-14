import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          subtitle="Experience"
          title="Journey &amp; Internships"
          description="Hands-on industry internships, technical fellowships, and open-source contributions."
        />

        <div className="relative pl-6 sm:pl-10 border-l-2 border-purple-500/30 dark:border-purple-500/40 space-y-10">
          {portfolioData.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 ring-4 ring-slate-50 dark:ring-[#05050a] shadow-lg shadow-purple-500/40" />

              <div className="glass-card rounded-2xl p-6 sm:p-7 hover:border-purple-500/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-cyan-400">
                    <Briefcase className="w-3.5 h-3.5" />
                    {exp.type}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                    {exp.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-sm sm:text-base font-medium text-purple-600 dark:text-purple-400 mb-3">
                  {exp.organization}
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300/50 dark:border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
