import React from "react";
import { motion } from "framer-motion";
import { Trophy, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "../data/portfolioData";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Recognition"
          title="Achievements &amp; Certifications"
          description="Awards, hackathon wins, and verified technical credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ scale: 1.015 }}
              className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:border-cyan-400/40 transition-all"
            >
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/20 to-purple-500/20 text-amber-500 dark:text-amber-400 shrink-0">
                <Trophy className="w-6 h-6" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-purple-600 dark:text-cyan-400">
                    {item.organization}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {item.description}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-purple-600 dark:text-cyan-400 hover:underline"
                  >
                    View Credential <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
