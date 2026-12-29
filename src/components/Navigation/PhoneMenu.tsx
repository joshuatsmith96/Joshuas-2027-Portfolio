import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";
import Logo from "../Logo/Logo";
import { GITHUB_URL, LINKS } from "./links";

const ROW_STYLE =
  "block border-t border-[#d5deed] py-4 text-2xl font-semibold dark:border-[#22304a]";

export default function PhoneMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="-mr-2 flex size-11 cursor-pointer items-center justify-center lg:hidden"
      >
        <Menu className="size-6" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#f6f5fd] bg-[radial-gradient(circle_at_90%_100%,rgba(47,118,255,0.18),transparent_60%)] px-6 py-4 text-gray-900 dark:bg-[#070a12] dark:bg-[radial-gradient(circle_at_90%_100%,rgba(47,118,255,0.36),transparent_60%)] dark:text-gray-100"
      >
        <div className="mb-3 flex items-center justify-between">
          <Link to="/" onClick={close}>
            <Logo />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center"
          >
            <X className="size-6" />
          </button>
        </div>
        <nav aria-label="Phone">
          {LINKS.map(({ id, label }) => (
            <Link key={id} to={`/#${id}`} onClick={close} className={ROW_STYLE}>
              {label}
            </Link>
          ))}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={ROW_STYLE}>
            GitHub
          </a>
          <a
            href="#contact"
            onClick={close}
            className="mt-4 block rounded-full bg-[#04121c] py-3.5 text-center font-semibold text-white dark:bg-white dark:text-[#04121c]"
          >
            Contact me
          </a>
        </nav>
      </dialog>
    </>
  );
}
