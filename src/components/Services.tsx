"use client";

import { motion } from "framer-motion";
import {
  Code,
  Globe,
  Palette,
  PenTool,
  MonitorSmartphone,
  Layers,
  Brush,
  Megaphone,
} from "lucide-react";

// Animation preset
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});

// All service cards
const services = [
  {
    icon: <Globe size={40} />,
    title: "Static Websites",
    description:
      "Beautiful, fast-loading static websites for small businesses, schools, restaurants, and portfolios.",
  },
  {
    icon: <Code size={40} />,
    title: "Dynamic Websites",
    description:
      "Fully dynamic and database-powered websites including hospital, college, e-commerce, and custom portals.",
  },
  {
    icon: <MonitorSmartphone size={40} />,
    title: "Landing Pages",
    description:
      "High-converting landing pages for products, campaigns, and startups with premium UI/UX.",
  },
  {
    icon: <Layers size={40} />,
    title: "E-Commerce Solutions",
    description:
      "Online stores with payment systems, admin dashboards, product control, and secure user accounts.",
  },
  {
    icon: <Brush size={40} />,
    title: "Graphic Design",
    description:
      "Logos, posters, 3-fold brochures, business cards, YouTube thumbnails, and product mockups.",
  },
  {
    icon: <PenTool size={40} />,
    title: "UI/UX Design",
    description:
      "Web & mobile app UI/UX designs with modern layouts, prototyping, and beautiful user experience.",
  },
  {
    icon: <Palette size={40} />,
    title: "Brand Identity",
    description:
      "Complete branding solutions: color palette, typography, logo design, and visual identity creation.",
  },
  {
    icon: <Megaphone size={40} />,
    title: "Digital Marketing",
    description:
      "Social media handling, ad campaigns, content design, and full digital growth strategies.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 px-6 bg-[#0f0f14] text-white relative overflow-hidden"
    >
      {/* Glow Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-gradient-to-br from-purple-700/20 via-fuchsia-600/10 to-blue-600/20 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <motion.h2
          {...fadeUp(0)}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          Our <span className="text-purple-400">Services</span>
        </motion.h2>

        <motion.p
          {...fadeUp(0.3)}
          className="text-gray-300 mt-3 max-w-2xl mx-auto"
        >
          We provide powerful digital solutions to help businesses grow with
          modern technology, creative design, and professional branding.
        </motion.p>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-14">
          {services.map((service, i) => (
            <motion.div
              key={i}
              {...fadeUp(i * 0.15)}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 0 30px rgba(168, 85, 247, 0.35)",
              }}
              className="p-7 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-purple-500 transition relative group"
            >
              {/* Icon */}
              <motion.div
                className="text-purple-400 mb-5 flex justify-center"
                whileHover={{ rotate: 10 }}
              >
                {service.icon}
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xl font-semibold mb-3"
              >
                {service.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-300 text-sm leading-relaxed"
              >
                {service.description}
              </motion.p>

              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-purple-500/10 opacity-0 group-hover:opacity-20 transition" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}