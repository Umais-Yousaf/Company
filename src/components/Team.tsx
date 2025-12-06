"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const teamMembers = [
  { name: "Akbar Qureshi", role: "Mern-stake Developer With 3+ Year experience", role2: "CO Founder Of Next-Gen Web", img: "/images/WhatsApp Image 2025-12-05 at 23.01.35_af721bc4.jpg" },
  { name: "Umais Yousaf", role: "Mern-stake Developer With 3+ Year experience", role2: "Manager Of Next-Gen Web", img: "/images/WhatsApp Image 2025-12-05 at 23.01.35_0aea1337.jpg" },
  { name: "Awais Yousaf", role: "Graphics/UI-UX designer", role2: "Designer Of Next-Gen Web", img: "/images/WhatsApp Image 2025-12-05 at 23.01.36_e7ad7c3a.jpg" },
  { name: "Sarmad Ali", role: "Digital Marketer", role2: "Marketer Of Next-Gen Web", img: "/images/WhatsApp Image 2025-12-05 at 23.15.58_76154b5d.jpg" },
];

export default function TeamSection() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % teamMembers.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);

  return (
    <section id="team" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0f0f14] text-white">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Meet Our <span className="text-purple-400">Team</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-3 text-gray-300 max-w-2xl mx-auto"
        >
          Our passionate and talented professionals drive the vision and success of NextGen Web.
        </motion.p>

        {/* Desktop: Show all members */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="w-full bg-white/5 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10 transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full mx-auto object-cover shadow-lg mb-4"
              />
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-gray-400 mt-1">{member.role2}</p>
              <p className="text-gray-300 mt-1 text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Slider */}
        <div className="md:hidden relative mt-12 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center w-full"
            >
              <div className="flex-none w-11/12 max-w-xs bg-white/5 backdrop-blur-md rounded-2xl p-6 text-center border border-white/10 mx-auto">
                <img
                  src={teamMembers[current].img}
                  alt={teamMembers[current].name}
                  className="w-32 h-32 sm:w-36 sm:h-36 rounded-full mx-auto object-cover shadow-lg mb-4"
                />
                <h3 className="text-lg font-semibold">{teamMembers[current].name}</h3>
                <p className="text-gray-300 mt-1 text-sm">{teamMembers[current].role2}</p>
                <p className="text-gray-300 mt-1 text-sm">{teamMembers[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-white bg-purple-500/30 hover:bg-purple-500/50 p-2 rounded-full"
          >
            &#10094;
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-white bg-purple-500/30 hover:bg-purple-500/50 p-2 rounded-full"
          >
            &#10095;
          </button>
        </div>
      </div>
    </section>
  );
}