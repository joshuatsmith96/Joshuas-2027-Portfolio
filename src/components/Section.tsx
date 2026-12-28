import type { ReactNode } from "react";

type SectionProps = {
  /** Must match an id in the LINKS list in Navigation.tsx. */
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="min-h-[80vh] px-6 py-24">
      <h2 id={`${id}-title`} className="mb-8 text-4xl font-bold">
        {title}
      </h2>
      {children}
    </section>
  );
}
