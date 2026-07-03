import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";
import { defaultViewport, staggerContainer, fadeUp } from "@/utils/animations";

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-36 bg-base">
      <div className="container-arcvil">
        <SectionHeading
          eyebrow="What We Do"
          title="Six disciplines. One integrated studio."
          description="From first concept to final finish, ARCVIL manages every discipline in-house — so nothing is lost in translation between design and site."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={staggerContainer(0.1, 0.1)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative bg-card border border-white/[0.06] rounded-2xl p-8 flex flex-col gap-6 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500" />

                <div className="relative flex items-start justify-between">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center">
                    <Icon className="text-gold text-2xl" />
                  </div>
                  <HiArrowUpRight className="text-ink-muted text-xl opacity-0 group-hover:opacity-100 group-hover:text-gold transition-all duration-300 -translate-y-1 group-hover:translate-y-0" />
                </div>

                <div className="relative flex flex-col gap-3">
                  <h3 className="font-display text-xl text-ink-primary font-medium">
                    {service.title}
                  </h3>
                  <p className="text-ink-secondary text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="relative flex flex-wrap gap-2 mt-auto pt-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-3 py-1.5 rounded-full border border-white/10 text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
