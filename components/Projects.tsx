'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, ChevronRight } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: "p-analyticsdash",
      title: "Nova Analytics — Enterprise Dashboard",
      role: "Lead Product Designer",
      year: 2024,
      tags: ["Dashboard", "Data Viz", "Design System"],
      summary: "Reimagined complex analytics into modular, glanceable cards with custom charts and guided insights.",
      highlights: [
        "Reduced onboarding time by 30% via contextual walkthroughs",
        "Built a component library (Figma + Storybook) used by 10+ teams",
        "Implemented accessible color palettes and keyboard nav"
      ],
      demo_url: "https://prototype.jmuthukumar.design/nova-analytics",
      thumbnail: "/images/projects/nova-analytics-thumb.png",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      id: "p-mobilewallet",
      title: "Flux Wallet — Mobile Finance App",
      role: "Senior UI/UX Designer",
      year: 2023,
      tags: ["Mobile", "Fintech", "Motion Design"],
      summary: "Designed a secure, delightful mobile wallet with emphasis on microcopy and motion to build trust.",
      highlights: [
        "Micro-animations to confirm transactions (Lottie)",
        "A/B tested onboarding flows; improved activation by 18%",
        "High contrast mode and large-type support"
      ],
      demo_url: "https://prototype.jmuthukumar.design/flux-wallet",
      thumbnail: "/images/projects/flux-wallet-thumb.png",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      id: "p-ecom",
      title: "Pulse Commerce — E-commerce Experience",
      role: "Product Designer",
      year: 2022,
      tags: ["E-commerce", "Checkout", "Conversion"],
      summary: "Optimized checkout UX and product discovery to increase conversion and average order value.",
      highlights: [
        "Streamlined checkout to 3 steps; reduced cart abandonment by 22%",
        "Personalized product recommendations via progressive disclosure",
        "Design tokens created for fast theming across brands"
      ],
      demo_url: "https://prototype.jmuthukumar.design/pulse-commerce",
      thumbnail: "/images/projects/pulse-commerce-thumb.png",
      gradient: "from-teal-500/20 to-green-500/20"
    }
  ];

  return (
    <section id="projects" className="py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-purple-600 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 text-lg">
            A selection of my recent work in product design
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              onHoverStart={() => setHoveredProject(index)}
              onHoverEnd={() => setHoveredProject(null)}
              className="group"
            >
              <motion.div
                whileHover={{ 
                  scale: 1.02,
                  rotateX: 2,
                  rotateY: hoveredProject === index ? 3 : 0,
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-teal-400/50 transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <span>{project.role}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-3xl font-bold text-white group-hover:text-teal-400 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="space-y-3">
                      {project.highlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.2 + idx * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <ChevronRight className="w-5 h-5 text-teal-400 flex-shrink-0 mt-1" />
                          <span className="text-gray-400">{highlight}</span>
                        </motion.div>
                      ))}
                    </div>

                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-purple-600 rounded-full text-white font-semibold hover:scale-105 transition-transform"
                    >
                      View Prototype
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="relative">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl blur-2xl opacity-50`}
                      animate={{
                        scale: hoveredProject === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10">
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                      <div className="relative z-10 text-center p-8">
                        <div className="text-6xl font-bold text-white/20 mb-2">
                          {project.year}
                        </div>
                        <div className="text-white font-semibold">
                          {project.title.split('—')[0]}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Want to see more case studies and detailed process documentation?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            Get in Touch
            <ChevronRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
