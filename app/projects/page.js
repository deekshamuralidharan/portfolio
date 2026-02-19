"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Projects() {
  // Placeholder projects - replace with your actual projects
  const projects = [
    {
      id: 1,
      title: "ML-Powered Vulnerability Scanner",
      description: "A machine learning–based tool that analyzes system and network data to detect potential security vulnerabilities and identify possible threats in real time.",
      tech: "Python, Machine Learning, Security",
      link: "#",
      image: "🔒",
    },
    {
      id: 2,
      title: "Fitness Chatbot",
      description: "An interactive chatbot that provides personalized workout suggestions, fitness tips, and basic health guidance based on user inputs.",
      tech: "Python, NLP, Chatbot",
      link: "#",
      image: "💪",
    },
    {
      id: 3,
      title: "DBMS Movie Review System",
      description: "A database-driven application that allows users to add, view, and manage movie reviews while efficiently storing and organizing data.",
      tech: "DBMS, SQL, Database Design",
      link: "#",
      image: "🎬",
    },
  ];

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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black py-20"
    >
      <div className="max-w-6xl mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            My Projects
          </h1>
          <p className="text-neutral-400 mt-4 text-lg">Showcasing my latest work and achievements</p>
          <div className="mt-2 h-1 w-20 bg-white/30 rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.a
              key={project.id}
              href={project.link}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-neutral-900/70 backdrop-blur border border-white/10 rounded-2xl p-8 h-full hover:border-white/30 transition-all overflow-hidden relative shadow-lg"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/5 group-hover:to-white/5 transition-all rounded-2xl" />

                {/* Icon removed for minimal look */}

                {/* Content */}
                <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-black transition-colors">
                  {project.title}
                </h2>

                <p className="text-neutral-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.split(", ").map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/10 text-white text-xs rounded-full border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Link removed for minimal look */}
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-neutral-400 mb-6">Want to work together or need more information?</p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-black font-semibold rounded-2xl shadow hover:bg-neutral-100 transition-all border border-neutral-300"
            >
              Get In Touch
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
