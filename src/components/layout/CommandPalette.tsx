"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Home,
  User,
  Code2,
  FolderKanban,
  Award,
  FileText,
  Mail,
  Sun,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { useTheme } from "./ThemeProvider";
import { profile } from "@/data/content";

interface Command {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Connect";
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const commands: Command[] = useMemo(
    () => [
      { id: "home", label: "Go to Home", group: "Navigate", icon: <Home size={16} />, action: () => scrollTo("home") },
      { id: "about", label: "Go to About", group: "Navigate", icon: <User size={16} />, action: () => scrollTo("about") },
      { id: "skills", label: "Go to Skills", group: "Navigate", icon: <Code2 size={16} />, action: () => scrollTo("skills") },
      { id: "projects", label: "Go to Projects", group: "Navigate", icon: <FolderKanban size={16} />, action: () => scrollTo("projects") },
      { id: "certifications", label: "Go to Certifications", group: "Navigate", icon: <Award size={16} />, action: () => scrollTo("certifications") },
      { id: "resume", label: "Go to Resume", group: "Navigate", icon: <FileText size={16} />, action: () => scrollTo("resume") },
      { id: "contact", label: "Go to Contact", group: "Navigate", icon: <Mail size={16} />, action: () => scrollTo("contact") },
      { id: "theme", label: "Toggle Dark / Light Mode", group: "Actions", icon: <Sun size={16} />, action: () => { toggleTheme(); setOpen(false); } },
      { id: "github", label: "Open GitHub Profile", group: "Connect", icon: <GithubIcon size={16} />, action: () => window.open(profile.github, "_blank") },
      { id: "linkedin", label: "Open LinkedIn Profile", group: "Connect", icon: <LinkedinIcon size={16} />, action: () => window.open(profile.linkedin, "_blank") },
      { id: "email", label: `Email ${profile.email}`, group: "Connect", icon: <Mail size={16} />, action: () => window.open(`mailto:${profile.email}`) },
    ],
    [toggleTheme]
  );

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const groups = ["Navigate", "Actions", "Connect"] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 backdrop-blur-sm pt-[12vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="glass w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search size={16} className="text-faint" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="w-full bg-transparent font-mono text-sm text-primary placeholder:text-faint outline-none"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-faint">
                ESC
              </kbd>
            </div>
            <div className="max-h-80 overflow-y-auto py-2">
              {groups.map((group) => {
                const items = filtered.filter((c) => c.group === group);
                if (items.length === 0) return null;
                return (
                  <div key={group} className="px-2 py-1">
                    <p className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-faint">
                      {group}
                    </p>
                    {items.map((c) => (
                      <button
                        key={c.id}
                        onClick={c.action}
                        className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-muted transition-colors hover:bg-white/5 hover:text-primary"
                      >
                        <span className="text-cyan-400">{c.icon}</span>
                        {c.label}
                      </button>
                    ))}
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <p className="px-4 py-6 text-center text-sm text-faint">No results found.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
