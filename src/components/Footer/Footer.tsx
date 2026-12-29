const LINK_STYLE = "font-semibold underline underline-offset-4 hover:no-underline";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="mt-16 bg-linear-to-r from-[#5b8cff] to-[#2fe3cf] text-[#04121c]"
    >
      <div className="mx-auto flex w-full max-w-[1450px] flex-wrap items-end justify-between gap-x-12 gap-y-6 px-6 py-16 sm:px-14 lg:px-26">
        <div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]">
            Let’s talk
          </h2>
          <a
            href="mailto:joshuatsmith0li@gmail.com"
            className={`${LINK_STYLE} text-lg wrap-anywhere sm:text-2xl`}
          >
            joshuatsmith0li@gmail.com
          </a>
        </div>
        <div className="flex gap-6">
          <a
            href="https://github.com/joshuatsmith96"
            target="_blank"
            rel="noreferrer"
            className={LINK_STYLE}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/joshua-s-90680119b"
            target="_blank"
            rel="noreferrer"
            className={LINK_STYLE}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
