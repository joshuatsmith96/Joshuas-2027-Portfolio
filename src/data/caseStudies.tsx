import CartToPressImage from '../components/CaseStudy/CartToPressImage'
import CartToPressImage2 from '../components/CaseStudy/CartToPressImage2'
import type { CaseStudyType } from "../types/types";

export const CASE_STUDIES: Record<string, CaseStudyType> = {
  carttopress: {
    name: "CartToPress",
    intro:
      "CartToPress is a web-to-print platform for print shops. Each shop gets its own storefronts, where business customers order printed items such as business cards, booklets and signs, personalize them from templates and send them for approval. The shop then runs the work through production, from automatic preflight and imposition to shipping. I designed the product, directed and checked the build, tested it against real print jobs, and run it in production.",
    site: "https://carttopress.com",
    screenshot: <CartToPressImage />,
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
    photo: <CartToPressImage2 />,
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
};
