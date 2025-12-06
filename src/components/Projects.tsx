"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

// Animation preset
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});

// Projects
const projects = [
  {
    title: "IT Institue Website",
    img: "/images/Screenshot 2025-12-05 222407.png",
    link: "https://digital-era-institute.vercel.app/",
  },
  {
    title: "Client Portfolio",
    img: "/images/Screenshot 2025-12-05 222705.png",
    link: "https://amina-gulzar.netlify.app/",
  },
  {
    title: "Insight Hub",
    img: "/images/Screenshot 2025-12-05 223022.png",
    link: "https://insight-hub-snowy.vercel.app/",
  },
  {
    title: "Spotify Clone",
    img: "/images/Screenshot 2025-12-05 223415.png",
    link: "https://spotify-mauve-three.vercel.app/",
  },
  {
    title: "Apple Website",
    img: "/images/Screenshot 2025-12-05 223226.png",
    link: "https://apple-sigma-ten.vercel.app/",
  },
  {
    title: "Gym Website",
    img: "/images/Screenshot 2025-12-05 223549.png",
    link: "https://ab-gym-kappa.vercel.app/",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-[#0f0f14] text-white relative overflow-hidden"
    >
      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-gradient-to-br from-purple-700/25 via-fuchsia-600/15 to-blue-600/25 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.h2
          {...fadeUp(0)}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          Our <span className="text-purple-400">Projects</span>
        </motion.h2>

        <motion.p
          {...fadeUp(0.3)}
          className="text-gray-300 mt-3 max-w-2xl mx-auto"
        >
          A showcase of the websites, applications, and digital solutions we
          have built with creativity, innovation, and modern technologies.
        </motion.p>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <motion.div
                {...fadeUp(index * 0.15)}
                whileHover={{
                  scale: 1.05,
                  rotate: 0.5,
                  boxShadow: "0 0 30px rgba(168, 85, 247, 0.3)",
                }}
                className="group rounded-2xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 hover:border-purple-500 transition relative cursor-pointer"
              >
                {/* Image */}
                <motion.img
                  src={project.img}
                  alt={project.title}
                  initial={{ scale: 1.1 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-52 object-cover"
                />

                {/* Project Info */}
                <div className="p-6 text-left">
                  <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xl font-semibold"
                  >
                    {project.title}
                  </motion.h3>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-2 text-purple-400 mt-3"
                  >
                    View Project <ExternalLink size={18} />
                  </motion.div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-20 transition"></div>
              </motion.div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}