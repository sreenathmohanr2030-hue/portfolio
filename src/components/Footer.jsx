import React from "react";
import { ArrowUp, Github, Linkedin, Instagram } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {personal.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {personal.tagline}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: personal.socials.github, label: "GitHub" },
            { icon: Linkedin, href: personal.socials.linkedin, label: "LinkedIn" },
            { icon: Instagram, href: personal.socials.instagram, label: "Instagram" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="p-2.5 rounded-full bg-slate-200/70 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-purple-500 dark:hover:text-cyan-400 transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md hover:scale-105 transition-transform"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-slate-200/50 dark:border-white/5 text-center text-xs text-slate-500 dark:text-slate-500">
        © {new Date().getFullYear()} {personal.name}. Built with React, Tailwind CSS &amp; Framer Motion.
      </div>
    </footer>
  );
}
