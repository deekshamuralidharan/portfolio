"use client";

import { motion } from "framer-motion";

export default function About() {
  const skills = [
    { category: "Languages", items: ["Java", "C", "C++", "Python"] },
    { category: "Specializations", items: ["DBMS", "Data Structures", "Algorithms", "Web Development"] },
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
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
      <div className="max-w-4xl mx-auto px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            About Me
          </h1>
          <div className="mt-2 h-1 w-20 bg-white/30 rounded-full" />
        </motion.div>

        {/* Bio Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 mb-16"
        >
        <motion.p
          variants={itemVariants}
          className="text-slate-300 text-lg leading-relaxed"
        >
          I build modern web applications and focus on creating smooth and easy-to-use interfaces. 
          With strong foundations in data structures, algorithms, and database management, I approach every 
          project with a problem-solving mindset and commitment to clean code.
        </motion.p>

        <motion.p
            variants={itemVariants}
            className="text-slate-300 text-lg leading-relaxed"
          >
          My expertise spans multiple programming languages including Java, C, C++, and Python, combined with 
          modern web development frameworks. I'm passionate about creating efficient solutions and am always eager 
          to learn new technologies and best practices.
        </motion.p>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-100 mb-8">Technical Skills</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-neutral-900/70 backdrop-blur border border-white/10 rounded-lg p-6"
              >
                <h3 className="text-white font-bold text-lg mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-white/10 text-white text-sm rounded-full border border-white/20 hover:border-white transition-all"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl font-bold text-slate-100 mb-8">Experience</h2>
          
            <motion.div
            variants={itemVariants}
            className="bg-neutral-900/70 backdrop-blur border border-white/10 rounded-lg p-8"
          >
            <p className="text-neutral-400 text-sm uppercase tracking-wider">Education & Growth</p>
            <p className="text-neutral-300 mt-4 leading-relaxed">
              Currently focused on building portfolio projects and continuously improving my full-stack development skills. 
              Actively learning modern web technologies and best practices in software development.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
