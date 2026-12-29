import CartToPressDemo from "../assets/project-images/carttopress-demo.webp";
import AIFactChecker from "../assets/project-images/AI Fact Checker.png";
import PLMHubImage from "../assets/project-images/PLMHub.png";
import TrackEImage from "../assets/project-images/Track-E.png";
import type { ProjectType } from "../types/types";

export const PROJECTS: ProjectType[] = [
  {
    title: "CartToPress",
    description:
      "Online ordering for print shops, with live PDF proofs and job tickets.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS"],
    picture: (
      <img
        src={CartToPressDemo}
        alt="CartToPress demo storefront with a banner of printed brochures and business cards"
        loading="lazy"
        className="size-full object-cover object-top-left"
      />
    ),
    caseStudy: "carttopress",
    site: "https://carttopress.com",
  },
  {
    title: "Track-E",
    description:
      "A Trello-like management system.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    picture: (
      <img
        src={TrackEImage}
        alt="Track E website image"
        loading="lazy"
        className="size-full object-cover object-top-left"
      />
    ),
    caseStudy: "tracke",
    site: "https://track-e.joshuasportfolio.org/"
  },
  {
    title: "AI Fact Checker",
    description:
      "A fact-checking system that utilizes OpenAI's API to fact check prompts.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    picture: (
      <img
        src={AIFactChecker}
        alt="AI Fact checking website"
        loading="lazy"
        className="size-full object-cover object-top-left"
      />
    ),
    caseStudy: "aifactchecker",
    site: "https://aifactchecker.joshuasportfolio.org/"
  },
  {
    title: "Project Lifecycle Management (PLM) Hub",
    description:
      "A system for project lifecycle management.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "OpenAI"],
    picture: (
      <img
        src={PLMHubImage}
        alt="PLM Hub Image"
        loading="lazy"
        className="size-full object-cover object-top-left"
      />
    ),
    caseStudy: "carttopress",
  },
];
