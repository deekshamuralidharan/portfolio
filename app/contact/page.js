"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  // Form is now static, no state or submit logic

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const contactMethods = [
    {
      icon: "✉️",
      label: "Email",
      value: "deeksham029@gmail.com",
      link: "mailto:deeksham029@gmail.com",
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "linkedin.com/in/Deekshamuralidharan",
      link: "https://www.linkedin.com/in/Deekshamuralidharan",
    },
    {
      icon: "💻",
      label: "GitHub",
      value: "github.com/deekshamuralidharan",
      link: "https://github.com/deekshamuralidharan",
    },
    
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black py-20"
    >
      <div className="max-w-4xl mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Get In Touch
          </h1>
          <p className="text-neutral-400 mt-4 text-lg">Let's discuss your next project or collaboration</p>
          <div className="mt-2 h-1 w-20 bg-white/30 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-2xl font-bold text-slate-100 mb-8">Contact Information</h2>
            
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.link}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  className="block py-2 group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div>
                    <p className="text-neutral-400 text-sm uppercase tracking-wider">{method.label}</p>
                    <a
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-semibold group-hover:text-neutral-100 transition-colors inline-block"
                    >
                      {method.value}
                    </a>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-12"
            >
              <h3 className="text-lg font-bold text-slate-100 mb-4">Follow Me</h3>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ y: -3 }}
                  href="https://github.com/deekshamuralidharan"
                  className="w-12 h-12 bg-neutral-900/70 border border-white/10 rounded-lg flex items-center justify-center hover:border-white/30 transition-all"
                >
                  <svg className="w-6 h-6 text-neutral-400 hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </motion.a>
                <motion.a
                  whileHover={{ y: -3 }}
                  href="https://www.linkedin.com/in/Deekshamuralidharan"
                  className="w-12 h-12 bg-neutral-900/70 border border-white/10 rounded-lg flex items-center justify-center hover:border-white/30 transition-all"
                >
                  <svg className="w-6 h-6 text-neutral-400 hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.469v6.766z" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
