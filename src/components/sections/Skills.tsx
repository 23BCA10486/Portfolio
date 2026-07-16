"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Layers,
  Camera,
  Flame,
  Server,
  Database,
  GitBranch,
  FileCode,
  Palette,
  Braces,
  Wind,
  Puzzle,
  MessageCircle,
  Crown,
  Clock,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/content";

const ICONS: Record<string, React.ReactNode> = {
  Python: <Code2 size={20} />,
  "Machine Learning": <Brain size={20} />,
  "Deep Learning": <Layers size={20} />,
  OpenCV: <Camera size={20} />,
  PyTorch: <Flame size={20} />,
  Flask: <Server size={20} />,
  "Basic SQL": <Database size={20} />,
  Git: <GitBranch size={20} />,
  HTML: <FileCode size={20} />,
  CSS: <Palette size={20} />,
  JavaScript: <Braces size={20} />,
  "Tailwind CSS": <Wind size={20} />,
  "Problem Solving": <Puzzle size={20} />,
  Communication: <MessageCircle size={20} />,
  Leadership: <Crown size={20} />,
  "Time Management": <Clock size={20} />,
  Teamwork: <Users size={20} />,
};

function SkillCard({ label, index }: { label: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="glass group flex items-center gap-3 rounded-xl px-4 py-3.5 transition-colors hover:border-cyan-400/30"
    >
      <span className="text-cyan-400 transition-transform duration-300 group-hover:scale-110">
        {ICONS[label] ?? <Code2 size={20} />}
      </span>
      <span className="text-sm text-primary">{label}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for"
          description="A working toolkit spanning applied machine learning, deep learning frameworks and the fundamentals of shipping software."
        />

        <div className="mb-14">
          <p className="mb-5 font-mono text-xs uppercase tracking-widest text-faint">
            Technical
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {skills.technical.map((skill, i) => (
              <SkillCard key={skill} label={skill} index={i} />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-widest text-faint">Soft Skills</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {skills.soft.map((skill, i) => (
              <SkillCard key={skill} label={skill} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
