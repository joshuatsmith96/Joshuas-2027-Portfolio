import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="px-6 py-32">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Page not found
      </h1>
      <Link
        to="/"
        className="mt-6 inline-block font-semibold text-[#0b6f69] underline underline-offset-4 hover:no-underline dark:text-[#8fe9e0]"
      >
        Go to the home page
      </Link>
    </div>
  );
}
