import type { IconType } from "react-icons";

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  icon: IconType;
  title: string;
  description: string;
  tags: string[];
}

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Farmhouse"
  | "Interior";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  area: string;
  year: string;
  image: string;
  size: "large" | "medium" | "small";
}

export interface WhyChooseItem {
  icon: IconType;
  title: string;
  description: string;
}

export interface Statistic {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  project: string;
  quote: string;
  rating: number;
  avatar: string;
}

export type ConstructionQuality = "standard" | "premium" | "luxury";

export interface CalculatorInputs {
  builtUpArea: number;
  floors: number;
  quality: ConstructionQuality;
}

export interface CalculatorResult {
  estimatedCost: number;
  cement: number;
  steel: number;
  bricks: number;
  sand: number;
  aggregate: number;
  labour: number;
  timelineMonths: number;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}
