import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowDown, MapPin, Send, Sparkles, User } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { portfolioData } from "../data/portfolioData";

export default function Hero() {
  const { personal } = portfolioData;
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content: Oversized SREENATH + Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-600 dark:text-cyan-300 text-xs sm:text-sm font-medium mb-6"
          >
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span>{personal.location}</span>
          </motion.div>

          {/* Oversized Bold Name */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
            <span className="gradient-text drop-shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              {personal.name}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 font-display text-lg sm:text-2xl font-semibold tracking-wide text-slate-800 dark:text-slate-100">
            {personal.subtitle}
          </p>

          {/* College & Branch */}
          <div className="mt-3 space-y-0.5">
            <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300">
              {personal.college}
            </p>
            <p className="text-xs sm:text-sm text-purple-600 dark:text-cyan-400 font-medium">
              {personal.branch}
            </p>
          </div>

          {/* Intro */}
          <p className="mt-5 text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {personal.intro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <MagneticButton
              href="#projects"
              className="px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Explore My Work
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="px-7 py-3.5 rounded-full font-semibold text-slate-800 dark:text-white glass-card hover:border-purple-500/50 transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Contact Me
            </MagneticButton>
          </div>

          {/* Socials */}
          <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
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
                className="p-3 rounded-full glass-card text-slate-700 dark:text-slate-300 hover:text-purple-500 dark:hover:text-cyan-400 hover:-translate-y-1 transition-all"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Replaceable Personal Photo Placeholder with Glowing Neon Border & 3D Tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <motion.div
            animate={{ rotateY: mouse.x * 0.5, rotateX: -mouse.y * 0.5, y: [-6, 6, -6] }}
            transition={{
              rotateY: { type: "spring", stiffness: 120, damping: 20 },
              rotateX: { type: "spring", stiffness: 120, damping: 20 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-[360px] lg:h-[420px]"
          >
            {/* Glowing Neon Purple & Blue Aura */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-purple-600 via-blue-500 to-cyan-400 blur-xl opacity-60 animate-pulse-glow" />

            {/* Neon Border Frame */}
            <div className="relative w-full h-full rounded-3xl p-1 bg-gradient-to-tr from-purple-600 via-blue-500 to-cyan-400 shadow-2xl">
              <div className="w-full h-full rounded-[22px] bg-[#0a0a14] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                {/* Cinematic Lighting Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-blue-600/20 pointer-events-none" />

                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 border border-white/15 flex items-center justify-center mb-4">
                  <User className="w-10 h-10 text-purple-400" />
                </div>

                <p className="font-display text-lg font-semibold text-white">
                  Sreenath&apos;s Photo
                </p>
                <p className="text-xs text-slate-400 mt-1.5 max-w-[220px] leading-relaxed">
                  Replace this placeholder with your personal photograph (e.g.{" "}
                  <code className="text-cyan-400">/sreenath.jpg</code>).
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-purple-500 transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}
