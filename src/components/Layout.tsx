'use client';

import { ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePerformance, useDeviceClass } from "@/contexts/PerformanceContext";

const Navbar = dynamic(() => import("./Navbar"), {
  ssr: true,
});

// Lazy load heavy components with performance optimization
const ParticleBackground = dynamic(() => import("./ParticleBackground"), {
  ssr: false,
  loading: () => null,
});

const Hero = dynamic(() => import("./sections/Hero"), {
  ssr: true,
  loading: () => <div className="min-h-screen bg-slate-900" />
});

const About = dynamic(() => import("./sections/About"), {
  ssr: true,
  loading: () => <div className="section-padding bg-slate-900" />
});

const Skills = dynamic(() => import("./sections/Skills"), {
  ssr: true,
  loading: () => <div className="section-padding bg-slate-900" />
});

const Projects = dynamic(() => import("./sections/Projects"), {
  ssr: true,
  loading: () => <div className="section-padding bg-slate-900" />
});

const Experience = dynamic(() => import("./sections/Experience"), {
  ssr: true,
  loading: () => <div className="section-padding bg-slate-900" />
});

const Contact = dynamic(() => import("./sections/Contact"), {
  ssr: true,
  loading: () => <div className="section-padding bg-slate-900" />
});

const Footer = dynamic(() => import("./Footer"), {
  ssr: true,
  loading: () => <div className="section-padding bg-slate-900" />
});

const PerformanceMonitor = dynamic(() => import("./PerformanceMonitor"), {
  ssr: false,
});

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const deviceClass = useDeviceClass();
  const { animationSettings } = usePerformance();

  return (
    <div className={`relative min-h-screen ${deviceClass}`}>
      {/* Only render particles if enabled */}
      {animationSettings.enableParticles && <ParticleBackground />}

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        {children}
      </main>

      <Footer />

      {/* Performance monitor (dev only) */}
      <PerformanceMonitor />
    </div>
  );
}
