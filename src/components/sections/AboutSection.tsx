"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Smartphone, Brain } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      title: "Full-Stack Foundation",
      description: "Building complete web products from the ground up — responsive interfaces with React and Next.js on the front, reliable APIs and database architecture with Node.js, Django, PostgreSQL, and MongoDB on the back.",
      icon: <Layout className="w-8 h-8 text-primary" />,
    },
    {
      title: "Beyond the Browser",
      description: "Extending into mobile development, machine learning, and cloud infrastructure. Comfortable picking up the right tool for the job, whether that is a Python ML model, a cross-platform mobile app, or a cloud deployment pipeline.",
      icon: <Smartphone className="w-8 h-8 text-primary" />,
    },
    {
      title: "Code That Holds Up",
      description: "Writing clean, maintainable, and well-structured code across every layer of a project. Not just making it work — making it readable, scalable, and built to last in production.",
      icon: <Code2 className="w-8 h-8 text-primary" />,
    },
    {
      title: "AI & Intelligence",
      description: "Exploring machine learning and artificial intelligence — from training models with Python to integrating smart features into real-world web and mobile applications. Turning data into decisions, one model at a time.",
      icon: <Brain className="w-8 h-8 text-primary" />,
    },
  ];

  return (
    <section id="about" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center md:text-left mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Developer. Builder. Allrounder
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-16 h-1 bg-primary rounded-full mx-auto md:mx-0"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-muted-foreground text-lg leading-relaxed"
          >
            <p>
              I am Mohamed Sabil, a technology generalist with hands-on experience across full-stack development, mobile applications, machine learning, and cloud infrastructure. Rather than limiting myself to a single domain, I have deliberately built skills across the modern technology landscape so I can contribute at any layer of a product.
            </p>
            <p>
              I recently completed my B.Tech in Information Technology from Francis Xavier Engineering College, Tirunelveli — where I spent my time not just studying concepts, but applying them by building real projects across multiple domains.
            </p>
            <p>
              I work across the full technology spectrum — from frontend and backend to mobile, cloud, and machine learning. I write clean, maintainable code and always focus on understanding the problem before writing a single line.
            </p>
            <p>
              I am at the beginning of my career, but I bring a wide foundation, a strong work ethic, and the kind of curiosity that does not switch off after work hours.
            </p>
          </motion.div>

          <div className="grid gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="p-3 bg-primary/10 rounded-xl mr-4 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{card.title}</h3>
                  <p className="text-muted-foreground">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
