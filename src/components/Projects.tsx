"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Sparkles } from "lucide-react";
import { portfolioData, type ProjectCategory } from "@/data/portfolio";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const categories: ProjectCategory[] = ["All", "Web Dev", "Design", "Security"];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Selected projects across code, design & security."
            subtitle="Filter by discipline to explore tailored work. Every project entry lives in src/data/portfolio.ts so you can swap in screenshots and live links anytime."
          />

          {/* Interactive Shared-Element Filter Tabs */}
          <Reveal className="mb-12">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-white/10 bg-zinc-900/70 p-1.5 backdrop-blur-xl"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectTab"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/85 to-indigo-500/85 shadow-[0_0_20px_rgba(6,182,212,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Animated Project Grid */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
              >
                <SpotlightCard className="flex h-full flex-col">
                  {/* Visual Preview Banner */}
                  <div
                    className={`relative h-44 overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.gradient} p-5`}
                  >
                    <div className="bg-tech-grid absolute inset-0 opacity-40 transition-transform duration-500 group-hover:scale-105" />

                    {/* Top badges */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-zinc-950/60 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200 backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-zinc-200/80">
                        {project.year}
                      </span>
                    </div>

                    {/* Decorative glass accent preview */}
                    <div className="relative z-10 mt-7 rounded-xl border border-white/15 bg-zinc-950/55 px-3.5 py-2.5 backdrop-blur-md transition-transform duration-300 group-hover:translate-y-[-2px]">
                      <div className="flex items-center gap-2 text-xs text-zinc-200">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                        <span className="truncate font-mono text-[11px]">
                          {project.impact}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-cyan-200">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="mt-6 flex items-center gap-4 border-t border-white/8 pt-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
