import type { IconType } from "react-icons";
import { motion } from "framer-motion";

interface ResultCardProps {
  icon: IconType;
  label: string;
  value: string;
  unit?: string;
  delay?: number;
}

export default function ResultCard({ icon: Icon, label, value, unit, delay = 0 }: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-4"
    >
      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
        <Icon className="text-gold text-lg" />
      </div>
      <div className="flex flex-col">
        <span className="text-ink-muted text-xs">{label}</span>
        <span className="text-ink-primary font-display text-lg">
          {value}
          {unit && <span className="text-ink-muted text-xs ml-1">{unit}</span>}
        </span>
      </div>
    </motion.div>
  );
}
