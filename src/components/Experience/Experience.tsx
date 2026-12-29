import { JOBS } from "../../data/jobs";
import Section from "../Section";

export default function Experience() {
  return (
    <Section id="experience" title="Relevant Experience">
      <ul className="rounded-2xl border border-[#d5deed] bg-white px-5 py-1.5 sm:px-8 dark:border-[#22304a] dark:bg-[#0f1522]">
        {JOBS.map(({ company, dates, role, summary }) => (
          <li
            key={company}
            className="grid gap-x-10 gap-y-2 border-t border-[#d5deed] py-6 first:border-t-0 lg:grid-cols-[2fr_3fr] dark:border-[#22304a]"
          >
            <div>
              <h3 className="text-lg font-bold">{company}</h3>
              <p className="text-[#0b6f69] dark:text-[#8fe9e0]">{dates}</p>
            </div>
            <div>
              <p className="font-semibold">{role}</p>
              <p className="leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
                {summary}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
