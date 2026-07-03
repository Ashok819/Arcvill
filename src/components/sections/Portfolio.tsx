import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowUpRight, HiOutlineMapPin } from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS, PROJECT_FILTERS } from "@/data/projects";
import { defaultViewport } from "@/utils/animations";
import type { Project } from "@/types";

const SIZE_CLASSES: Record<Project["size"], string> = {
  large: "sm:row-span-2 aspect-[4/5] sm:aspect-auto",
  medium: "aspect-[4/5] sm:aspect-[4/4.5]",
  small: "aspect-[4/5] sm:aspect-[4/3.4]",
};

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="portfolio" className="py-28 md:py-36 bg-base">
      <div className="container-arcvil">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A curated selection of residences, offices and interiors — each engineered as carefully as it was designed."
          />

          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2.5 rounded-full text-sm border transition-all duration-300 ${
                  filter === f
                    ? "bg-gold text-base border-gold font-semibold"
                    : "border-white/10 text-ink-secondary hover:border-gold hover:text-gold"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6 mt-16"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileInView="visible"
      viewport={defaultViewport}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${SIZE_CLASSES[project.size]}`}
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.category} project in ${project.location}`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />

      <div className="absolute top-5 left-5">
        <span className="text-[11px] px-3 py-1.5 rounded-full bg-base/60 backdrop-blur-md border border-white/10 text-gold tracking-wide">
          {project.category}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl text-white font-medium">
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 text-ink-secondary text-xs mt-1.5">
              <HiOutlineMapPin className="text-gold" />
              {project.location}
            </div>
            <div className="flex gap-4 text-xs text-ink-secondary mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              <span>{project.area}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <HiArrowUpRight className="text-base" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
