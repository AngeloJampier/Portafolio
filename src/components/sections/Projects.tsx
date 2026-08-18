'use client';

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiServer,
  FiCloud,
  FiMic,
  FiFileText,
  FiLock,
} from "react-icons/fi";
import { useLanguage } from "@/hooks/useLanguage";

// AI Projects — confidential case studies (no public repo/demo)
const getAiProjects = (t: (key: string) => string) => [
  {
    title: t("projects.vapi.title"),
    role: t("projects.vapi.role"),
    description: t("projects.vapi.description"),
    contributions: t("projects.vapi.contributions"),
    technologies: ["Vapi", "ElevenLabs", "GPT-4"],
    private: true,
    icon: FiMic,
    gradient: "from-amber-500 to-orange-500",
    // Vapi's own brand/identity accent (top border + hover ring) — this is
    // NOT the --cta button token from globals.css. They happen to share the
    // same hex by coincidence; keep them decoupled if either one changes.
    accent: "#F59E0B",
    accentRgb: "245, 158, 11",
  },
  {
    title: t("projects.miasoft.title"),
    role: t("projects.miasoft.role"),
    description: t("projects.miasoft.description"),
    contributions: t("projects.miasoft.contributions"),
    technologies: ["Generative AI", "LLM APIs", "Node.js"],
    private: true,
    icon: FiFileText,
    gradient: "from-emerald-500 to-teal-500",
    accent: "#34D399",
    accentRgb: "52, 211, 153",
  },
];

// Fullstack Projects
const getFullstackProjects = (t: (key: string) => string) => [
  {
    title: t("projects.adelaHR.title"),
    role: t("projects.adelaHR.role"),
    description: t("projects.adelaHR.description"),
    contributions: t("projects.adelaHR.contributions"),
    technologies: [
      "React Native (Expo)",
      "React JS",
      "Angular (Web)",
      "Java",
      "Spring Boot",
      "Microservices",
      "TypeScript",
      "Cypress",
    ],
    github: "https://github.com/AngeloJampier/",
    live: null,
    icon: FiCloud,
    gradient: "from-purple-500 to-pink-500",
    accent: "#A855F7",
    accentRgb: "168, 85, 247",
  },
  {
    title: t("projects.gasonet.title"),
    role: t("projects.gasonet.role"),
    description: t("projects.gasonet.description"),
    contributions: t("projects.gasonet.contributions"),
    technologies: [
      "Kotlin",
      "MongoDB",
      "REST APIs"
    ],
    github: "https://github.com/AngeloJampier/",
    live: null,
    icon: FiServer,
    gradient: "from-blue-500 to-cyan-500",
    accent: "#3B82F6",
    accentRgb: "59, 130, 246",
  },
];

type Project = {
  title: string;
  role: string;
  description: string;
  contributions: string | string[];
  technologies: string[];
  icon: ComponentType<{ className?: string }>;
  gradient: string;
  accent: string;
  accentRgb: string;
  github?: string;
  live?: string | null;
  private?: boolean;
};

