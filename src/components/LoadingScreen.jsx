import React from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a] text-white"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-cyan-500/20 border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.3)]"
      >
        <span className="font-display text-3xl font-bold gradient-text">SR</span>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-2xl border-t-2 border-purple-500/80"
        />
      </motion.div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 160 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="h-1 mt-8 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.3 }}
        className="mt-3 text-xs tracking-[0.25em] uppercase text-slate-400"
      >
        Loading Experience
      </motion.p>
    </motion.div>
  );
}
