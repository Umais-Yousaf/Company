"use client";

import { motion, Transition } from "framer-motion";

// Reusable animation presets
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay } as Transition, // ✅ Type-safe
});

const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.7 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const } as Transition, // ✅ Type-safe
});

export default function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center px-6 py-20 sm:py-28 bg-[#0f0f14] overflow-hidden"
    >
      {/* Animated Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1.2 } as Transition}
        className="absolute inset-0 bg-gradient-to-br from-purple-700/30 via-fuchsia-600/20 to-blue-600/30 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl sm:max-w-3xl">
        {/* Logo Wrapper */}
        <motion.div
          initial={scaleIn(0).initial}
          animate={scaleIn(0).animate}
          transition={scaleIn(0).transition}
          className="mb-6 flex justify-center"
        >
          <motion.div
            initial={{ rotate: -15, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 } as Transition}
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center shadow-xl shadow-purple-700/30"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 } as Transition}
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white"
            >
              NG
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h1
          {...fadeUp(0.4)}
          className="text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight"
        >
          Welcome to <span className="text-purple-400">NextGen Web</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fadeUp(0.7)}
          className="mt-4 text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed px-2 sm:px-0"
        >
          We build modern, powerful, and visually stunning web experiences for
          businesses looking to stand out. From UI/UX design to full-stack
          development — we bring ideas to life with creativity and innovation.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeUp(1.0)}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center"
        >
          <motion.a
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            href="#services"
            className="px-6 sm:px-8 py-3 bg-purple-600 text-white rounded-xl shadow-lg shadow-purple-600/40 hover:bg-purple-700 transition text-center"
          >
            Explore Services
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/923350016759"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 sm:px-8 py-3 border border-white/30 text-white rounded-xl hover:bg-white/10 text-center transition"
          >
            Contact Us
          </motion.a>
        </motion.div>

        {/* Bottom Floating Glow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.3, y: 0 }}
          transition={{ duration: 1.4, delay: 1.2 } as Transition}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-80 md:w-96 h-24 sm:h-28 md:h-32 bg-purple-700/30 blur-3xl rounded-full"
        />
      </div>
    </section>
  );
}