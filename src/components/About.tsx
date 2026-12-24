"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Code2, Palette, ShieldCheck } from "lucide-react";
import { portfolioData, type PillarItem } from "@/data/portfolio";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const iconMap = {
  code: Code2,
  palette: Palette,
  shield: ShieldCheck,
};

const iconStyleMap: Record<PillarItem["icon"], string> = {
  code: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300",
  palette: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
  shield: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
};

export function About() {
  const { profile, pillars } = portfolioData;

  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About & Capabilities"
          title="Where design craft meets modern engineering and security."
          subtitle={profile.aboutBio}
        />

        {/* Quick Stats Strip */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {profile.stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.08}>
              <div className="rounded-2xl border border-white/10 bg-zinc-900/45 px-6 py-5 backdrop-blur-md">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </p>
                <p className="mt-1 font-mono text-xs tracking-wide text-zinc-400 uppercase">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3 Interactive Spotlight Pillar Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon];
            return (
              <Reveal key={pillar.id} delay={idx * 0.1}>
                <SpotlightCard
                  spotlightColor={pillar.accent}
                  className="h-full p-6 sm:p-7"
                >
                  <motion.div
                    whileHover={{ rotate: -4, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${iconStyleMap[pillar.icon]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-cyan-300/80">
                    {pillar.tagline}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/8 pt-5">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-xs text-zinc-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/80" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
