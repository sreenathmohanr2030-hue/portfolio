import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Target, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  const { personal, about } = portfolioData;

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          subtitle="About Me"
          title="Crafting Code with Purpose"
          description="A glimpse into my academic background, passions, and engineering mindset."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>{about.story}</p>
              <p>{about.passion}</p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-start gap-3">
              <Target className="w-5 h-5 text-purple-500 dark:text-cyan-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                  Career Goal
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {about.goals}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-center"
                >
                  <div className="font-display text-2xl font-bold gradient-text">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Education & Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-cyan-500/15 blur-2xl" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold mb-6">
                <GraduationCap className="w-4 h-4" />
                Academic Profile
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {personal.college}
              </h3>
              <p className="text-purple-600 dark:text-purple-400 font-medium mt-1">
                {personal.branch}
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between py-3 border-b border-slate-200/70 dark:border-white/10">
                  <span className="text-slate-500 dark:text-slate-400">Current Year</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{personal.year}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-200/70 dark:border-white/10">
                  <span className="text-slate-500 dark:text-slate-400">CGPA</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{personal.cgpa}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" /> Location
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">{personal.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Always learning, building, and shipping.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
