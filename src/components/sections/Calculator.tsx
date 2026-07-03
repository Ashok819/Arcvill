import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineCalculator,
  HiOutlineCube,
  HiOutlineSquares2X2,
  HiOutlineArchiveBox,
  HiOutlineViewColumns,
  HiOutlineTruck,
  HiOutlineUserGroup,
  HiOutlineCalendarDays,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import QualitySelector from "@/components/calculator/QualitySelector";
import ResultCard from "@/components/calculator/ResultCard";
import Reveal from "@/components/ui/Reveal";
import {
  calculateConstructionEstimate,
  formatINR,
  formatNumber,
} from "@/utils/costCalculator";
import type { CalculatorInputs, CalculatorResult, ConstructionQuality } from "@/types";

const DEFAULT_INPUTS: CalculatorInputs = {
  builtUpArea: 2000,
  floors: 2,
  quality: "premium",
};

export default function Calculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    setResult(calculateConstructionEstimate(inputs));
  };

  const updateField = <K extends keyof CalculatorInputs>(
    key: K,
    value: CalculatorInputs[K]
  ) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section id="calculator" className="py-28 md:py-36 bg-base relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gold/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="container-arcvil relative">
        <SectionHeading
          align="center"
          eyebrow="Plan Your Budget"
          title="Construction Cost Calculator"
          description="Get an instant, indicative estimate of your project's cost, materials and timeline."
        />

        <Reveal delay={0.2}>
          <div className="mt-16 max-w-5xl mx-auto card-glass p-6 md:p-10 lg:p-14 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Inputs */}
              <div className="flex flex-col gap-8">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label htmlFor="area" className="text-sm text-ink-secondary">
                      Built-up Area
                    </label>
                    <span className="text-gold font-display text-lg">
                      {formatNumber(inputs.builtUpArea)} sq.ft
                    </span>
                  </div>
                  <input
                    id="area"
                    type="range"
                    min={500}
                    max={10000}
                    step={100}
                    value={inputs.builtUpArea}
                    onChange={(e) => updateField("builtUpArea", Number(e.target.value))}
                    className="w-full accent-[#C8A04A] h-1.5 rounded-full bg-white/10 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-ink-muted mt-2">
                    <span>500 sq.ft</span>
                    <span>10,000 sq.ft</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label htmlFor="floors" className="text-sm text-ink-secondary">
                      Number of Floors
                    </label>
                    <span className="text-gold font-display text-lg">{inputs.floors}</span>
                  </div>
                  <input
                    id="floors"
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={inputs.floors}
                    onChange={(e) => updateField("floors", Number(e.target.value))}
                    className="w-full accent-[#C8A04A] h-1.5 rounded-full bg-white/10 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-ink-muted mt-2">
                    <span>1 Floor</span>
                    <span>6 Floors</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-ink-secondary mb-3 block">
                    Construction Quality
                  </label>
                  <QualitySelector
                    value={inputs.quality}
                    onChange={(q: ConstructionQuality) => updateField("quality", q)}
                  />
                </div>

                <button onClick={handleCalculate} className="btn-gold w-full mt-2">
                  <HiOutlineCalculator size={20} />
                  Calculate Estimate
                </button>
              </div>

              {/* Outputs */}
              <div className="flex flex-col">
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="rounded-xl bg-gold-gradient p-6">
                        <span className="text-base/70 text-xs uppercase tracking-widest2">
                          Estimated Project Cost
                        </span>
                        <div className="font-display text-3xl md:text-4xl text-base font-semibold mt-1">
                          {formatINR(result.estimatedCost)}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <ResultCard icon={HiOutlineArchiveBox} label="Cement" value={formatNumber(result.cement)} unit="bags" delay={0.05} />
                        <ResultCard icon={HiOutlineCube} label="Steel" value={formatNumber(result.steel)} unit="kg" delay={0.1} />
                        <ResultCard icon={HiOutlineSquares2X2} label="Bricks" value={formatNumber(result.bricks)} unit="units" delay={0.15} />
                        <ResultCard icon={HiOutlineViewColumns} label="Sand" value={formatNumber(result.sand)} unit="cu.ft" delay={0.2} />
                        <ResultCard icon={HiOutlineTruck} label="Aggregate" value={formatNumber(result.aggregate)} unit="cu.ft" delay={0.25} />
                        <ResultCard icon={HiOutlineUserGroup} label="Labour Cost" value={formatINR(result.labour)} delay={0.3} />
                      </div>

                      <ResultCard
                        icon={HiOutlineCalendarDays}
                        label="Estimated Timeline"
                        value={`${result.timelineMonths}`}
                        unit="months"
                        delay={0.35}
                      />

                      <p className="text-ink-muted text-[11px] leading-relaxed">
                        * This is an indicative estimate for planning purposes based on
                        standard regional rates. Final quotations are provided after a
                        detailed site assessment.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center text-center gap-4 py-16 border border-dashed border-white/10 rounded-xl"
                    >
                      <HiOutlineBanknotes className="text-gold text-4xl" />
                      <p className="text-ink-secondary text-sm max-w-xs">
                        Adjust the inputs and click{" "}
                        <span className="text-gold">Calculate Estimate</span> to see
                        your project's projected cost and material breakdown.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
