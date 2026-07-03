import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { FaStar } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [next]);

  const current = TESTIMONIALS[index];

  return (
    <section className="py-28 md:py-36 bg-base">
      <div className="container-arcvil">
        <SectionHeading
          align="center"
          eyebrow="Client Voices"
          title="Trusted by discerning clients"
        />

        <div className="max-w-3xl mx-auto mt-16 relative">
          <div className="min-h-[320px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full text-center flex flex-col items-center gap-6"
              >
                <div className="flex gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <FaStar key={i} className="text-gold text-sm" />
                  ))}
                </div>

                <p className="font-display text-xl md:text-2xl text-ink-primary leading-relaxed">
                  "{current.quote}"
                </p>

                <div className="flex items-center gap-4 mt-2">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover border border-gold/30"
                  />
                  <div className="text-left">
                    <div className="text-ink-primary font-semibold text-sm">
                      {current.name}
                    </div>
                    <div className="text-ink-muted text-xs">
                      {current.role} · {current.project}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-ink-secondary hover:text-gold hover:border-gold transition-colors"
            >
              <HiChevronLeft />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-gold" : "w-1.5 bg-white/15"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-ink-secondary hover:text-gold hover:border-gold transition-colors"
            >
              <HiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
