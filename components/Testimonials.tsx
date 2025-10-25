'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "A. Rao",
      role: "PM, Nova Analytics",
      quote: "Muthu transformed our dashboard into a product our clients finally love. Clear thinker and great collaborator."
    },
    {
      name: "S. Priya",
      role: "CTO, Flux Wallet",
      quote: "Delivered production-ready designs with excellent developer handoff and attention to accessibility."
    }
  ];

  return (
    <section className="py-32 px-6 bg-slate-900/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What People Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.03,
                rotateY: 3,
              }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-teal-400/50 transition-all duration-300"
            >
              <div className="mb-6">
                <Quote className="w-12 h-12 text-teal-400/50" />
              </div>
              
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                &quot;{testimonial.quote}&quot;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 inline-block">
            <p className="text-gray-300 mb-4">
              Available for exciting projects and collaborations
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span className="px-4 py-2 bg-white/10 rounded-full">Full-time</span>
              <span className="px-4 py-2 bg-white/10 rounded-full">Freelance</span>
              <span className="px-4 py-2 bg-white/10 rounded-full">Contract</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
