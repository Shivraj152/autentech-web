'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from '@/components/ui/SpotlightCard';
import {
  Lightbulb,
  Users,
  Zap,
  HeartHandshake,
  Layers,
  ShieldCheck,
} from 'lucide-react';

const features = [
  {
    title: 'Tailored Solutions',
    desc: 'Every workflow, web application, and campaign is designed around your business process rather than forcing a rigid template.',
    icon: Lightbulb,
    tag: 'Custom Built',
  },
  {
    title: 'Direct Founder Access',
    desc: 'Work directly with the engineers, strategists, and editors building your project from kickoff through launch.',
    icon: Users,
    tag: 'Hands-On Team',
  },
  {
    title: 'Focused Execution',
    desc: 'Structured weekly sprints and transparent deliverables so you always know what is shipped and what comes next.',
    icon: Zap,
    tag: 'Clear Sprints',
  },
  {
    title: 'Transparent Scope',
    desc: 'Written proposals in plain English outlining architecture, timelines, and full ownership of your code and accounts.',
    icon: HeartHandshake,
    tag: 'No Lock-In',
  },
  {
    title: 'Maintainable Systems',
    desc: 'Modular React, Next.js, Python, and AI integrations engineered cleanly so your platform stays fast and easy to extend.',
    icon: Layers,
    tag: 'Clean Stack',
  },
  {
    title: 'Outcome Oriented',
    desc: 'Every product screen, automation hook, and video edit is built for a measurable purpose: saving time or driving enquiries.',
    icon: ShieldCheck,
    tag: 'Practical ROI',
  },
];

export default function WhyLumavane() {
  return (
    <section
      id="why-autentech"
      className="relative py-24 px-6 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14 flex flex-col items-center gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/30 text-xs font-mono font-semibold text-cyan uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
          <span>How We Work</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
          Built with Care, Clarity &amp; Engineering Discipline
        </h2>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
          Software engineering, practical AI, digital marketing, and media production handled cleanly by one small dedicated team.
        </p>
      </div>

      {/* 6 Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
            >
              <SpotlightCard
                className="group h-full p-6 rounded-2xl glass-panel border border-hair hover:border-cyan/45 bg-bg-2/75 flex flex-col gap-3.5 transition-all"
              >
                <div className="flex items-center justify-between relative z-10">
                  <div className="p-2.5 rounded-xl bg-bg border border-hair group-hover:border-signal/50 text-signal transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-cyan bg-cyan/10 border border-cyan/25 px-2.5 py-0.5 rounded-full">
                    {feat.tag}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg text-ink group-hover:text-signal transition-colors relative z-10">
                  {feat.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed relative z-10">
                  {feat.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
