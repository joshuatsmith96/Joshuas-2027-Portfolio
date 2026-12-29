import DeskPhoto from "../../assets/placeholder-desk.svg";

const STRENGTHS = [
  {
    title: "I explain things in plain words.",
    proof:
      "I’ve tutored people in web development and handled requests from across a whole company.",
  },
  {
    title: "I keep things running.",
    proof:
      "I manage 24 online storefronts at Wallace Carlson and maintained the main website at Midwest Veterinary Supply.",
  },
];

export default function WorkingWithMe() {
  return (
    <section
      aria-labelledby="working-with-me-title"
      className="grid gap-10 px-6 py-24 lg:grid-cols-2 lg:items-center lg:gap-14"
    >
      <div>
        <h2
          id="working-with-me-title"
          className="text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]"
        >
          One person, from
          <br />
          first sketch to launch
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
          I design in Figma, build in React and Node.js, and put the finished
          work online with AWS and Docker. You deal with one person the whole
          way.
        </p>
        <ul className="mt-6 grid gap-5">
          {STRENGTHS.map(({ title, proof }) => (
            <li key={title}>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
                {proof}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <img
        src={DeskPhoto}
        alt="Josh working at a desk"
        width={1200}
        height={800}
        loading="lazy"
        className="aspect-3/2 w-full rounded-2xl object-cover"
      />
    </section>
  );
}
