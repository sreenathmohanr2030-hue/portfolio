import React from "react";
import { motion } from "framer-motion";
import { Code2, Layout, Server, Wrench, HeartHandshake } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "../data/portfolioData";

const categoryIcons = {
  "Programming Languages": Code2,
  "Frontend & UI": Layout,
  "Backend & Databases": Server,
  "Tools & Cloud": Wrench,
  "Soft Skills": HeartHandshake,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Tech Stack"
          title="Skills &amp; Expertise"
          description="Languages, frameworks, and tools I use to bring ideas to life."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((group, idx) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 hover:border-purple-500/40 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-600 dark:text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-200/70 dark:bg-white/5 text-slate-800 dark:text-slate-200 border border-slate-300/60 dark:border-white/10 hover:border-purple-500/50 hover:text-purple-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
