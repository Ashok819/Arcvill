import {
  HiOutlineAcademicCap,
  HiOutlineSparkles,
  HiOutlineClock,
  HiOutlineCurrencyRupee,
} from "react-icons/hi2";
import type { WhyChooseItem } from "@/types";

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    icon: HiOutlineAcademicCap,
    title: "Experienced Engineers",
    description:
      "A senior team of licensed architects and structural engineers with over a decade of build experience each.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Quality Materials",
    description:
      "We source only certified, tested materials from trusted vendors — never a compromise on structural integrity.",
  },
  {
    icon: HiOutlineClock,
    title: "On-Time Delivery",
    description:
      "Rigorous project scheduling and daily site tracking keep every build on schedule, milestone by milestone.",
  },
  {
    icon: HiOutlineCurrencyRupee,
    title: "Transparent Pricing",
    description:
      "Itemized quotations with no hidden costs — you approve every rupee before it's spent on your project.",
  },
];
