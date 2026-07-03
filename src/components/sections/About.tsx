import { HiOutlineCheckCircle } from "react-icons/hi2";
import Reveal from "@/components/ui/Reveal";
import { imageReveal, slideRight } from "@/utils/animations";

const PRINCIPLES = [
  "Every project begins with the site, not the sketchbook",
  "Structural integrity is never a negotiable line item",
  "Materials are chosen to age well, not just to photograph well",
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-base overflow-hidden">
      <div className="container-arcvil grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal variants={imageReveal} className="relative order-2 lg:order-1">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop"
              alt="ARCVIL architects reviewing structural drawings on site"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="hidden md:flex absolute -bottom-8 -right-8 w-52 card-glass p-6 flex-col gap-1 shadow-card">
            <span className="font-display text-4xl text-gold">12+</span>
            <span className="text-ink-secondary text-sm">
              Years designing and building across India
            </span>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 flex flex-col gap-8">
          <Reveal variants={slideRight}>
            <span className="eyebrow">Who We Are</span>
          </Reveal>

          <Reveal variants={slideRight} delay={0.08}>
            <h2 className="section-title">
              A studio built at the
              <br /> intersection of art and engineering.
            </h2>
          </Reveal>

          <Reveal variants={slideRight} delay={0.16}>
            <p className="section-sub">
              ARCVIL was founded in 2013 by a small group of architects and
              structural engineers who believed the two disciplines had grown
              too far apart. What began as a single villa commission in
              Alibaug has become a full-service studio of over fifteen
              engineers, architects and project managers — but the founding
              belief hasn't changed: a building is only as beautiful as it is
              sound.
            </p>
          </Reveal>

          <Reveal variants={slideRight} delay={0.22}>
            <p className="section-sub">
              Today we design, engineer and construct residences, offices and
              interiors for clients who expect precision at every scale —
              from the load path of a cantilevered slab to the grain of a
              stone threshold.
            </p>
          </Reveal>

          <Reveal variants={slideRight} delay={0.3}>
            <ul className="flex flex-col gap-4 mt-2">
              {PRINCIPLES.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <HiOutlineCheckCircle className="text-gold text-xl mt-0.5 shrink-0" />
                  <span className="text-ink-secondary">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
