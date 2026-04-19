"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Technical Skills",
    groups: [
      { name: "Frontend", skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "JavaScript"] },
      { name: "Backend", skills: ["Node.js", "Django", "Python", "REST APIs"] },
      { name: "Database", skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"] },
      { name: "Mobile", skills: ["React Native"] },
      { name: "AI / ML", skills: ["Python", "Scikit-learn", "TensorFlow", "NumPy", "Pandas"] },
      { name: "DevOps & Tools", skills: ["Git", "GitHub", "Vercel", "Linux"] },
    ]
  },
  {
    title: "Soft Skills",
    groups: [
      { name: "Thinking", skills: ["Problem Solving", "Logical Thinking", "Critical Thinking"] },
      { name: "Work Style", skills: ["Attention to Detail", "Time Management", "Clean Code Mindset"] },
      { name: "People", skills: ["Team Collaboration", "Communication", "Adaptability"] },
      { name: "Growth", skills: ["Quick Learner", "Self-motivated", "Open to Feedback"] },
    ]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Skills & Expertise
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-16 h-1 bg-primary rounded-full mx-auto"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.2 }}
              className="bg-card/50 border border-border p-8 rounded-3xl shadow-sm"
            >
              <h3 className="text-2xl font-bold text-foreground mb-8 pb-4 border-b border-border/50 inline-block">
                {category.title}
              </h3>

              <div className="space-y-8">
                {category.groups.map((group, groupIndex) => (
                  <motion.div
                    key={group.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (groupIndex * 0.1) }}
                  >
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                      {group.name}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-background border border-border text-foreground text-sm font-medium rounded-xl hover:border-primary hover:text-primary transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
