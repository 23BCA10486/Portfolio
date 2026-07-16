"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="About"
          title="A path built on consistency"
          description="Every stage below fed directly into the next — structured training, applied projects, and a growing appetite for shipping real software."
        />

        <div className="relative neural-thread pl-0">
          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`relative mb-14 flex w-full items-start gap-6 last:mb-0 ${
                i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse sm:text-right"
              }`}
            >
              {/* Node on the thread */}
              <div className="absolute left-0 top-1.5 hidden sm:block sm:left-1/2 sm:-translate-x-1/2">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-40" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400" />
                </span>
              </div>

              <div
                className={`w-full sm:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "sm:mr-auto sm:pr-8" : "sm:ml-auto sm:pl-8"
                }`}
              >
                <div className="glass rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                    {item.year}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
