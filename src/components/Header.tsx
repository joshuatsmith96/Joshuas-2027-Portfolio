import "../App.css";
import Placeholder from "../assets/placeholder-profile.jpg";
import { GlowPhoto } from "./GlowPhoto/GlowPhoto";
import { DownloadButton } from "./DownloadResumeButton/DownloadButton";

export default function Header() {
  return (
    <div className="mt-25 flex flex-row justify-between">
      {/* My name, title, and description as well as my resume download and links to socials. */}
      <div className="flex flex-col gap-5 w-150">
        <h1 className="font-bold text-8xl">
          Hi, I'm
          <br />
          Josh Smith
        </h1>
        <h3 className="font-bold text-5xl gradient-title-text">
          Full-stack developer
        </h3>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          I build internal tools, online stores, and AI features with React,
          TypeScript, Node.js and SQL. Based in Minnesota.
        </p>
        <div className="flex flex-row gap-4">
          <DownloadButton fileName="Joshua's 2027 Resume" href={Placeholder}>
            Download resume
          </DownloadButton>
          <a className="border border-gray-500 px-8 py-2 rounded-full flex flex-row items-center justify-center">
            See my work
          </a>
        </div>
        <div className="flex flex-row gap-3">
          <p className="font-semibold">Quick Links:</p>
          <a href="https://www.github.com" target="_BLANK" rel="noreferrer" className="text-blue-400 underline">
            GitHub
          </a>
          <a href="https://www.github.com" target="_BLANK" rel="noreferrer" className="text-blue-400 underline">
            LinkedIn
          </a>
        </div>
      </div>
      {/* Profile picture with floating blurbs */}
      <div>
        <GlowPhoto src={Placeholder} alt="Glowing portfolio image"></GlowPhoto>
      </div>
    </div>
  );
}
