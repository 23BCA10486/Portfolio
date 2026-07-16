"use client";

import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Resume() {
  return (
    <section id="resume" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Resume"
          title="Everything in one document"
          description="A complete, up-to-date snapshot of my education, projects and skills."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass mx-auto flex max-w-md flex-col items-center gap-6 rounded-3xl p-10 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 text-cyan-400">
            <FileText size={26} />
          </div>
          <div>
            <h3 className="font-display text-lg font-medium">Mukul_Chauhan_Resume.pdf</h3>
            <p className="mt-1 font-mono text-xs text-faint">Updated · 2026</p>
          </div>
          <MagneticButton
            as="a"
            href="/resume.pdf"
            download
            className="w-full rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-white shadow-lg shadow-indigo-600/30"
          >
            <Download size={15} />
            Download Resume
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
