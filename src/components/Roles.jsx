import React from "react";
import { motion } from "framer-motion";
import { Users, Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "../data/portfolioData";

export default function Roles() {
  return (
    <section id="roles" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Leadership"
          title="Roles &amp; Responsibilities"
          description="Driving student communities, technical festivals, and peer-learning initiatives."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioData.roles.map((role, idx) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between group hover:border-purple-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-purple-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {role.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {role.title}
                </h3>
                <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mt-1 mb-3">
                  {role.organization}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {role.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center gap-2 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                <Award className="w-4 h-4" />
                <span>{role.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
