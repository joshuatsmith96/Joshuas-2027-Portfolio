import { Link } from "react-router";
import type { ProjectType } from "../../types/types";
import Tag from "../Tag";

const LINK_STYLE =
  "font-semibold text-[#0b6f69] underline underline-offset-4 hover:no-underline dark:text-[#8fe9e0]";

export default function ProjectCard({
  title,
  description,
  tags,
  picture,
  caseStudy,
  site,
}: ProjectType) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#d5deed] bg-white dark:border-[#22304a] dark:bg-[#0f1522]">
      <div className="h-62 overflow-hidden border-b border-[#d5deed] dark:border-[#22304a]">
        {picture}
      </div>
      <div className="flex grow flex-col gap-4 p-6">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
        <p className="grow leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
          {description}
        </p>
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
          <Link to={`/projects/${caseStudy}`} className={LINK_STYLE}>
            Case study<span className="sr-only">: {title}</span>
          </Link>
          {site && (
            <a href={site} target="_blank" rel="noreferrer" className={LINK_STYLE}>
              Visit site<span className="sr-only">: {title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
