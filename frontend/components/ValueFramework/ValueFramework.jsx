"use client";

import { motion } from "framer-motion";
import {
  Search,
  PencilRuler,
  Rocket,
} from "lucide-react";

const steps = [
  {
    title: "Discover",
    subtitle: "Understand",
    description:
      "We analyse your business goals, challenges and requirements before starting every project.",
    icon: Search,
    number: "01",
  },
  {
    title: "Design",
    subtitle: "Engineer",
    description:
      "Our experts create innovative and scalable engineering solutions tailored to your needs.",
    icon: PencilRuler,
    number: "02",
  },
  {
    title: "Deliver",
    subtitle: "Execute",
    description:
      "We deliver with precision, quality and long-term support to ensure lasting success.",
    icon: Rocket,
    number: "03",
  },
];

export default function ValueFramework() {
  return (
   <section
  id="framework"
  className="relative overflow-hidden bg-[#050505] py-28"
>
  {/* Background Grid */}
  <div
    className="absolute inset-0 opacity-30"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
      `,
      backgroundSize: "50px 50px",
    }}
  />

  {/* Green Glow */}
  <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/10 blur-[180px]" />

  <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <p className="uppercase tracking-[6px] text-green-400 font-semibold">
            VALUE FRAMEWORK
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Our Process
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Every successful project follows a structured process that
            transforms ideas into measurable business outcomes.
          </p>
        </motion.div>

        {/* Desktop */}

        <div className="relative hidden lg:block">

          {/* Animated Line */}

          <div className="absolute left-[12%] right-[12%] top-14 h-[2px] bg-zinc-800">

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.4 }}
              viewport={{ once: true }}
              className="h-full bg-green-500"
            />

          </div>

          <div className="grid grid-cols-3 gap-10">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.div
                  key={step.title}
                  initial={{
                    opacity: 0,
                    y: 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.6,
                  }}
                  className="relative text-center group"
                >

                  {/* Giant Number */}

                  <div className="absolute left-1/2 -top-20 -translate-x-1/2 text-[140px] font-black text-white/[0.03] pointer-events-none select-none">
                    {step.number}
                  </div>

                  {/* Icon */}

                  <motion.div
                    animate={{
                      y: [0, -6, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                    whileHover={{
                      scale: 1.15,
                      rotate: 8,
                    }}
                    className="relative z-10 mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-md"
                  >
                    <Icon
                      size={42}
                      className="text-green-400"
                    />
                  </motion.div>

                  {/* Dot */}

                  <div className="mx-auto mt-4 h-5 w-5 rounded-full border-4 border-[#050505] bg-green-500 shadow-[0_0_20px_#22c55e]" />

                  {/* Content */}

                  <h3 className="mt-10 text-3xl font-bold text-white group-hover:text-green-400 transition">
                    {step.title}
                  </h3>

                  <p className="mt-2 uppercase tracking-[3px] text-sm text-green-400">
                    {step.subtitle}
                  </p>

                  <p className="mx-auto mt-6 max-w-xs leading-8 text-gray-400">
                    {step.description}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

        {/* Mobile */}

        <div className="space-y-14 lg:hidden">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (

              <motion.div
                key={step.title}
                initial={{
                  opacity: 0,
                  x: -30,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                }}
                className="relative border-l border-green-500/30 pl-8"
              >

                <div className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-green-500" />

                <Icon
                  className="mb-4 text-green-400"
                  size={36}
                />

                <h3 className="text-2xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-400">
                  {step.description}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}