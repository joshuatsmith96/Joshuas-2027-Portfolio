import Page from "../components/Page";
import Navigation from "../components/Navigation/Navigation";
import Header from "../components/Header";
import Section from "../components/Section";

export default function Portfolio() {
  return (
    <Page>
      <Navigation />
      <Header />
      <Section id="about" title="About me">
        <p>About goes here.</p>
      </Section>
      <Section id="projects" title="Projects">
        <p>Projects go here.</p>
      </Section>
      <Section id="experience" title="Experience">
        <p>Experience goes here.</p>
      </Section>
    </Page>
  );
}
