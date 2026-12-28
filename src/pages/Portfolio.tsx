import Page from "../components/Page";
import Navigation from "../components/Navigation/Navigation";
import Header from "../components/Header";
import Services from "../components/Services/Services";
import Section from "../components/Section";

export default function Portfolio() {
  return (
    <Page>
      <Navigation />
      <Header />
      <Services />
      <Section id="projects" title="Projects">
        <p>Projects go here.</p>
      </Section>
      <Section id="experience" title="Experience">
        <p>Experience goes here.</p>
      </Section>
    </Page>
  );
}
