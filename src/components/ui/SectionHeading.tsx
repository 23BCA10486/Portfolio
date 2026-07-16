"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mb-16 max-w-2xl text-center"
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
      )}
    </motion.div>
  );
}
