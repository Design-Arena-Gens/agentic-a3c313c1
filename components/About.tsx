'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, Users, Lightbulb, Palette, Rocket } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    "Led end-to-end redesign for an analytics dashboard used by 50k+ users.",
    "Worked closely with engineers to ship accessible components (WCAG AA).",
    "Prototyped micro-interactions with Lottie and Framer."
  ];

  const process = [
    {
      icon: Users,
      title: "Discover",
      description: "User interviews & data analysis"
    },
    {
      icon: Lightbulb,
      title: "Define",
      description: "User journeys & information architecture"
    },
    {
      icon: Palette,
      title: "Design",
      description: "Wireframes, high-fidelity UI, prototyping"
    },
    {
      icon: Rocket,
      title: "Deliver",
      description: "Design system, developer handoff, QA"
    }
  ];

  return (
    <section id="about" className="py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300">
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                7+ years designing consumer & enterprise products. I combine user research, interaction design, and pixel-perfect UI to build experiences that scale.
              </p>
              
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                    <p className="text-gray-400">{highlight}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">My Process</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {process.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: 5,
                    }}
                    className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-teal-400/50 transition-all duration-300 group"
                  >
                    <div className="bg-gradient-to-br from-teal-500/20 to-purple-600/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-teal-400" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-br from-teal-500/10 to-purple-600/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center"
        >
          <p className="text-gray-400 italic">
            &quot;Design is not just what it looks like and feels like. Design is how it works.&quot;
          </p>
          <p className="text-teal-400 mt-2">— Steve Jobs</p>
        </motion.div>
      </div>
    </section>
  );
}
