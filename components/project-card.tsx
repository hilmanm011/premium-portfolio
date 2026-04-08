"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, CodeXml } from "lucide-react";
import type { Project } from "@/lib/data";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      className="group/card relative overflow-hidden rounded-2xl border border-white/10 bg-card/30 backdrop-blur-xl"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
    >
      {/* Gradient border glow on hover */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-linear-to-br from-primary/20 via-transparent to-accent/20 opacity-0 transition-opacity duration-400 group-hover/card:opacity-100" />

      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {hasError ? (
          <div className="flex h-full items-center justify-center bg-muted text-muted-foreground">
            <span className="text-sm">Image unavailable</span>
          </div>
        ) : (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover/card:scale-105"
            onError={() => setHasError(true)}
          />
        )}
        {/* Overlay gradient on hover */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
      </div>

      <div className="relative space-y-4 p-6">
        {/* Title */}
        <h3 className="text-lg font-semibold tracking-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack badges */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-primary/15 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <CodeXml className="h-4 w-4" />
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
