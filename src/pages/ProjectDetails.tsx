import { Link, useParams } from "react-router";
import Section from "../components/Section";
import SkillGrid from "../components/Skills/SkillGrid";
import { CASE_STUDIES } from "../data/caseStudies";
import NotFound from "./NotFound";

const STEP_COLORS = ["#5b8cff", "#4da9f0", "#3ec6e0", "#2fe3cf"];
const SOFT_TEXT = "leading-relaxed text-[#475673] dark:text-[#b8c5dc]";
const CARD =
  "rounded-2xl border border-[#d5deed] bg-white dark:border-[#22304a] dark:bg-[#0f1522]";

export default function ProjectDetails() {
  const { slug = "" } = useParams();
  const study = Object.hasOwn(CASE_STUDIES, slug) ? CASE_STUDIES[slug] : null;

  if (!study) return <NotFound />;

  return (
    <>
      <header className="px-6 pt-14 pb-12">
        <div className="mb-10 grid gap-x-14 gap-y-5 lg:grid-cols-2 lg:items-end flex flex-row justify-between">
          <div>
            <Link
              to="/#projects"
              className="font-semibold text-[#0b6f69] underline underline-offset-4 hover:no-underline dark:text-[#8fe9e0]"
            >
              Back to projects
            </Link>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
              {study.name}
            </h1>
          </div>
          <div className="flex flex-col items-end">
            {study.site && (
              <a
                href={study.site}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-linear-to-r from-[#5b8cff] to-[#2fe3cf] px-7 py-3 font-bold text-[#04121c]"
              >
                Visit the site
              </a>
            )}
          </div>
        </div>
        <div className="rounded-3xl bg-linear-to-br from-[#5b8cff] to-[#2fe3cf] p-1 shadow-[0_0_90px_rgba(64,140,255,0.18)]">
          <div className="overflow-hidden rounded-[1.25rem]">{study.screenshot}</div>
        </div>
      </header>

      <Section id="what-it-is" title="What is it?">
        <p className={`text-lg ${SOFT_TEXT}`}>{study.intro}</p>
      </Section>

      <Section id="how-it-works" title="How it works, step by step">
        <ol className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {study.steps.map(({ title, text }, index) => (
            <li
              key={title}
              style={{ borderColor: STEP_COLORS[index % STEP_COLORS.length] }}
              className="border-t-4 pt-4"
            >
              <h3 className="mb-1.5 text-xl font-bold">{title}</h3>
              <p className={SOFT_TEXT}>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="features" title="What’s in it">
        <ul className="grid gap-4 lg:grid-cols-2">
          {study.features.map(({ title, text }) => (
            <li key={title} className={`${CARD} p-6`}>
              <h3 className="mb-1.5 text-xl font-bold">{title}</h3>
              <p className={SOFT_TEXT}>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section
        aria-labelledby="reason-title"
        className="grid gap-10 px-6 py-16 lg:grid-cols-2 lg:items-center lg:gap-14"
      >
        <div>
          <h2
            id="reason-title"
            className="mb-4 text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]"
          >
            Why I built it
          </h2>
          <p className={`text-lg ${SOFT_TEXT}`}>{study.reason}</p>
        </div>
        <div className="overflow-hidden rounded-2xl">{study.photo}</div>
      </section>

      <Section id="questions" title="Questions you might ask">
        <dl className={`${CARD} px-5 py-1.5 sm:px-8`}>
          {study.questions.map(({ question, answer }) => (
            <div
              key={question}
              className="grid gap-x-10 gap-y-2 border-t border-[#d5deed] py-6 first:border-t-0 lg:grid-cols-[2fr_3fr] dark:border-[#22304a]"
            >
              <dt className="text-lg font-bold">{question}</dt>
              <dd className={SOFT_TEXT}>{answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="stack" title="What it runs on">
        <SkillGrid groups={study.stack} />
      </Section>
    </>
  );
}
