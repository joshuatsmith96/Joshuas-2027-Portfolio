import { ThemeToggle } from "./ThemeToggle";

export default function Navigation() {
  return (
    <nav className="flex flex-row justify-between">
      <p>Josh Smith</p>
      <ul>
        <li>About</li>
        <li>Projects</li>
        <li>Experience</li>
        <li>Github</li>
      </ul>
      <ThemeToggle />
    </nav>
  );
}
