import {
  HiOutlineHomeModern,
  HiOutlineCube,
  HiOutlineWrenchScrewdriver,
  HiOutlinePaintBrush,
  HiOutlineDocumentCheck,
  HiOutlineClipboardDocumentList,
} from "react-icons/hi2";
import type { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "architecture-design",
    icon: HiOutlineHomeModern,
    title: "Architecture Design",
    description:
      "Bespoke architectural concepts that balance form, function and site context — from first sketch to detailed working drawings.",
    tags: ["Concept Design", "3D Visualization", "Working Drawings"],
  },
  {
    id: "structural-engineering",
    icon: HiOutlineCube,
    title: "Structural Engineering",
    description:
      "Precision structural analysis and design ensuring every build is safe, efficient and engineered to last generations.",
    tags: ["RCC Design", "Seismic Analysis", "Load Calculations"],
  },
  {
    id: "construction",
    icon: HiOutlineWrenchScrewdriver,
    title: "Construction",
    description:
      "Turnkey construction execution with in-house teams, premium materials and rigorous quality control at every stage.",
    tags: ["Turnkey Build", "Quality Control", "On-Site Supervision"],
  },
  {
    id: "interior-design",
    icon: HiOutlinePaintBrush,
    title: "Interior Design",
    description:
      "Interiors that elevate everyday living — curated materials, custom furniture and lighting designed as a single composition.",
    tags: ["Space Planning", "Custom Furniture", "Lighting Design"],
  },
  {
    id: "planning-approval",
    icon: HiOutlineDocumentCheck,
    title: "Planning Approval",
    description:
      "End-to-end liaison with municipal authorities to secure approvals, permits and compliance without delays.",
    tags: ["Municipal Liaison", "Permits", "Compliance"],
  },
  {
    id: "project-management",
    icon: HiOutlineClipboardDocumentList,
    title: "Project Management",
    description:
      "Dedicated project managers coordinating architects, engineers and contractors to deliver on time, every time.",
    tags: ["Timeline Control", "Vendor Coordination", "Budget Tracking"],
  },
];
