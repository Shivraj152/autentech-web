'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Bot, Film, Cpu } from 'lucide-react';

const STACK_CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code2,
    accent: 'text-[#3B82F6]',
    items: ['React', 'Next.js', 'Tailwind', 'TypeScript'],
  },
  {
    title: 'Backend',
    icon: Server,
    accent: 'text-[#06B6D4]',
    items: ['Node.js', 'Express', 'Python'],
  },
  {
    title: 'AI & Agents',
    icon: Bot,
    accent: 'text-[#3B82F6]',
    items: ['OpenAI', 'LangChain', 'Vector Databases'],
  },
  {
    title: 'Creative Suite',
    icon: Film,
    accent: 'text-[#06B6D4]',
    items: ['Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'Canva'],
  },
];

export default function TechStackRow() {
  return (
    <section
      id="tech-stack"
      className="relative py-20 px-6 max-w-7xl mx-auto z-10 scroll-mt-20"
    >
      <div className="flex flex-col items-center text-center gap-3 mb-12 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs font-mono font-semibold text-[#3B82F6] uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5" />
          <span>Technology &amp; Creative Stack</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink">
          Modern Tools Behind Every Launch
        </h2>
        <p className="text-sm text-ink-soft">
          Production-proven frameworks for full-stack software, autonomous AI, and studio-grade media.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STACK_CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-6 rounded-3xl glass-panel border border-hair hover:border-signal/45 bg-bg-2/75 flex flex-col gap-4 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-bg border border-hair ${cat.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-ink">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {cat.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-bg border border-hair hover:border-cyan/50 text-xs font-mono text-ink-soft hover:text-ink transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
