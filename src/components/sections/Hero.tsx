"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Download, FolderOpen } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile } from "@/data/content";

// The 3D canvas is client-only and moderately heavy — load it lazily.
const NeuralNetwork = dynamic(() => import("@/components/three/NeuralNetwork"), {
  ssr: false,
});

const NAME_CHARS = profile.name.split("");

function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = profile.roles[roleIndex];
    const speed = deleting ? 35 : 65;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(current.slice(0, displayed.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % profile.roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="font-mono text-sm sm:text-base text-cyan-300/90">
      {displayed}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-cyan-300 align-middle" />
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Ambient background layers */}
      <div className="absolute inset-0 grid-noise opacity-[0.4]" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true">
        <NeuralNetwork />
      </div>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, #4f46e5 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 rounded-full glass px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted"
        >
          Available for opportunities
        </motion.span>

        <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl md:text-8xl">
          {NAME_CHARS.map((char, i) => (
            <motion.span
              key={`${char}-${i}`}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.25 + i * 0.035,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block text-gradient"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 h-6"
        >
          <TypingRoles />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="mt-6 max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton
            as="button"
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-white shadow-lg shadow-indigo-600/30 transition-shadow hover:shadow-indigo-500/50"
          >
            <FolderOpen size={15} />
            View Projects
          </MagneticButton>

          <MagneticButton
            as="a"
            href="/resume.pdf"
            download
            className="glass rounded-full px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-primary transition-colors hover:bg-white/8"
          >
            <Download size={15} />
            Download Resume
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-faint"
      >
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
