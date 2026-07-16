"use client";

import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Two projects that reflect how I approach applied AI — from structured data to unstructured video."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard className="group relative overflow-hidden rounded-3xl glass p-8">
                <div className="relative z-10">
                  <div className="mb-5 flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
                        {project.kind} · {project.year}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-medium">{project.title}</h3>
                    </div>
                  </div>

                  <p className="mb-6 text-sm leading-relaxed text-muted">{project.description}</p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <ul className="mb-8 grid grid-cols-2 gap-y-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-muted">
                        <CheckCircle2 size={13} className="shrink-0 text-indigo-400" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-3">
                    <MagneticButton
                      as="a"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-white/95 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-black transition-opacity hover:opacity-90"
                    >
                      <ExternalLink size={13} />
                      Live Demo
                    </MagneticButton>
                    <MagneticButton
                      as="a"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-primary transition-colors hover:bg-white/8"
                    >
                      <GithubIcon size={13} />
                      GitHub
                    </MagneticButton>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
