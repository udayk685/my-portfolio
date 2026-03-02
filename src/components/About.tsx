"use client";

import { SectionHeading, AnimatedCard } from "./ui/SectionHeading";
import { FaCode, FaServer } from "react-icons/fa";
import { SiAdobe } from "react-icons/si";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  {
    icon: FaCode,
    title: "Frontend Development",
    description:
      "Building responsive, accessible, and performant user interfaces with React, Next.js, and Vue.js.",
    color: "from-primary to-primary-light",
  },
  {
    icon: FaServer,
    title: "Backend Development",
    description:
      "Designing robust APIs and microservices with Node.js, Express.js, and Java for scalable solutions.",
    color: "from-secondary to-cyan-300",
  },
  {
    icon: SiAdobe,
    title: "Adobe Experience Cloud",
    description:
      "Implementing AEM, AEP, AJO, Target, Analytics, and Launch for enterprise digital experiences.",
    color: "from-accent to-orange-400",
  },
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Completed" },
  { value: "15+", label: "Happy Clients" },
  { value: "6+", label: "Technologies" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative">
      <div className="section-container">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <AnimatedCard>
            <div className="space-y-6">
              <p className="text-lg text-muted leading-relaxed">
                I&apos;m a passionate{" "}
                <span className="text-foreground font-medium">
                  Full Stack Developer
                </span>{" "}
                and{" "}
                <span className="text-foreground font-medium">
                  Adobe Experience Cloud Specialist
                </span>{" "}
                with expertise in building modern web applications and
                implementing enterprise-level digital marketing solutions.
              </p>
              <p className="text-muted leading-relaxed">
                My journey spans across the full technology stack — from crafting
                stunning frontends with React, Next.js, and Vue.js to building
                scalable backends with Node.js and Java. I also bring deep
                expertise in the Adobe ecosystem, including AEM, AEP, AJO,
                Adobe Target, Analytics, and Launch.
              </p>
              <p className="text-muted leading-relaxed">
                I thrive on turning complex requirements into elegant,
                user-friendly solutions. Whether it&apos;s a high-performance web
                app or an enterprise content management system, I bring the same
                level of dedication and attention to detail.
              </p>

              {/* Stats */}
              <div
                ref={ref}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6"
              >
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="text-center p-4 rounded-xl bg-surface border border-border"
                  >
                    <div className="text-2xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedCard>

          {/* Right - Highlight Cards */}
          <div className="space-y-6">
            {highlights.map((item, i) => (
              <AnimatedCard key={item.title} delay={i * 0.15}>
                <div className="group p-6 rounded-xl bg-surface border border-border hover:border-primary/30 transition-all skill-card">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-br ${item.color} text-white shrink-0`}
                    >
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
