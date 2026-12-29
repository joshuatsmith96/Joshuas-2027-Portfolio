import Header from "../components/Header";
import Services from "../components/Services/Services";
import WorkingWithMe from "../components/WorkingWithMe/WorkingWithMe";
import Section from "../components/Section";
import SkillGrid from "../components/Skills/SkillGrid";
import Projects from "../components/Projects/Projects";
import Experience from "../components/Experience/Experience";
import { SKILLS } from "../data/skills";

export default function Portfolio() {
  return (
    <>
      <Header />
      <Services />
      <WorkingWithMe />
      <Section id="skills" title="Skills">
        <SkillGrid groups={SKILLS} />
      </Section>
      <Projects />
      <Experience />
    </>
  );
}
