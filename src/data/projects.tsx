import CartToPressDemo from "../assets/carttopress-demo.webp";
import DashboardPicture from "../components/Projects/DashboardPicture";
import PressPicture from "../components/Projects/PressPicture";
import type { ProjectType } from "../types/types";

export const PROJECTS: ProjectType[] = [
  {
    title: "CartToPress",
    description:
      "Online ordering for print shops, with live PDF proofs and job tickets.",
    tags: ["React", "Node.js", "PostgreSQL", "AWS"],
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
  }
];
