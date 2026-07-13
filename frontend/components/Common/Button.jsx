import { motion } from "framer-motion";

export default function Button({
  children,
  href,
  primary = true,
}) {
  return (
    <motion.a
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      href={href}
      className={`inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
        primary
          ? "bg-green-500 text-black hover:bg-green-400"
          : "border border-white text-white hover:bg-white hover:text-black"
      }`}
    >
      {children}
    </motion.a>
  );
}