export default function Projects() {
  const { t } = useLanguage();
  const aiProjects = getAiProjects(t) as Project[];
  const fullstackProjects = getFullstackProjects(t) as Project[];

  const renderProjectCard = (project: Project, index: number) => (
    <motion.div
      key={project.title}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -4,
        // Two layers: a neutral elevation shadow (always the same, no
        // card color) plus a thin 1px ring in the card's accent — the ring
        // is the only thing that "colors" the hover and it doesn't expand
        // past the border, so neighboring cards don't bleed into each other.
        boxShadow: `0px 12px 24px 0px rgba(0, 0, 0, 0.35), 0px 0px 0px 1px rgba(${project.accentRgb}, 0.4)`,
        transition: { duration: 0.22, ease: "easeOut" },
      }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="glass-card group relative overflow-hidden h-full flex flex-col rounded-t-none"
      style={{
        borderTop: `3px solid ${project.accent}`,
        // Same two-layer shape as the whileHover shadow above (elevation +
        // a 0px/transparent "ring" placeholder) so framer-motion's
        // positional box-shadow interpolation has a matching value count
        // to tween smoothly instead of snapping.
        boxShadow: "0px 4px 12px 0px rgba(0, 0, 0, 0.25), 0px 0px 0px 0px rgba(0, 0, 0, 0)",
      }}
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5`}
      ></div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Enhanced project header with better mobile layout */}
        <div className="flex items-start justify-between mb-3 sm:mb-4 md:mb-6 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <div
              className={`p-2 sm:p-2.5 md:p-3 rounded-lg bg-gradient-to-r ${project.gradient} bg-opacity-20 border border-white/20 flex-shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.08] group-hover:-rotate-[4deg]`}
            >
              <project.icon className="text-base sm:text-lg md:text-2xl text-white" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-white truncate">
              {project.title}
            </h3>
          </div>

          {/* Private projects show a badge instead of repo/demo links */}
          {project.private ? (
            <span
              className="flex items-center gap-1.5 flex-shrink-0 px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white/70 text-xs sm:text-sm font-medium"
              aria-label={`${project.title} is a private project`}
            >
              <FiLock className="text-xs sm:text-sm" />
              {t("projects.privateProject")}
            </span>
          ) : (
            <div className="flex gap-1.5 sm:gap-2 flex-shrink-0">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 sm:p-2.5 md:p-3 rounded-lg glass hover:bg-white/20 transition-colors duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={`View ${project.title} on GitHub`}
              >
                <FiGithub className="text-sm sm:text-base md:text-lg" />
              </motion.a>

              {project.live && (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 sm:p-2.5 md:p-3 rounded-lg glass hover:bg-white/20 transition-colors duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={`View ${project.title} live demo`}
                >
                  <FiExternalLink className="text-sm sm:text-base md:text-lg" />
                </motion.a>
              )}
            </div>
          )}
        </div>

        {/* Project role */}
        <div className="mb-2">
          <span className="text-blue-300 font-medium text-sm sm:text-base">
            {project.role}
          </span>
        </div>

        {/* Project description with responsive text */}
        <p className="text-white/80 leading-relaxed mb-3 sm:mb-4 flex-grow text-sm sm:text-base">
          {project.description}
        </p>

        {/* Key Contributions */}
        <div className="mb-4">
          <h4 className="text-white font-semibold mb-2 text-sm sm:text-base">
            {t("projects.keyContributions")}
          </h4>
          <ul className="space-y-1">
            {Array.isArray(project.contributions) ? project.contributions.map((contribution, contribIndex) => (
              <li key={contribIndex} className="flex items-start gap-2 text-white/70 text-xs sm:text-sm">
                <span className="text-blue-400 mt-1 flex-shrink-0">•</span>
                <span>{contribution}</span>
              </li>
            )) : (
              <li className="text-white/70 text-xs sm:text-sm">
                <span className="text-blue-400">•</span>
                <span>Loading contributions...</span>
              </li>
            )}
          </ul>
        </div>

        {/* Enhanced technology tags with better mobile layout */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 sm:px-2.5 sm:py-1 md:px-3 md:py-1 text-xs sm:text-sm bg-white/10 border border-white/20 rounded-full text-white/90 hover:bg-white/20 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="section-padding container-responsive">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h2
            className="font-bold text-gradient mb-4 sm:mb-6"
            style={{
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              lineHeight: "clamp(2.5rem, 7vw, 4rem)",
            }}
          >
            {t("projects.featuredProjects")}
          </h2>
          <p
            className="text-white/70 max-w-4xl mx-auto leading-relaxed"
            style={{
              fontSize: "clamp(1rem, 3vw, 1.25rem)",
              lineHeight: "clamp(1.5rem, 4vw, 1.875rem)",
            }}
          >
            {t("projects.showcase")}
          </p>
        </motion.div>

        {/* AI Projects subsection */}
        <h3
          className="font-bold text-gradient mb-6 sm:mb-8"
          style={{ fontSize: "clamp(1.25rem, 4vw, 1.75rem)" }}
        >
          {t("projects.aiProjectsTitle")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 md:gap-9 lg:gap-10 mb-10 sm:mb-12 md:mb-16">
          {aiProjects.map((project, index) => renderProjectCard(project, index))}
        </div>

        {/* Fullstack Projects subsection */}
        <h3
          className="font-bold text-gradient mb-6 sm:mb-8"
          style={{ fontSize: "clamp(1.25rem, 4vw, 1.75rem)" }}
        >
          {t("projects.fullstackProjectsTitle")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 md:gap-9 lg:gap-10 mb-12 sm:mb-16 md:mb-20">
          {fullstackProjects.map((project, index) => renderProjectCard(project, index))}
        </div>

        {/* Enhanced GitHub CTA section with responsive design */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass-card max-w-2xl mx-auto">
            <h3
              className="font-bold text-gradient mb-3 sm:mb-4"
              style={{
                fontSize: "clamp(1.25rem, 4vw, 2rem)",
                lineHeight: "clamp(1.75rem, 5vw, 2.5rem)",
              }}
            >
              {t("projects.exploreMore")}
            </h3>
            <p
              className="text-white/70 mb-4 sm:mb-6 leading-relaxed"
              style={{
                fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                lineHeight: "clamp(1.25rem, 3.5vw, 1.5rem)",
              }}
            >
              {t("projects.moreDescription")}
            </p>
            <motion.a
              href="https://github.com/AngeloJampier/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 glass-button glow-border px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent min-h-[48px]"
              aria-label="Visit Angelo's GitHub profile"
            >
              <FiGithub className="flex-shrink-0" />
              <span>{t("projects.viewGithub")}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
