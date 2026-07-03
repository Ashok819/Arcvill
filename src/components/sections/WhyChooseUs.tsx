import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { WHY_CHOOSE_US } from "@/data/whyChoose";
import { defaultViewport, staggerContainer, fadeUp } from "@/utils/animations";

export default function WhyChooseUs() {
  return (
    <section className="py-28 md:py-36 bg-surface border-y border-white/[0.05]">
      <div className="container-arcvil">
        <SectionHeading
          align="center"
          eyebrow="Why ARCVIL"
          title="Precision, from foundation to finish."
          description="We built ARCVIL around four commitments we never compromise on — no matter the project's scale."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          variants={staggerContainer(0.12, 0.1)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="relative bg-card border border-white/[0.06] rounded-2xl p-8 flex flex-col gap-5"
              >
                <span className="font-display text-ink-muted/40 text-4xl absolute top-6 right-7">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Icon className="text-gold text-2xl" />
                </div>
                <h3 className="font-display text-lg text-ink-primary font-medium">
                  {item.title}
                </h3>
                <p className="text-ink-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
