import { ThemeToggle } from "./ThemeToggle";

export default function Navigation() {
  return (
    <nav className="flex flex-row justify-between items-center">
      <p className="font-semibold text-xl">Josh Smith</p>
      <ul className="flex flex-row gap-5 max-sm:hidden">
        <li>About</li>
        <li>Projects</li>
        <li>Experience</li>
        <li>Github</li>
      </ul>
      <ThemeToggle />
    </nav>
  );
}
