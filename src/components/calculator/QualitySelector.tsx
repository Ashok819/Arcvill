import type { ConstructionQuality } from "@/types";

interface QualitySelectorProps {
  value: ConstructionQuality;
  onChange: (quality: ConstructionQuality) => void;
}

const OPTIONS: { value: ConstructionQuality; label: string; hint: string }[] = [
  { value: "standard", label: "Standard", hint: "Everyday finishes" },
  { value: "premium", label: "Premium", hint: "Branded fittings" },
  { value: "luxury", label: "Luxury", hint: "Imported materials" },
];

export default function QualitySelector({ value, onChange }: QualitySelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-4 transition-all duration-300 ${
            value === opt.value
              ? "border-gold bg-gold/10 text-gold"
              : "border-white/10 text-ink-secondary hover:border-white/25"
          }`}
        >
          <span className="text-sm font-semibold">{opt.label}</span>
          <span className="text-[11px] text-ink-muted">{opt.hint}</span>
        </button>
      ))}
    </div>
  );
}
