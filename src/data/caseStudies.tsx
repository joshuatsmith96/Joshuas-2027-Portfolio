import ExamplePhoto from "../components/CaseStudy/ExamplePhoto";
import ExampleScreenshot from "../components/CaseStudy/ExampleScreenshot";
import type { CaseStudyType } from "../types/types";

export const CASE_STUDIES: Record<string, CaseStudyType> = {
  example: {
    name: "Project name",
    intro:
      "Example intro: a booking app for a community garden. Neighbors pick a plot, sign up for shifts and share tools. Use two or three sentences to say what it does, who it helps and what your part was.",
    site: "https://example.com",
    screenshot: <ExampleScreenshot />,
    steps: [
      {
        title: "Pick a plot",
        text: "Example step: a neighbor opens the garden map and taps a free plot.",
      },
      {
        title: "Book",
        text: "Example step: they choose a season and confirm by email.",
      },
      {
        title: "Plan",
        text: "Example step: the app suggests what to plant each month.",
      },
      {
        title: "Share",
        text: "Example step: extra vegetables go on a list the whole garden can see.",
      },
    ],
    features: [
      {
        title: "Feature one",
        text: "Example: a map of every plot, with its size, how much sun it gets and who looks after it.",
      },
      {
        title: "Feature two",
        text: "Example: reminders when a plot needs water.",
      },
      {
        title: "Feature three",
        text: "Example: a shift calendar volunteers can edit themselves.",
      },
      {
        title: "Feature four",
        text: "Example: a sign-out list for shared tools.",
      },
    ],
    reason:
      "Example: the garden kept its sign-up sheet on paper, and two people often ended up with the same plot.",
    photo: <ExamplePhoto />,
    questions: [
      {
        question: "Did you write all the code yourself?",
        answer:
          "Example answer: say which parts you wrote, which parts you had help with and who or what helped. If you used AI tools, name them, list what they did and explain how you checked the work. Link to the code if it is public, so people can look for themselves.",
      },
      {
        question: "What was the hardest part?",
        answer:
          "Example answer: one problem, what you tried first and what worked.",
      },
      {
        question: "What would you do differently?",
        answer:
          "Example answer: one change you would make if you started again.",
      },
    ],
    stack: [
      {
        area: "Front end",
        skills: ["Framework", "Language", "Build tool", "Styling"],
      },
      { area: "Back end", skills: ["Runtime", "Server", "Database"] },
      { area: "Services", skills: ["Email", "Maps", "Payments"] },
      {
        area: "Hosting",
        skills: ["Host", "Containers", "Web server", "Storage", "Deployment"],
      },
    ],
  },
};
