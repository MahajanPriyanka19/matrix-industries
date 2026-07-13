"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ service }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#101010] p-8"
    >
      {/* Hover Glow */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-green-500/20 blur-3xl" />
      </div>

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: 15, scale: 1.1 }}
        className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 text-3xl"
      >
        {service.icon}
      </motion.div>

      <h3 className="text-2xl font-bold text-white">
        {service.title}
      </h3>

      <p className="mt-4 leading-7 text-gray-400">
        {service.description}
      </p>

      <button className="mt-8 flex items-center gap-2 font-semibold text-green-400 transition-all group-hover:gap-4">
        Learn More
        <ArrowRight size={18} />
      </button>

      {/* Bottom Line */}
      <span className="absolute bottom-0 left-0 h-1 w-0 bg-green-500 transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
}