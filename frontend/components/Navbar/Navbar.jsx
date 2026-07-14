"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { ArrowUpRight } from "lucide-react";

import { navLinks } from "@/constants/data";
import MagneticButton from "../Common/MagneticButton";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="fixed top-5 left-0 w-full z-50 px-4"
      >
        <div
          className={`max-w-7xl mx-auto transition-all duration-500 rounded-full border ${
            scrolled
              ? "bg-black/75 backdrop-blur-2xl border-white/10 shadow-[0_10px_50px_rgba(0,0,0,.45)]"
              : "bg-black/45 backdrop-blur-xl border-white/5"
          }`}
        >
          <div className="flex items-center justify-between h-20 px-7">
            {/* Logo */}
            <a href="#hero" className="group flex flex-col">
              <span className="text-white text-2xl font-bold tracking-[0.25em]">
                MATRIX
              </span>

              <span className="text-[10px] uppercase tracking-[0.35em] text-green-400 group-hover:text-white transition">
                Industrial Solutions
              </span>
            </a>

            {/* Desktop Menu */}
           <nav
  className={`hidden lg:flex items-center transition-all duration-500 ${
    scrolled
      ? "bg-transparent border-transparent shadow-none"
      : "bg-white/5 border border-white/10 rounded-full px-3 py-2 backdrop-blur-xl"
  }`}
>
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="relative px-5 py-2 text-sm font-medium text-zinc-300 transition duration-300 hover:text-white group"
                >
                  {item.title}

                  <span className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] w-0 rounded-full bg-green-500 transition-all duration-300 group-hover:w-8"></span>
                </a>
              ))}
            </nav>

            {/* Right CTA */}
            <div className="hidden lg:block">
              <MagneticButton
                href="#contact"
                className="bg-green-500 hover:bg-green-400 text-black font-semibold rounded-full px-7 py-3 flex items-center gap-2 transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,.35)]"
              >
                Get Quote

                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </MagneticButton>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white text-3xl"
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 lg:hidden flex flex-col justify-center items-center"
        >
          <div className="space-y-8 text-center">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block text-3xl font-semibold text-white hover:text-green-400 transition"
              >
                {item.title}
              </a>
            ))}
          </div>

          <div className="mt-12">
            <MagneticButton
              href="#contact"
              className="bg-green-500 text-black rounded-full px-8 py-4 font-semibold"
            >
              Get Quote
            </MagneticButton>
          </div>
        </motion.div>
      )}
    </>
  );
}