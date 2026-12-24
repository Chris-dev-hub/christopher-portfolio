import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="relative border-t border-white/10 bg-zinc-950/75 px-4 py-10 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
            {profile.monogram}
          </span>
          <p className="text-xs text-zinc-400 sm:text-sm">
            © 2026 {profile.name}. Built with Next.js &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
