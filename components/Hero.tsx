'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [currentProject, setCurrentProject] = useState(0);
  const projects = [
    'Nova Analytics Dashboard',
    'Flux Wallet Mobile App',
    'Pulse Commerce Platform'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <p className="text-teal-400 text-lg font-mono">
                Vanakkam — naan J.Muthukumar
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Designing intuitive, beautiful interfaces
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed">
                UI/UX Designer focused on product clarity, motion-driven interactions, and accessibility.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-teal-500 to-purple-600 rounded-full text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Work
                  <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </span>
              </a>
              <a
                href="/files/JMuthukumar_Resume.pdf"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 pt-4"
            >
              <a
                href="https://www.linkedin.com/in/jmuthukumar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-400 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:jmuthukumar@example.com"
                className="text-gray-400 hover:text-teal-400 transition-colors"
              >
                Email
              </a>
              <a
                href="tel:+91-XXXXXXXXXX"
                className="text-gray-400 hover:text-teal-400 transition-colors"
              >
                Phone
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-purple-600/20 rounded-3xl blur-3xl"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
                whileHover={{ 
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.02
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                      {currentProject + 1} / {projects.length}
                    </div>
                  </div>

                  <motion.div
                    key={currentProject}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="aspect-video bg-gradient-to-br from-teal-500/30 to-purple-600/30 rounded-xl flex items-center justify-center">
                      <p className="text-white text-2xl font-bold text-center px-4">
                        {projects[currentProject]}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="h-3 bg-white/10 rounded-full w-full" />
                      <div className="h-3 bg-white/10 rounded-full w-3/4" />
                      <div className="h-3 bg-white/10 rounded-full w-1/2" />
                    </div>
                  </motion.div>

                  <div className="flex gap-2">
                    {projects.map((_, index) => (
                      <motion.div
                        key={index}
                        className={`h-1 rounded-full flex-1 ${
                          index === currentProject
                            ? 'bg-teal-400'
                            : 'bg-white/20'
                        }`}
                        animate={{
                          scale: index === currentProject ? 1.2 : 1,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
