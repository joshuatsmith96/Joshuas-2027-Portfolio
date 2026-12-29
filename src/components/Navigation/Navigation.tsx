import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import Logo from "../Logo/Logo";
import { GITHUB_URL, LINKS } from "./links";
import PhoneMenu from "./PhoneMenu";
import { ThemeToggle } from "./ThemeToggle";
import { useActiveSection } from "./useActiveSection";

const SECTION_IDS = LINKS.map((link) => link.id);

export default function Navigation() {
  const activeId = useActiveSection(SECTION_IDS);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLLIElement>(null);

  // Slides the indicator behind the current link and matches its width.
  useLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    function moveIndicator() {
      const link = list!.querySelector<HTMLElement>("[aria-current]");
      indicator!.style.opacity = link ? "1" : "0";
      if (!link) return;
      indicator!.style.width = `${link.offsetWidth}px`;
      indicator!.style.transform = `translateX(${link.offsetLeft}px)`;
    }

    moveIndicator();
    // Runs again if the menu changes size, such as when a font loads.
    const observer = new ResizeObserver(moveIndicator);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId]);

  return (
    <nav
      aria-label="Main"
      className="sticky top-4 z-20 mx-4 flex sm:mx-0 flex-row items-center justify-between rounded-full border border-gray-900/10 bg-white/75 px-5 py-2 backdrop-blur-md dark:border-white/10 dark:bg-[#0f1522]/75"
    >
      <Link to="/">
        <Logo />
      </Link>
      <ul ref={listRef} className="relative flex flex-row max-lg:hidden">
        <li
          ref={indicatorRef}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-sky-200 opacity-0 transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none dark:bg-slate-700"
        />
        {LINKS.map((link) => (
          <li key={link.id}>
            <Link
              to={`/#${link.id}`}
              aria-current={activeId === link.id ? "location" : undefined}
              className="relative block rounded-full px-4 py-1.5"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <a
          href="#contact"
          className="rounded-full bg-[#04121c] px-5 py-2 font-semibold text-white max-lg:hidden dark:bg-white dark:text-[#04121c]"
        >
          Contact me
        </a>
        <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="relative block rounded-full px-4 py-1.5 border border-gray-300 hover:bg-gray-100"
          >
            GitHub
          </a>
        <PhoneMenu />
      </div>
    </nav>
  );
}
