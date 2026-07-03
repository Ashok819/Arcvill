import { STATISTICS } from "@/data/statistics";
import { useCountUp } from "@/hooks/useCountUp";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, value: current } = useCountUp(value);
  return (
    <div ref={ref} className="font-display text-5xl md:text-6xl text-gold font-medium">
      {current}
      {suffix}
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="relative py-24 bg-base overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,160,74,0.06),transparent_60%)]" />
      <div className="container-arcvil relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {STATISTICS.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center text-center gap-3">
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="text-ink-secondary text-sm tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
