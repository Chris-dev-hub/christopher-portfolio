"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Mail,
  MapPin,
  Palette,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { profile } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [profile.roles.length]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-20 sm:px-6"
    >
      <motion.div
        style={{ opacity: heroOpacity }}
        className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12"
      >
        {/* Left Column — Kinetic Copy */}
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          {/* Live Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span>{profile.availability}</span>
            <span className="hidden items-center gap-1 border-l border-emerald-400/25 pl-2.5 text-emerald-200/80 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[3.9rem]"
          >
            Hi, I&apos;m{" "}
            <span className="animate-gradient-text bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </motion.h1>

          {/* Animated Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-5 flex h-10 items-center gap-3 font-mono text-base text-zinc-300 sm:text-xl"
          >
            <span className="text-cyan-400">&gt;</span>
            <div className="relative h-8 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[roleIndex]}
                  initial={{ y: 20, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -20, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block font-semibold text-cyan-200"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profile.heroSubtitle}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(6,182,212,0.35)] transition-shadow hover:shadow-[0_0_44px_rgba(6,182,212,0.55)]"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:bg-white/10"
            >
              Get in Touch
            </motion.a>
          </motion.div>

          {/* Quick Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="mt-9 flex items-center gap-3"
          >
            <span className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
              Connect
            </span>
            <span className="h-px w-8 bg-white/15" />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/70 text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/70 text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/70 text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column — Floating Interactive Discipline Matrix Card */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Glow ring behind card */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-emerald-500/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-zinc-900/75 p-6 shadow-2xl backdrop-blur-2xl sm:p-7">
            {/* Terminal / System Header */}
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-zinc-400">
                christopher.profile.ts
              </span>
            </div>

            {/* 3 Animated Pillar Rows */}
            <div className="space-y-3.5">
              {[
                {
                  icon: Code2,
                  label: "Web Engineering & UX/UI",
                  meta: "Next.js • TypeScript • E-Commerce",
                  color: "text-cyan-300 bg-cyan-500/15 border-cyan-400/25",
                },
                {
                  icon: Palette,
                  label: "Graphic & Brand Design",
                  meta: "Photoshop • Illustrator • InDesign",
                  color: "text-indigo-300 bg-indigo-500/15 border-indigo-400/25",
                },
                {
                  icon: ShieldCheck,
                  label: "Cybersecurity & IT Audit",
                  meta: "Hardening • Vulnerability Audits",
                  color:
                    "text-emerald-300 bg-emerald-500/15 border-emerald-400/25",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.12, duration: 0.5 }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 rounded-2xl border border-white/8 bg-zinc-950/65 p-4 transition-colors hover:border-white/20"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-xs text-zinc-400">
                        {item.meta}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Status Strip */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-cyan-400/20 bg-cyan-500/8 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-200">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <span>Design • Build • Secure</span>
              </div>
              <span className="font-mono text-[11px] text-cyan-300/80">
                GH • UTC+0
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Down Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[11px] tracking-widest text-zinc-500 uppercase transition-colors hover:text-cyan-300 sm:flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
