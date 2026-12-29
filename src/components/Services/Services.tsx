import ServiceItem, { type Service } from "./ServiceItem";

const SERVICES: Service[] = [
  {
    title: "Take manual work off your team",
    description:
      "I connect the systems you already use, so nobody has to carry information from one to the other.",
    result: "0 tickets",
    proof:
      "printed by hand. At Wallace Carlson Printing, sales reps used to print each online order and walk it to the press. Now it happens on its own.",
  },
  {
    title: "Put the answers in one place",
    description:
      "I build dashboards that pull scattered records onto one screen and only show people what they’re allowed to see.",
    result: "10 to 15 people",
    proof:
      "use the sales dashboard I built at Wallace Carlson to check their customers, orders and late jobs.",
  },
  {
    title: "Make new software work with old",
    description:
      "Your older systems don’t have to go. I can link a modern site or tool to the database behind them.",
    result: "No paid API",
    proof:
      "needed to read Wallace Carlson’s Pace system. At Midwest Veterinary Supply, I helped connect the online store to an old AS/400.",
  },
  {
    title: "Make your online store faster to run",
    description:
      "I build the store your customers see and the tools your staff use to keep it up to date.",
    result: "30 minutes to 30 seconds",
    proof:
      "Finding ways to cut time on repetitive tasks. I helped create a way to batch-upload products instead of doin one at at time using storefront APIs.",
  },
];

export default function Services() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-6 py-24 mt-20">
      <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
        <h2
          id="about-title"
          className="text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]"
        >
          What I can do
          <br />
          for your company
        </h2>
        <p className="text-lg leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
          I look for what slows a team down, then design and build the fix, from
          the screen people use to the database behind it. I’ve done it for
          salespeople, press operators and veterinary technicians.
        </p>
      </div>
      <ul>
        {SERVICES.map((service) => (
          <ServiceItem key={service.title} {...service} />
        ))}
      </ul>
    </section>
  );
}
