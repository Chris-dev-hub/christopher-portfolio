"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Briefcase,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const skillIconMap = {
  code: Code2,
  palette: Palette,
  shield: ShieldCheck,
};

export function ExperienceAndSkills() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience & Skills"
          title="A timeline of building, designing & securing."
          subtitle="Combining technical execution, creative direction, and IT assurance—backed by a versatile modern toolkit."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column — Scroll-Drawn Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-7">
            {/* Base track line */}
            <div
              className="absolute top-2 bottom-2 left-5 w-px bg-white/10"
              aria-hidden="true"
            />
            {/* Illuminated scroll-drawn line */}
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute top-2 bottom-2 left-5 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {portfolioData.experience.map((item, idx) => {
                const IsEdu = item.type === "education";
                return (
                  <Reveal key={item.id} delay={idx * 0.1}>
                    <div className="relative pl-14">
                      {/* Milestone Node */}
                      <div
                        className={`absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-md ${
                          IsEdu
                            ? "border-indigo-400/40 bg-indigo-500/15 text-indigo-300"
                            : "border-cyan-400/40 bg-cyan-500/15 text-cyan-300"
                        }`}
                      >
                        {IsEdu ? (
                          <GraduationCap className="h-5 w-5" />
                        ) : (
                          <Briefcase className="h-5 w-5" />
                        )}
                      </div>

                      <SpotlightCard className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-cyan-300">
                            {item.period}
                          </span>
                          <span className="font-mono text-xs text-zinc-500">
                            {item.location}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-bold text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-zinc-400">
                          {item.organization}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                          {item.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </SpotlightCard>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Column — Grouped Skills + Resume Download */}
          <div className="space-y-6 lg:col-span-5">
            {portfolioData.skillGroups.map((group, gIdx) => {
              const Icon = skillIconMap[group.icon];
              return (
                <Reveal key={group.category} delay={gIdx * 0.08}>
                  <SpotlightCard className="p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-base font-bold text-white">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.03 }}
                          className="cursor-default rounded-xl border border-white/10 bg-zinc-950/70 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}

            {/* Resume Download Callout */}
            <Reveal delay={0.25}>
              <SpotlightCard
                spotlightColor="rgba(99, 102, 241, 0.25)"
                className="border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-zinc-900/70 to-indigo-500/10 p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Curriculum Vitae / Resume
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      Download a concise overview of my web development,
                      design, and cybersecurity experience.
                    </p>
                  </div>
                </div>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={portfolioData.profile.resumePath}
                  download
                  className="btn-shimmer relative mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(6,182,212,0.3)]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </motion.a>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
