"use client";

import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { navLinks } from "@/constants/data";
import MagneticButton from "../Common/MagneticButton";
import { motion } from "framer-motion";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
        ? "py-3"
        : "py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}

        <a
          href="#hero"
          className="flex items-center gap-3"
        >
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

          <div>
            <h2 className="text-2xl font-black tracking-wider text-white">
              MATRIX
            </h2>

            <p className="text-[10px] uppercase tracking-[5px] text-green-400">
              INDUSTRIES
            </p>
          </div>
        </a>

        {/* Desktop Menu */}

        <nav
          className="
hidden
md:flex
items-center
gap-2
rounded-full
border
border-white/10
bg-white/5
backdrop-blur-2xl
px-3
py-2
"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="
relative
rounded-full
px-5
py-2
text-sm
font-medium
text-gray-300
transition-all
duration-300
hover:bg-green-500/15
hover:text-green-400
"
            >
              {item.title}
            </a>
          ))}
        </nav>

        {/* CTA */}


        <MagneticButton
          href="#contact"
          className="
group
relative
overflow-hidden
rounded-full
bg-gradient-to-r
from-green-500
to-emerald-600
px-7
py-3
font-semibold
text-white
shadow-lg
shadow-green-500/20
transition-all
duration-500
hover:scale-105
hover:shadow-green-500/40
"
        >
          <span className="relative z-10">
            Get Quote →
          </span>

          <span
            className="
absolute
left-[-120%]
top-0
h-full
w-full
bg-white/20
skew-x-12
transition-all
duration-700
group-hover:left-[120%]
"
          />
        </MagneticButton>

        {/* Mobile Icon */}

        <button
          className="
md:hidden
rounded-full
border
border-white/10
bg-white/5
p-3
text-white
backdrop-blur-xl
"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="
md:hidden
fixed
left-5
right-5
top-24
rounded-3xl
border
border-white/10
bg-black/90
backdrop-blur-3xl
p-6
"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="
block
rounded-xl
px-5
py-4
text-lg
text-gray-300
transition
hover:bg-green-500/15
hover:text-green-400
"
            >
              {item.title}
            </a>
          ))}

          <MagneticButton
            href="#contact"
            className="mt-6 w-full justify-center bg-green-500 text-black"
          >
            Get Quote
          </MagneticButton>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;