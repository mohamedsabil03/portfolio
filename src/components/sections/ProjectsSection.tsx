"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import Image from "next/image";

// Mock data for initial UI, later to be fetched from Supabase
const projects = [
  {
    id: 1,
    title: "Unified Multi-Disease Medical Image Analysis",
    description: "A deep learning–powered medical diagnosis system that analyzes multiple types of medical images, including MRI, chest X-rays, and dermatological images, to detect diseases such as brain tumors, pneumonia, and skin conditions with high accuracy.",
    tags: ["Python", "CNN", "Deep Learning", "Medical Imaging", "TensorFlow", "Computer Vision"],
    github_link: "https://github.com/mohamedsabil03/unified-multi-disease",
    live_link: "https://example.com",
    image: "/1.jpeg"
  },
  {
    id: 2,
    title: "Sports Product Website",
    description: "An interactive e-commerce website built with React, showcasing sports products with pricing, descriptions, and a smooth browsing experience across all devices.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    github_link: "https://github.com/mohamedsabil03/sports-website",
    live_link: "https://example.com",
    image: "/2.jpeg"
  },
  {
    id: 3,
    title: "Real-Time Stock Market Dashboard",
    description: "A live stock tracking dashboard built with React and Flask, pulling real-time financial data from Polygon.io to display accurate market insights and price movements.",
    tags: ["React", "Flask", "Python", "Polygon.io API"],
    github_link: "https://github.com/mohamedsabil03/Stock-Market-Dashboard",
    live_link: "https://example.com",
    image: "/3.jpeg"
  },
  {
    id: 4,
    title: "Grocery Delivery App",
    description: "A cross-platform mobile application built with Flutter and Firebase for grocery ordering, real-time inventory tracking, and secure payment handling — all in one seamless experience.",
    tags: ["Flutter", "Firebase", "React Native", "Mobile"],
    github_link: "https://github.com/mohamedsabil03/Grocery-Delivery-App",
    live_link: "https://example.com",
    image: "/4.jpeg"
  },
  {
    id: 5,
    title: "Color Detection App",
    description: "A Python-based application that detects and identifies colors in images in real time using OpenCV. Built to improve color recognition accuracy with a clean and simple interface.",
    tags: ["Python", "OpenCV", "Computer Vision"],
    github_link: "https://github.com/mohamedsabil03/ColorDetection",
    live_link: "https://example.com",
    image: "/5.jpeg"
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Personality-forward
            Real Projects. Real Code
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-16 h-1 bg-primary rounded-full mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all group flex flex-col h-full"
            >
              <div className="h-48 bg-muted relative overflow-hidden flex items-center justify-center group-hover:opacity-90 transition-opacity">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent group-hover:scale-125 transition-transform duration-700 blur-[20px]" />
                    <span className="text-4xl">🚀</span>
                  </>
                )}
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-border pt-4">
                    <a
                      href={project.github_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      <Code size={18} /> Source
                    </a>
                    <a
                      href={project.live_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
