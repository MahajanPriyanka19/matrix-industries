import { motion } from "framer-motion";

import { fadeUp } from "@/lib/animations";

export default function SectionHeading({
  subtitle,
  title,
  description,
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <p className="uppercase tracking-[5px] text-green-400 font-semibold">
        {subtitle}
      </p>

      <h2 className="mt-5 text-5xl md:text-6xl font-bold">
        {title}
      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-8">
        {description}
      </p>
    </motion.div>
  );
}