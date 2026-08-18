'use client';

import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";
import { useLanguage } from "@/hooks/useLanguage";

const getExperiences = (t: (key: string) => string) => [
  {
    title: t("experience.moventiTitle"),
    period: t("experience.moventiPeriod"),
    location: "Lima, Peru",
    responsibilities: t("experience.moventiResp")
  },
  {
    title: t("experience.bizflowTitle"),
    period: t("experience.bizflowPeriod"),
    location: "Lima, Peru",
    responsibilities: t("experience.bizflowResp")
  }
];

const getEducation = (t: (key: string) => string) => [
  {
    title: t("experience.systemsEngineering"),
    institution: t("experience.untels"),
    period: "2019 – 2024",
    location: "Lima, Peru"
  },
  {
    title: t("experience.frontendReactCoderhouse"),
    institution: t("experience.coderhouse"),
    period: "2022",
    location: t("experience.online")
  },
  {
    title: t("experience.intermediateEnglish"),
    institution: t("experience.untelsInstitution"),
    period: "2020 – 2023",
    location: "Lima, Peru"
  }
];

const getCertifications = (t: (key: string) => string) => [
  { name: t("experience.reactJsCoderhouse") },
  { name: t("experience.javascriptCoderhouse") },
  { name: t("experience.mongodbUdemy") },
  { name: t("experience.androidKotlinUdemy") },
  { name: t("experience.javaBluejUdemy") },
  { name: t("experience.scrumCertified") },
  { name: t("experience.ibmInstana") },
  { name: t("experience.awsCloudPractitioner"), badge: t("experience.cloudBadge") },
];

export default function Experience() {
  const { lang, t } = useLanguage();

  const experiences = getExperiences(t);
  const education = getEducation(t);
  const certifications = getCertifications(t);

  return (
    <section id="experience" className="section-padding container-responsive">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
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
            {t("experience.professionalExperience")}
          </h2>
          <p
            className="text-white/70 max-w-4xl mx-auto leading-relaxed"
            style={{
              fontSize: "clamp(1rem, 3vw, 1.25rem)",
              lineHeight: "clamp(1.5rem, 4vw, 1.875rem)",
            }}
          >
            {t("experience.journey")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Professional Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3
              className="font-bold text-gradient mb-6"
              style={{
                fontSize: "clamp(1.5rem, 4vw, 2rem)",
              }}
            >
              {t("experience.workExperience")}
            </h3>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-blue-500/20 border border-blue-400/30 flex-shrink-0">
                    <FiBriefcase className="text-blue-400" style={{ fontSize: "1.25rem" }} />
                  </div>
                  <div className="flex-1">
                    <h4
                      className="font-bold text-white mb-1"
                      style={{
                        fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                      }}
                    >
                      {exp.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 text-white/60 mb-3">
                      <div className="flex items-center gap-1">
                        <FiCalendar style={{ fontSize: "0.875rem" }} />
                        <span style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                          {exp.period}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiMapPin style={{ fontSize: "0.875rem" }} />
                        <span style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 ml-11">
                  {Array.isArray(exp.responsibilities) ? exp.responsibilities.map((resp, respIndex) => (
                    <li
                      key={respIndex}
                      className="flex items-start gap-2 text-white/80"
                      style={{
                        fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                        lineHeight: "clamp(1.375rem, 3.5vw, 1.625rem)",
                      }}
                    >
                      <span className="text-blue-400 mt-1 flex-shrink-0">•</span>
                      <span>{resp}</span>
                    </li>
                  )) : (
                    <li className="text-white/80">
                      <span className="text-blue-400">•</span>
                      <span>Loading responsibilities...</span>
                    </li>
                  )}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Education */}
            <div>
              <h3
                className="font-bold text-gradient mb-6"
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2rem)",
                }}
              >
                {t("experience.education")}
              </h3>

              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card mb-4"
                >
                  <h4
                    className="font-bold text-white mb-2"
                    style={{
                      fontSize: "clamp(1rem, 2.5vw, 1.125rem)",
                    }}
                  >
                    {edu.title}
                  </h4>
                  <p
                    className="text-blue-300 font-medium mb-1"
                    style={{
                      fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                    }}
                  >
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-3 text-white/60">
                    <div className="flex items-center gap-1">
                      <FiCalendar style={{ fontSize: "0.875rem" }} />
                      <span style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                        {edu.period}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiMapPin style={{ fontSize: "0.875rem" }} />
                      <span style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3
                className="font-bold text-gradient mb-6"
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2rem)",
                }}
              >
                {t("experience.certifications")}
              </h3>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="glass-card"
              >
                <div className="grid grid-cols-1 gap-3">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                    >
                      <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0"></div>
                      <span
                        className="text-white/90 font-medium flex-1"
                        style={{
                          fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                        }}
                      >
                        {cert.name}
                      </span>
                      {cert.badge && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 flex-shrink-0">
                          {cert.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
