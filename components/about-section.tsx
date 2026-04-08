"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.08, ease },
  }),
};

export default function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-28 overflow-hidden">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />

      <motion.div
        className="relative mx-auto max-w-5xl space-y-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
            About Me
          </span>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          variants={itemVariants}
          className="group relative rounded-3xl border border-white/10 bg-card/40 p-8 backdrop-blur-xl sm:p-10"
        >
          {/* Gradient border glow on hover */}
          <div className="pointer-events-none absolute -inset-px rounded-3xl bg-linear-to-r from-primary/20 via-transparent to-accent/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-start">
            {/* Avatar with ring */}
            <div className="relative shrink-0">
              <div className="absolute -inset-1 rounded-full bg-linear-to-br from-primary/40 to-accent/40 blur-sm" />
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                width={160}
                height={160}
                className="relative rounded-full border-2 border-background object-cover"
                priority={false}
              />
            </div>

            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {personalInfo.name}
              </h2>
              <p className="text-sm font-medium uppercase tracking-wider text-primary/80">
                {personalInfo.tagline}
              </p>
              <p className="max-w-2xl leading-relaxed text-muted-foreground">
                {personalInfo.bio}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <div className="space-y-10">
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Tech Stack
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Technologies I work with daily
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {personalInfo.skills.map((group, i) => (
              <motion.div
                key={group.category}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group/card relative rounded-2xl border border-white/10 bg-card/30 p-6 backdrop-blur-xl"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-linear-to-br from-primary/15 via-transparent to-accent/15 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-lg">
                      {group.icon}
                    </span>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/70">
                      {group.category}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
