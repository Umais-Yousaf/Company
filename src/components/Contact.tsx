"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaGithub, FaInstagram, FaTiktok, FaFacebook } from "react-icons/fa";
import { useState } from "react";

const teamMembers = [
  { name: "Umais Yousaf", whatsapp: "+923350016759" },
  { name: "Akbar Qureshi", whatsapp: "+923068868886" },
  { name: "Awais Yousaf", whatsapp: "+923336772067" },
  { name: "Sarmad Ali", whatsapp: "+923335299449" },
];

const socials = [
  { name: "GitHub (Me)", link: "https://github.com/Umais-Yousaf", icon: <FaGithub />, color: "bg-gray-800/30 hover:bg-gray-800/70" },
  { name: "GitHub (Developer2)", link: "https://github.com/hassan-qureshii", icon: <FaGithub />, color: "bg-gray-800/30 hover:bg-gray-800/70" },
  { name: "Instagram", link: "https://www.instagram.com/nex_tgenweb", icon: <FaInstagram />, color: "bg-pink-500/30 hover:bg-pink-500/50" },
  { name: "TikTok", link: "https://www.tiktok.com/@nextgen3090", icon: <FaTiktok />, color: "bg-black/30 hover:bg-black/50" },
  { name: "Facebook", link: "https://facebook.com/nextgenweb", icon: <FaFacebook />, color: "bg-blue-600/30 hover:bg-blue-600/50" },
];

export default function Contact() {
  const [status, setStatus] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) setStatus("Message sent successfully!");
      else setStatus(result.error || "Failed to send message.");

      form.reset();
    } catch (err) {
      setStatus("Failed to send message.");
    }
  };

  return (
    <section id="contact" className="py-28 px-6 bg-[#0f0f14] text-white">
      <motion.div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Left side: Team + Socials */}
        <motion.div className="flex flex-col gap-8">
          <motion.h2
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-bold"
          >
            Contact us <span className="text-purple-400">With Our Team</span>
          </motion.h2>
          <motion.p
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-gray-300"
          >
            Connect via WhatsApp or follow us on social media.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-6 mt-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center justify-between hover:scale-105 transition transform"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/50 flex items-center justify-center text-white font-bold text-lg">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <span className="font-medium">{member.name}</span>
                </div>
                <a
                  href={`https://wa.me/${member.whatsapp.replace(/\+/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-500 text-2xl transition"
                >
                  <FaWhatsapp />
                </a>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-6">
            {socials.map((social, i) => (
              <motion.a
                key={i}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 flex items-center justify-center rounded-full text-white ${social.color} transition transform hover:scale-110`}
                whileHover={{ scale: 1.1 }}
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right side: Contact Form */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/10"
        >
          <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>
          {status && <p className="text-green-400 mb-4">{status}</p>}
          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            ></textarea>
            <button
              type="submit"
              className="mt-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl text-white font-medium transition"
            >
              Send Message
            </button>
          </motion.form>
        </motion.div>
      </motion.div>
    </section>
  );
}
