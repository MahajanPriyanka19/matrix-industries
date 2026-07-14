"use client";

//import { motion } from "framer-motion";
import CountUp from "react-countup";


import { fadeUp } from "@/lib/animations";
import ParticleBackground from "./ParticlesBackground";
import MagneticButton from "../Common/MagneticButton";
import { motion, useMotionValue, useSpring } from "framer-motion";export default function Hero() {
  const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);

const x = useSpring(mouseX, {
  stiffness: 40,
  damping: 20,
});

const y = useSpring(mouseY, {
  stiffness: 40,
  damping: 20,
});

const handleMouseMove = (e) => {
  const { innerWidth, innerHeight } = window;

  const xPos = (e.clientX - innerWidth / 2) / 40;
  const yPos = (e.clientY - innerHeight / 2) / 40;

  mouseX.set(xPos);
  mouseY.set(yPos);
};
  return (
    <section
  id="hero"
  onMouseMove={handleMouseMove}
  className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 "
>
      {/* Background */}

      <ParticleBackground />

      

      <motion.div
  style={{
    x,
    y,
    backgroundImage: "url('/images/hero-bg.jpg')",
  }}
  className="absolute inset-0 bg-cover bg-center scale-110"
/>

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/75"></div>

      {/* Glow */}

      <div className="absolute h-[500px] w-[500px] rounded-full bg-green-500/20 blur-[160px]" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-6xl text-center px-6"
      >
        <p className="uppercase tracking-[6px] text-green-400 mb-8">
          ENGINEERING • INNOVATION • EXCELLENCE
        </p>

        <h1 className="text-6xl md:text-8xl font-black leading-tight">
          Building The
          <br />
          Future Of
          <span className="text-green-400"> Industry</span>
        </h1>

        <p className="text-gray-300 text-lg max-w-3xl mx-auto mt-8 leading-8">
          We help organizations solve complex engineering,
          manufacturing and industrial challenges through
          innovation, technology and strategic execution.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-12">

          <MagneticButton
            href="#contact"
            className="bg-green-500 text-black hover:bg-green-400"
          >
            Get Started
          </MagneticButton>

          <MagneticButton
            href="#services"
            className="border border-white text-white hover:bg-white hover:text-black"
          >
            Explore Services
          </MagneticButton>

        </div>

        {/* Stats */}

        <div className="grid grid-cols-3 gap-8 mt-24">

          <div>

            <h3 className="text-5xl font-bold text-green-400">
              <CountUp
                end={25}
                duration={3}
              />
              +
            </h3>

            <p className="text-gray-400 mt-2">
              Years Experience
            </p>

          </div>

          <div>

            <h3 className="text-5xl font-bold text-green-400">
              <CountUp
                end={500}
                duration={3}
              />
              +
            </h3>

            <p className="text-gray-400 mt-2">
              Projects Delivered
            </p>

          </div>

          <div>

            <h3 className="text-5xl font-bold text-green-400">
              <CountUp
                end={80}
                duration={3}
              />
              +
            </h3>

            <p className="text-gray-400 mt-2">
              Global Clients
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
}