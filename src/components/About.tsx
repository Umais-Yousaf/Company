"use client";

import { motion } from "framer-motion";

const services = [
  "Website Development",
  "UI/UX Design",
  "Graphics Design",
  "Software Development",
  "Social Media Handling",
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full overflow-hidden py-24 bg-gradient-to-b from-black via-gray-900 to-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center mb-4 break-words"
        >
          About <span className="text-purple-400">Nextgen Web</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-lg sm:text-xl text-gray-300 max-w-full sm:max-w-2xl mx-auto break-words"
        >
          We build modern, fast, and visually stunning digital experiences to help
          brands grow and stand out in today’s competitive world.
        </motion.p>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-16">
          {/* Left Side: Company Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold">Who We Are</h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Nextgen Web is a creative and innovative technology company dedicated to
              designing high-quality digital solutions. We combine creativity,
              strategy, and modern technology to turn ideas into powerful digital
              products. Our team works with full commitment to deliver outstanding
              user experiences, strong branding design, and powerful web & software
              systems.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              From websites to complete digital transformation — we help businesses
              grow with smart, modern, and effective digital solutions.
            </p>
          </motion.div>

          {/* Right Side: Services Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition w-full"
              >
                <h4 className="text-lg sm:text-xl font-medium">{service}</h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}