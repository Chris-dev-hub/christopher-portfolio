"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
} from "@/components/MotionPrimitives";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong. Please try again shortly."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thanks for reaching out! I'll respond shortly."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        `Network error. You can email me directly at ${profile.email}.`
      );
    }
  };

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something modern, distinct & secure."
          subtitle="Have a website, brand identity, or security audit in mind—or hiring for a role? Send a message and I'll get back to you promptly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <SpotlightCard className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-zinc-400 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-white transition-colors hover:text-cyan-300"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.08}>
              <SpotlightCard className="p-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-zinc-400 uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {profile.location} • Open to Remote Worldwide
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/55 p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <LinkedinIcon className="h-5 w-5 text-cyan-300" />
                  <div>
                    <p className="text-sm font-semibold text-white">LinkedIn</p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      Connect
                    </p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/55 p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <GithubIcon className="h-5 w-5 text-indigo-300" />
                  <div>
                    <p className="text-sm font-semibold text-white">GitHub</p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      Chris-dev-hub
                    </p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Interactive Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs text-zinc-400 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs text-zinc-400 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-xs text-zinc-400 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Web project, brand design, or security audit"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs text-zinc-400 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your project, goals, or timeline..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                  />
                </div>

                <AnimatePresence mode="wait">
                  {feedback && (
                    <motion.div
                      key={status}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                        status === "success"
                          ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                          : "border-rose-400/30 bg-rose-500/10 text-rose-200"
                      }`}
                    >
                      {status === "success" && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      <span>{feedback}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-shimmer relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(6,182,212,0.3)] transition-opacity disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
