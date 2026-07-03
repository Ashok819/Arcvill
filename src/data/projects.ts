import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "villa-serrano",
    title: "Villa Serrano",
    category: "Residential",
    location: "Alibaug, Maharashtra",
    area: "8,200 sq.ft",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    size: "large",
  },
  {
    id: "meridian-offices",
    title: "Meridian Corporate Park",
    category: "Commercial",
    location: "Bengaluru, Karnataka",
    area: "42,000 sq.ft",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    size: "medium",
  },
  {
    id: "the-linden-house",
    title: "The Linden House",
    category: "Farmhouse",
    location: "Karjat, Maharashtra",
    area: "6,500 sq.ft",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
    size: "medium",
  },
  {
    id: "amber-residence-interiors",
    title: "Amber Residence Interiors",
    category: "Interior",
    location: "Mumbai, Maharashtra",
    area: "3,100 sq.ft",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
    size: "small",
  },
  {
    id: "stonebridge-villa",
    title: "Stonebridge Villa",
    category: "Residential",
    location: "Goa",
    area: "7,400 sq.ft",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    size: "small",
  },
  {
    id: "azure-tower",
    title: "Azure Business Tower",
    category: "Commercial",
    location: "Pune, Maharashtra",
    area: "65,000 sq.ft",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    size: "large",
  },
];

export const PROJECT_FILTERS: Array<Project["category"] | "All"> = [
  "All",
  "Residential",
  "Commercial",
  "Farmhouse",
  "Interior",
];
