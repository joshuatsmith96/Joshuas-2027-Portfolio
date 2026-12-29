import CartToPressImage from '../assets/project-images/CartToPress.png'
import VariableDataExample from '../assets/VariableDataExample.png'
import Img from '../components/Img';
import AIFactChecker from "../assets/project-images/AI Fact Checker.png";
import TrackEImage from "../assets/project-images/Track-E.png";
import PLMHubImage from "../assets/project-images/PLMHub.png"
import type { CaseStudyType } from "../types/types";

export const CASE_STUDIES: Record<string, CaseStudyType> = {
  carttopress: {
    name: "CartToPress",
    intro:
      "CartToPress is a web-to-print platform for print shops. Each shop gets its own storefronts, where business customers order printed items such as business cards, booklets and signs, personalize them from templates and send them for approval. The shop then runs the work through production, from automatic preflight and imposition to shipping. I designed the product, directed and checked the build, tested it against real print jobs, and run it in production.",
    site: "https://carttopress.com",
    screenshot: <Img src={CartToPressImage} alt="CartToPress website image"/>,
    steps: [
      {
        title: "Set up the shop",
        text: "The print shop adds its products, prices, presses and production tickets, then builds a branded storefront for each business customer.",
      },
      {
        title: "Customers order",
        text: "Customers fill in a template or upload their own PDF, preview the finished proof and check out with a card or on account.",
      },
      {
        title: "Approve",
        text: "Orders that need sign-off go to the customer's approvers, with reminder emails when an order waits too long.",
      },
      {
        title: "Produce and ship",
        text: "Each order becomes a job ticket with a preflight report and an imposed press sheet. The shop moves it through printing, finishing and shipping, and the customer follows along.",
      },
    ],
    features: [
      {
        title: "Personalized templates",
        text: "Customers type their details into a template, such as a name, title and phone number, and see a print-ready PDF proof before they order. Batch orders take a spreadsheet of names.",
      },
      {
        title: "Automatic preflight",
        text: "Uploaded PDFs are checked against the product's ticket for size, bleed, colours, fonts and image resolution, so prepress staff only look at files with problems.",
      },
      {
        title: "Imposition",
        text: "Pages are laid out on the press sheet automatically: step and repeat, n-up, cut and stack, and saddle-stitched booklets with creep. Crop, fold and registration marks and colour bars are optional.",
      },
      {
        title: "Shop management",
        text: "Approvals, cost centres, stock, shipping methods, sales tax through Stripe Tax, order cancellations and refunds, staff permissions and English and Spanish, with many shops on one platform.",
      },
    ],
    reason:
      "I work in printing. Business customers order through web-to-print storefronts, and the tools I used were slow, hard to set up and left prepress checking every file by hand. I wanted a system with simpler tools that does the repetitive checks itself, so shops spend their time printing instead.",
    photo: <Img src={VariableDataExample} alt="CartToPress website image"/>,
    questions: [
      {
        question: "Is there a live demo to view?",
        answer:
          "Absolutely! Send me an email and I will happily create demo credentials for you.",
      },
      {
        question: "Did you write all the code yourself?",
        answer:
          "The application structure and intial build was created by me, while AI was used to test, fix bugs, streamline, and enhance what was already built. The variable data program has been a work in progress for the better part of a couple years.",
      },
      {
        question: "What was the hardest part?",
        answer:
          "Getting imposition right. My first business card sheets looked fine but had lost their bleed, because the system treated the card's flat size as if it already included the bleed. Fixing it meant working through how flat size, finished size, bleed and a PDF's trim box relate. Then I researched which printer's marks every job needs and which are only for some presses. Now each piece keeps its full bleed, the sheet carries proper trim boxes, and the optional marks are settings instead of guesses.",
      },
      {
        question: "What would you do differently?",
        answer:
          "I'd test with real customer files from the first day. Several problems only showed up when I ran actual print jobs through the system, and catching them earlier would have saved rework.",
      },
    ],
    stack: [
      {
        area: "Front end",
        skills: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      },
      {
        area: "Back end",
        skills: ["Node.js", "Express", "PostgreSQL", "pdf-lib", "Poppler"],
      },
      {
        area: "Services",
        skills: ["Stripe (payments, subscriptions, tax)", "Amazon SES (email)"],
      },
      {
        area: "Hosting",
        skills: ["AWS Lightsail", "Docker", "Caddy", "Amazon S3 (backups)", "Route 53", "GitHub Actions"],
      },
    ],
  },
  aifactchecker: {
    name: "AI Fact Checker",
    intro:
      "AI Fact Checker is a web app that takes a claim and returns a structured breakdown: a verdict, a confidence score, supporting facts grouped by topic and a list of sources. It runs on Google's Gemini 2.5 Flash model. I built the React front end and the small Express server that talks to Gemini, as a proof of concept for adding AI to a full-stack app at no running cost.",
    site: "https://aifactchecker.joshuasportfolio.org",
    screenshot: <Img src={AIFactChecker} alt="AI Fact Checker home page with a claim typed into the search box"/>,
    steps: [
      {
        title: "Enter a claim",
        text: "The user types a statement or question into a single search box.",
      },
      {
        title: "Send it to the server",
        text: "The front end passes the claim to an Express server, which keeps the Gemini API key out of the browser.",
      },
      {
        title: "Ask Gemini",
        text: "The server wraps the claim in fact-checking instructions and an example of the exact JSON it wants back, then sends it to Gemini.",
      },
      {
        title: "Read the breakdown",
        text: "The answer appears as a verdict with a confidence score, expandable groups of facts and links to sources.",
      },
    ],
    features: [
      {
        title: "Verdict and confidence",
        text: "Each result opens with a plain verdict, such as Partially True, next to the model's own confidence as a percentage.",
      },
      {
        title: "Facts grouped by topic",
        text: "Supporting facts are short standalone statements, sorted into categories that expand one at a time.",
      },
      {
        title: "Structured AI output",
        text: "The prompt includes a sample response for Gemini to copy. The server strips any code formatting and checks that the reply is valid JSON before the page sees it.",
      },
      {
        title: "Stays on task",
        text: "Gemini is told to act only as a fact checker. Unrelated or inappropriate questions should come back as an error message instead of a chat reply.",
      },
    ],
    // CONFIRM: based on the goals in the repo's README.
    reason:
      "I wanted to learn how to bring AI into a full-stack app without paying for it. Fact checking was a good test, because the answer has to come back as organized data a page can display, not a block of chat text. The project uses Gemini's free tier, so it stays free to run and experiment with.",
    // TODO: swap in a screenshot of a results page.
    photo: <Img src={AIFactChecker} alt="AI Fact Checker home page with a claim typed into the search box"/>,
    questions: [
      {
        question: "Is there a live demo to view?",
        answer:
          "Yes, and it needs no account. It runs on free-tier services, so the first search can take a while to load.",
      },
      {
        question: "Can I rely on the results?",
        answer:
          "Not for anything important. It's a proof of concept, and the answers come from the AI model's own knowledge, so facts and source links can be wrong or out of date. The site says so at the top of the page.",
      },
      {
        question: "Did you write all the code yourself?",
        // CONFIRM: add whether you used AI tools, and for what. The repo only shows who committed.
        answer:
          "I'm the only contributor, and the code is public on my GitHub, so you can look for yourself.",
      },
      {
        question: "What was the hardest part?",
        // CONFIRM: inferred from how much of the server code deals with this.
        answer:
          "Getting the AI to answer in the same shape every time. The page needs a verdict, facts and sources in fixed places, but a language model can phrase its reply any way it likes. Giving it a full example to copy, removing stray formatting and rejecting anything that isn't valid JSON made the replies usable.",
      },
      {
        question: "What would you do differently?",
        // CONFIRM: a real gap in the code, but the choice is yours.
        answer:
          "I'd connect Gemini to live web search. Right now the prompt asks for current, real sources, but the model has no way to look them up. Search results would give each fact a source that people can open and check.",
      },
    ],
    stack: [
      {
        area: "Front end",
        skills: ["React", "TypeScript", "Vite", "Material UI"],
      },
      {
        area: "Back end",
        skills: ["Node.js", "Express"],
      },
      {
        area: "Services",
        skills: ["Google Gemini 2.5 Flash (AI)"],
      },
      {
        area: "Hosting",
        skills: ["Render"],
      },
    ],
  },
  tracke: {
    name: "Track-E",
    intro:
      "Track-E is a task manager in the style of Trello. People sign in, create a board for each project, and break the work into lists of tasks they can check off. I built the whole app, from the React interface to the Express API, the MongoDB database and the sign-in.",
    site: "https://track-e.joshuasportfolio.org",
    screenshot: <Img src={TrackEImage} alt="Track-E board named House Chores with bathroom, bedroom and outdoor lists"/>,
    steps: [
      {
        title: "Sign in",
        text: "Users create an account with an email and password or continue with Google.",
      },
      {
        title: "Create a board",
        text: "Each project gets its own board. The home page shows every board with who created it and when it was last edited.",
      },
      {
        title: "Add lists and tasks",
        text: "Inside a board, users add lists and fill them with tasks.",
      },
      {
        title: "Keep it up to date",
        text: "Tasks are checked off as they're done. Clicking the name of a list or task edits it on the spot, and every change is saved to the database.",
      },
    ],
    features: [
      {
        title: "Private boards",
        text: "Clerk handles sign-in, and the server verifies the user's token on every board request, so people only see and change boards they belong to.",
      },
      {
        title: "Edit in place",
        text: "Click a list or task name to change it, press Enter to save or Escape to cancel. If a save fails, the old text comes back.",
      },
      {
        title: "Reusable dashboard",
        text: "I built the side menu and top bar as a separate component. Its name, logo, colors, links and extra slots are all set in one config file, so it can be dropped into another project.",
      },
      {
        title: "Works on phones",
        text: "On small screens the side menu becomes a slide-out drawer and the lists stack to full width.",
      },
    ],
    // CONFIRM: the repo describes what the app is, not why you started it.
    reason:
      "I wanted to build a complete app on the MERN stack, with real accounts and data that belongs to each user. A lightweight take on Trello was a good fit: the idea is familiar, but it still needs sign-in, permissions and nested data that can be edited at every level.",
    // TODO: swap in a second screenshot, such as the My Boards page or the mobile menu.
    photo: <Img src={TrackEImage} alt="Track-E board named House Chores with bathroom, bedroom and outdoor lists"/>,
    questions: [
      {
        question: "Is there a live demo to view?",
        answer:
          "Yes. Create a free account or sign in with Google to make your own boards. The server sleeps when nobody is using it, so the first load can take 30 seconds or more.",
      },
      {
        question: "Did you write all the code yourself?",
        // CONFIRM: add whether you used AI tools, and for what. The repo only shows who committed.
        answer:
          "I'm the only contributor, and I built it in small pull requests, one feature at a time. The code is public on my GitHub, so you can look for yourself.",
      },
      {
        question: "What was the hardest part?",
        // CONFIRM: inferred from a run of CORS and allowed-URL commits on November 3, 2025.
        answer:
          "Getting the front end and back end to trust each other once they were deployed. They live at different addresses, so the server has to allow the site for both browser requests and sign-in tokens, and even a stray slash at the end of a URL breaks it. I moved the list of allowed addresses into one environment variable that both checks read.",
      },
      {
        question: "What would you do differently?",
        // CONFIRM: real gaps in the code, but the choice is yours.
        answer:
          "I'd add drag and drop and shared boards. The database already stores an order for every list and task, and a list of members for every board, but the interface doesn't use either one yet.",
      },
    ],
    stack: [
      {
        area: "Front end",
        skills: ["React", "TypeScript", "Vite", "Material UI", "Framer Motion"],
      },
      {
        area: "Back end",
        skills: ["Node.js", "Express", "MongoDB", "Mongoose"],
      },
      {
        area: "Services",
        skills: ["Clerk (sign-in)"],
      },
      // TODO: add a Hosting group. The repo doesn't say where the app is hosted.
    ],
  },
  plmhub: {
    name: "Project Lifecycle Hub",
    intro:
      "Project Lifecycle Hub is a demo of a product lifecycle management (PLM) system. It gives a team one place to see every project, who leads it and what has to happen next, and it moves each project through five stages from planning to closeout. I designed the database and the interface, then built the React front end and the Express and PostgreSQL back end.",
    screenshot: <Img src={PLMHubImage} alt="Project Lifecycle Hub overview table listing a project with its type, status and next action"/>,
    steps: [
      {
        title: "Add a project",
        text: "An admin enters the project's name, lead, department and contact details. The system gives it an ID and sets up all five stages.",
      },
      {
        title: "See the overview",
        text: "The home page lists every project with its type, status, next required action and start date.",
      },
      {
        title: "Work through the stages",
        text: "Each project moves through planning, development, testing, deployment and closeout, with notes saved for each stage.",
      },
      {
        title: "Move forward or back",
        text: "Admins move a project to the next stage when it's ready, or send it back to the previous one if something needs more work.",
      },
    ],
    features: [
      {
        title: "Stage timeline",
        text: "A color-coded timeline shows which stages are complete, which one is active and which are still to come.",
      },
      {
        title: "Project details",
        text: "Each project has its own page with its lead, department, contacts and next action, all editable from one form.",
      },
      {
        title: "Role-based controls",
        text: "The interface changes with the user's role. Admins can edit, delete and move projects between stages, while read-only users don't see those controls. The demo uses a sample user in place of a real sign-in.",
      },
      {
        title: "Relational database",
        text: "Projects, stage definitions and stage records live in separate linked PostgreSQL tables, so every project keeps its own status and notes for each stage.",
      },
    ],
    // CONFIRM: the repo describes what the app does, not why you started it.
    reason:
      "I wanted to show how a business process with set stages can work as software: a project moves through a defined path, and what each person can do depends on their role. It was also a chance to plan a project properly, with a database diagram and a Figma design to build from.",
    // TODO: swap in a screenshot of a project page with the stage timeline.
    photo: <Img src={PLMHubImage} alt="Project Lifecycle Hub overview table listing a project with its type, status and next action"/>,
    questions: [
      {
        question: "Is there a live demo to view?",
        answer:
          "Not right now. The code is public on my GitHub, with setup steps for running it on your own computer.",
      },
      {
        question: "Is it finished?",
        answer:
          "No, it's a working demo of the main flow. Creating, editing and deleting projects, moving through stages and saving notes all use the database. The supplier and distributor details are sample data, and sign-in and file attachments aren't built yet.",
      },
      {
        question: "Did you write all the code yourself?",
        // CONFIRM: add whether you used AI tools, and for what. The repo only shows who committed.
        answer:
          "I'm the only contributor, and I built it in small pull requests, one feature at a time. The code is public on my GitHub, so you can look for yourself.",
      },
      {
        question: "What was the hardest part?",
        // CONFIRM: inferred from the December 11, 2025 commits.
        answer:
          "Making stages work in both directions. At first a new project only had its first stage, so there was nothing to move into. I changed project creation to set up all five stages at once, each with its own status. Moving forward or back then became a matter of updating two records.",
      },
      {
        question: "What would you do differently?",
        // CONFIRM: a real gap in the code, but the choice is yours.
        answer:
          "I'd build real accounts first. Roles only change what the interface shows, and the server doesn't check them. In a system people relied on, the server would have to enforce those rules.",
      },
    ],
    stack: [
      {
        area: "Front end",
        skills: ["React", "TypeScript", "Vite", "Material UI"],
      },
      {
        area: "Back end",
        skills: ["Node.js", "Express", "PostgreSQL"],
      },
      {
        area: "Design",
        skills: ["Figma", "Lucidchart"],
      },
    ],
  },
};
