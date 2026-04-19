"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Briefcase, Mail, Download } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-4"
          >
            Open to full-time roles & internships
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
            className="flex justify-center"
          >
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-card shadow-xl shadow-primary/20">
              {/* Fallback image path. Replace 'profile.jpg' in the public folder with your actual photo */}
              <Image
                src="/profile1.jpg"
                alt="Profile Photo"
                fill
                unoptimized
                className="object-cover"
              // Using a generic avatar fallback if the image doesn't exist yet
              // To display your photo: add 'profile.jpg' into the 'public' folder
              />
              <div className="absolute inset-0 bg-muted -z-10 flex items-center justify-center text-3xl">
                📸
              </div>
            </div>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Mohamed Sabil</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
            From React interfaces to Python ML models to cloud deployments - I work across the full spectrum of modern technology.
            I build web applications, mobile experiences, and ML-powered features using React, Next.js, Node.js, Python, and everything in between.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
            >
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 bg-card border border-border text-foreground rounded-full font-medium hover:bg-muted transition-all hover:-translate-y-1"
            >
              Contact Me
            </a>

            <a
              href="/Mohamed_Sabil_Resume.pdf"
              download="Mohamed_Sabil_Resume.pdf"
              className="flex items-center gap-2 px-8 py-4 bg-card border border-border text-foreground rounded-full font-medium hover:bg-muted transition-all hover:-translate-y-1"
            >
              Download CV
              <Download size={20} className="text-muted-foreground" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex items-center justify-center gap-6 pt-12"
          >
            <SocialLink href="https://github.com" icon={<Code size={24} />} label="GitHub" />
            <SocialLink href="https://linkedin.com" icon={<Briefcase size={24} />} label="LinkedIn" />
            <SocialLink href="mailto:hello@example.com" icon={<Mail size={24} />} label="Email" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
    >
      {icon}
    </a>
  );
}
