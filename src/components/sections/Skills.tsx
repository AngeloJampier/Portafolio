'use client';

import { motion } from "framer-motion";
import {
  FiCode,
  FiServer,
  FiDatabase,
  FiCpu,
  FiTrendingUp,
  FiCheckSquare,
  FiTool,
  FiLink,
  FiGitBranch,
  FiUsers,
  FiLayers,
  FiEdit3,
  FiTerminal,
} from "react-icons/fi";
import { useLanguage } from "@/hooks/useLanguage";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiAngular,
  SiGit,
  SiGithub,
  SiCypress,
  SiSelenium,
  SiNodedotjs,
  SiDotnet,
  SiMicrosoftsqlserver,
  SiMysql,
  SiMongodb,
  SiAmazonaws,
  SiMicrosoftazure,
  SiPython,
  SiAzuredevops,
  SiJira,
  SiPostman,
} from "react-icons/si";

// "variant" drives the visual distinction requested for AI skills:
// "solid"   -> applied professionally in production (filled badge)
// "outline" -> currently strengthening / self-taught (dashed outline badge)
const getSkillCategories = (t: (key: string) => string) => [
  {
    title: t("skills.categories.frontend"),
    icon: FiCode,
    variant: "solid" as const,
    skills: [
      { name: t("skills.technologies.react"), icon: SiReact, color: "#61DAFB" },
      { name: t("skills.technologies.reactNative"), icon: SiReact, color: "#61DAFB" },
      { name: t("skills.technologies.angular"), icon: SiAngular, color: "#DD0031" },
      { name: t("skills.technologies.typescript"), icon: SiTypescript, color: "#3178C6" },
      { name: t("skills.technologies.javascript"), icon: SiJavascript, color: "#F7DF1E" },
      { name: t("skills.technologies.tailwind"), icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: t("skills.categories.backend"),
    icon: FiServer,
    variant: "solid" as const,
    skills: [
      { name: t("skills.technologies.nodejs"), icon: SiNodedotjs, color: "#339933" },
      { name: t("skills.technologies.dotnet"), icon: SiDotnet, color: "#512BD4" },
      { name: t("skills.technologies.restApis"), icon: FiLink, color: "#3B82F6" },
    ],
  },
  {
    title: t("skills.categories.databases"),
    icon: FiDatabase,
    variant: "solid" as const,
    skills: [
      { name: t("skills.technologies.sqlServer"), icon: SiMicrosoftsqlserver, color: "#CC2927" },
      { name: t("skills.technologies.mysql"), icon: SiMysql, color: "#4479A1" },
      { name: t("skills.technologies.mongodb"), icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: t("skills.categories.aiApplied"),
    icon: FiCpu,
    variant: "solid" as const,
    skills: [
      { name: t("skills.technologies.llmIntegration"), icon: FiCpu, color: "#34D399" },
      { name: t("skills.technologies.aiApiIntegration"), icon: FiLink, color: "#34D399" },
      { name: t("skills.technologies.dataFlow"), icon: FiGitBranch, color: "#34D399" },
      { name: t("skills.technologies.aws"), icon: SiAmazonaws, color: "#FF9900" },
      { name: t("skills.technologies.azure"), icon: SiMicrosoftazure, color: "#0089D6" },
    ],
  },
  {
    title: t("skills.categories.aiLearning"),
    icon: FiTrendingUp,
    variant: "outline" as const,
    skills: [
      { name: t("skills.technologies.python"), icon: SiPython, color: "#3776AB" },
      { name: t("skills.technologies.langchain"), icon: FiLayers, color: "#34D399" },
      { name: t("skills.technologies.crewai"), icon: FiUsers, color: "#34D399" },
      { name: t("skills.technologies.rag"), icon: FiDatabase, color: "#34D399" },
      { name: t("skills.technologies.aiAgents"), icon: FiCpu, color: "#34D399" },
      { name: t("skills.technologies.mcp"), icon: FiGitBranch, color: "#34D399" },
      { name: t("skills.technologies.vectorDb"), icon: FiDatabase, color: "#34D399" },
      { name: t("skills.technologies.embeddings"), icon: FiLayers, color: "#34D399" },
      { name: t("skills.technologies.promptEngineering"), icon: FiEdit3, color: "#34D399" },
    ],
  },
  {
    title: t("skills.categories.qaTesting"),
    icon: FiCheckSquare,
    variant: "solid" as const,
    skills: [
      { name: t("skills.technologies.cypress"), icon: SiCypress, color: "#69D3A7" },
      { name: t("skills.technologies.selenium"), icon: SiSelenium, color: "#43B02A" },
      { name: t("skills.technologies.functionalTesting"), icon: FiCheckSquare, color: "#3B82F6" },
    ],
  },
  {
    title: t("skills.categories.tools"),
    icon: FiTool,
    variant: "solid" as const,
    skills: [
      { name: t("skills.technologies.git"), icon: SiGit, color: "#F05032" },
      { name: t("skills.technologies.github"), icon: SiGithub, color: "#181717" },
      { name: t("skills.technologies.azureDevops"), icon: SiAzuredevops, color: "#0078D7" },
      { name: t("skills.technologies.jira"), icon: SiJira, color: "#0052CC" },
      { name: t("skills.technologies.postman"), icon: SiPostman, color: "#FF6C37" },
      { name: t("skills.technologies.scrum"), icon: FiTerminal, color: "#3B82F6" },
    ],
  },
];

export default function Skills() {
  const { t } = useLanguage();
  const skillCategories = getSkillCategories(t);

  return (
    <section id="skills" className="section-padding container-responsive">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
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
            {t("skills.skillsTechnologies")}
          </h2>
          <p
            className="text-white/70 max-w-4xl mx-auto leading-relaxed"
            style={{
              fontSize: "clamp(1rem, 3vw, 1.25rem)",
              lineHeight: "clamp(1.5rem, 4vw, 1.875rem)",
            }}
          >
            {t("skills.comprehensive")}
          </p>
        </motion.div>

        {/* 7 categories: 1 column on mobile, 3 on desktop (grouped so both AI
            categories land in the same row for visual pairing) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7 lg:gap-8 mb-12 sm:mb-16 md:mb-20">
          {skillCategories.map((category, categoryIndex) => {
            const isOutline = category.variant === "outline";
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.05 }}
                viewport={{ once: true }}
                className={`glass-card group h-full ${
                  isOutline ? "border border-dashed border-emerald-400/40" : ""
                }`}
              >
                <div className="flex items-center gap-3 md:gap-3.5 mb-5 sm:mb-6">
                  <div
                    className={`p-2.5 sm:p-3 md:p-3.5 rounded-lg border flex-shrink-0 ${
                      isOutline
                        ? "bg-emerald-500/10 border-emerald-400/40 border-dashed"
                        : "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-400/30"
                    }`}
                  >
                    <category.icon
                      className={isOutline ? "text-emerald-400" : "text-blue-400"}
                      style={{
                        fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
                      }}
                    />
                  </div>
                  <h3
                    className="font-bold text-white group-hover:text-gradient transition-all duration-300"
                    style={{
                      fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                    }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Enhanced skill grid with better mobile layout */}
                <div className="grid grid-cols-2 gap-3 sm:gap-3.5 md:gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: categoryIndex * 0.05 + skillIndex * 0.03,
                      }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`flex flex-col items-center justify-center p-3 sm:p-3.5 md:p-4 rounded-lg transition-all duration-[180ms] ease-out min-h-[90px] sm:min-h-[95px] md:min-h-[100px] ${
                        isOutline
                          ? "bg-transparent hover:bg-emerald-500/10 border border-dashed border-emerald-400/30 hover:border-emerald-400/70"
                          : "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/70"
                      }`}
                    >
                      <skill.icon
                        className="mb-2 sm:mb-2.5 transition-colors duration-300 flex-shrink-0"
                        style={{
                          color: skill.color,
                          fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
                        }}
                      />
                      <span
                        className="text-white/80 text-center font-medium leading-tight"
                        style={{
                          fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                        }}
                      >
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Enhanced Experience Timeline with better mobile layout */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 md:mt-20"
        >
          <h3
            className="font-bold text-gradient text-center mb-6 sm:mb-8 md:mb-12"
            style={{
              fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
              lineHeight: "clamp(2rem, 6vw, 3rem)",
            }}
          >
            {t("skills.learningJourney")}
          </h3>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Enhanced timeline line for mobile and desktop */}
              <div className="absolute left-3 sm:left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-400 to-cyan-400"></div>

              <div className="space-y-6 sm:space-y-8 md:space-y-12">
                {[
                  {
                    period: t("skills.journey.aiIntegration.period"),
                    title: t("skills.journey.aiIntegration.title"),
                    description: t("skills.journey.aiIntegration.description"),
                    side: "left",
                  },
                  {
                    period: t("skills.journey.reactNative.period"),
                    title: t("skills.journey.reactNative.title"),
                    description: t("skills.journey.reactNative.description"),
                    side: "right",
                  },
                  {
                    period: t("skills.journey.functionalAnalyst.period"),
                    title: t("skills.journey.functionalAnalyst.title"),
                    description: t("skills.journey.functionalAnalyst.description"),
                    side: "left",
                  },
                  {
                    period: t("skills.journey.frontendFoundations.period"),
                    title: t("skills.journey.frontendFoundations.title"),
                    description: t("skills.journey.frontendFoundations.description"),
                    side: "right",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: item.side === "left" ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex items-center ${
                      item.side === "left"
                        ? "md:justify-start"
                        : "md:justify-end"
                    } relative`}
                  >
                    {/* Mobile & Tablet layout */}
                    <div className="md:hidden w-full pl-11 sm:pl-14">
                      <div className="glass-card">
                        <h4
                          className="font-bold text-gradient mb-2 sm:mb-2.5"
                          style={{
                            fontSize: "clamp(1rem, 2.5vw, 1.125rem)",
                          }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="text-blue-300 font-semibold mb-2.5 sm:mb-3"
                          style={{
                            fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                          }}
                        >
                          {item.period}
                        </p>
                        <p
                          className="text-white/70 leading-relaxed"
                          style={{
                            fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                            lineHeight: "clamp(1.375rem, 3.5vw, 1.625rem)",
                          }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Desktop layout */}
                    <div
                      className={`hidden md:block w-5/12 ${
                        item.side === "right" ? "text-right" : ""
                      }`}
                    >
                      <div className="glass-card">
                        <h4
                          className="font-bold text-gradient mb-2 md:mb-2.5 lg:mb-3"
                          style={{
                            fontSize: "clamp(1.125rem, 2.5vw, 1.375rem)",
                          }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="text-blue-300 font-semibold mb-3 md:mb-3.5"
                          style={{
                            fontSize: "clamp(0.875rem, 2vw, 1rem)",
                          }}
                        >
                          {item.period}
                        </p>
                        <p
                          className="text-white/70 leading-relaxed"
                          style={{
                            fontSize: "clamp(0.875rem, 2vw, 1rem)",
                            lineHeight: "clamp(1.375rem, 3vw, 1.625rem)",
                          }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline dot - positioned for mobile, tablet, and desktop */}
                    <div className="absolute left-3 sm:left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full border-2 md:border-3 lg:border-4 border-slate-900 shadow-lg shadow-blue-500/50"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
