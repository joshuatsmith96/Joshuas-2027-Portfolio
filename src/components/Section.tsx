import type { ReactNode } from "react";

type SectionProps = {
  /** To show a section in the menu, add its id to LINKS in Navigation/links.ts. */
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-6 py-16">
      <h2 id={`${id}-title`} className="mb-8 text-3xl font-bold tracking-tight text-balance sm:text-[2.75rem] sm:leading-[1.1]">
        {title}
      </h2>
      {children}
    </section>
  );
}
