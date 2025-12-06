"use client";

import { motion } from "framer-motion";

type Tech = {
  id: string;
  name: string;
  short: string; // used inside the circle as the 'icon'
  colorFrom?: string; // gradient start
  colorTo?: string; // gradient end
  desc?: string;
};

const techs: Tech[] = [
  { id: "html", name: "HTML5", short: "HTML", colorFrom: "from-orange-500", colorTo: "to-orange-400", desc: "Markup for web structure" },
  { id: "css", name: "CSS3", short: "CSS", colorFrom: "from-blue-600", colorTo: "to-blue-500", desc: "Styling & layouts" },
  { id: "js", name: "JavaScript", short: "JS", colorFrom: "from-yellow-400", colorTo: "to-amber-400", desc: "Interactive web behavior" },
  { id: "tw", name: "Tailwind CSS", short: "TW", colorFrom: "from-sky-500", colorTo: "to-indigo-500", desc: "Utility-first styling" },
  { id: "react", name: "React", short: "⚛", colorFrom: "from-cyan-400", colorTo: "to-blue-500", desc: "UI library for apps" },
  { id: "ts", name: "TypeScript", short: "TS", colorFrom: "from-blue-700", colorTo: "to-indigo-700", desc: "Typed JavaScript" },
  { id: "node", name: "Node.js", short: "Node", colorFrom: "from-green-600", colorTo: "to-teal-500", desc: "Server-side JS runtime" },
  { id: "express", name: "Express.js", short: "Ex", colorFrom: "from-gray-700", colorTo: "to-gray-500", desc: "Lightweight Node server" },
  { id: "next", name: "Next.js", short: "Next", colorFrom: "from-black", colorTo: "to-gray-700", desc: "React framework for web" },
  { id: "vb", name: "Visual Basic", short: "VB", colorFrom: "from-violet-600", colorTo: "to-indigo-600", desc: "Classic application dev" },
  { id: "c", name: "C Language", short: "C", colorFrom: "from-rose-500", colorTo: "to-pink-500", desc: "Low-level systems language" },
  { id: "php", name: "PHP", short: "PHP", colorFrom: "from-purple-500", colorTo: "to-violet-500", desc: "Server-side scripting" },
  { id: "framer", name: "Framer Motion", short: "Fm", colorFrom: "from-fuchsia-500", colorTo: "to-pink-500", desc: "Animation for React" },
  { id: "figma", name: "Figma", short: "Figma", colorFrom: "from-amber-400", colorTo: "to-pink-400", desc: "UI/UX design & prototyping" },
  { id: "ps", name: "Photoshop", short: "Ps", colorFrom: "from-sky-600", colorTo: "to-indigo-600", desc: "Image editing & compositing" },
  { id: "ai", name: "Illustrator", short: "Ai", colorFrom: "from-orange-400", colorTo: "to-yellow-400", desc: "Vector graphics & logos" },
];

const containerVariant = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.12,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  hover: { scale: 1.04, y: -6, transition: { type: "spring", stiffness: 300, damping: 18 } },
};

export default function TechnologiesSection(): JSX.Element {
  return (
    <section id="technologies" className="py-24 px-6 bg-[#0f0f14] text-white">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial="hidden" animate="show" variants={containerVariant} className="text-center mb-10">
          <motion.h2
            variants={cardVariant}
            className="text-4xl md:text-5xl font-bold"
            aria-label="Technologies we use"
          >
            Technologies & Tools
          </motion.h2>

          <motion.p variants={cardVariant} className="mt-3 text-gray-300 max-w-2xl mx-auto">
            We work with a wide range of technologies — from front-end frameworks to back-end systems and professional design tools. Each skill helps us build better, faster, and more beautiful digital products.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {techs.map((t) => (
            <motion.div
              key={t.id}
              variants={cardVariant}
              whileHover="hover"
              className="relative rounded-2xl p-4 bg-white/4 border border-white/8 backdrop-blur-md overflow-hidden group"
            >
              {/* Icon circle */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.06 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto shadow-md ${t.colorFrom || "from-gray-500"} ${t.colorTo || "to-gray-400"} bg-gradient-to-br`}
                aria-hidden
              >
                <span className="text-lg md:text-xl font-bold text-white select-none">{t.short}</span>
              </motion.div>

              {/* Name */}
              <motion.h4
                initial={{ opacity: 0.85 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.04 }}
                className="text-center text-sm md:text-base font-semibold"
              >
                {t.name}
              </motion.h4>

              {/* Description (appears on hover) */}
              <motion.p
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="text-center text-xs text-gray-300 mt-2 opacity-0 pointer-events-none group-hover:opacity-100"
              >
                {t.desc}
              </motion.p>

              {/* subtle glowing outline */}
              <div className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none"
                   style={{ boxShadow: "0 8px 30px rgba(168,85,247,0.12)" }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}