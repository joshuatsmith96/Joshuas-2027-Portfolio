import "../App.css";
import Me from "../assets/me.png"
import { GlowPhoto } from "./GlowPhoto/GlowPhoto";
import { FloatingSkills } from "./FloatingSkills/FloatingSkills";
import { DownloadButton } from "./DownloadResumeButton/DownloadButton";
import Resume from '../assets/Josh Smith Resume.pdf'

export default function Header() {
  return (
    <div className="mt-12 flex flex-col items-center gap-16 px-6 xl:mt-25 xl:flex-row xl:justify-between xl:gap-24">
      {/* My name, title, and description as well as my resume download and links to socials. */}
      <div className="flex w-full max-w-150 flex-col gap-5">
        <h1 className="text-5xl font-bold sm:text-7xl xl:text-8xl">
          Hi, I'm
          <br />
          Josh Smith
        </h1>
        <h2 className="gradient-title-text text-3xl font-bold sm:text-5xl">
          Full-stack developer
        </h2>
        <p className="text-lg text-gray-600 sm:text-xl dark:text-gray-300">
          I solve everyday work problems with internal tools and online stores,
          built in React, TypeScript, Node.js and SQL. Based in Minnesota.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <DownloadButton fileName="Josh Smith Resume.pdf" href={Resume}>
            Download resume
          </DownloadButton>
          <a
            href="#projects"
            className="flex items-center justify-center rounded-full border border-gray-500 px-8 py-3"
          >
            See my work
          </a>
        </div>
        <div className="flex flex-wrap gap-3">
          <p className="font-semibold">Quick Links:</p>
          <a
            href="https://github.com/joshuatsmith96"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#0b6f69] underline underline-offset-4 hover:no-underline dark:text-[#8fe9e0]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/joshua-s-90680119b"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#0b6f69] underline underline-offset-4 hover:no-underline dark:text-[#8fe9e0]"
          >
            LinkedIn
          </a>
          <a
            href="mailto:joshuatsmith0li@gmail.com"
            className="font-semibold text-[#0b6f69] underline underline-offset-4 hover:no-underline dark:text-[#8fe9e0]"
          >
            Email
          </a>
        </div>
      </div>

      {/* Profile picture with floating blurbs */}
      <GlowPhoto src={Me} alt="Josh Smith">
        <FloatingSkills />
      </GlowPhoto>
    </div>
  );
}
