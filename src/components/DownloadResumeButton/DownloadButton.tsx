import type { ReactNode } from "react";
import styles from "./DownloadButton.module.css";

type DownloadButtonProps = {
  /** Where the file lives, such as "/josh-smith-resume.pdf" in the public folder. */
  href: string;
  /** The name the file gets on the visitor's computer. */
  fileName: string;
  children: ReactNode;
};

export function DownloadButton({ href, fileName, children }: DownloadButtonProps) {
  return (
    <a className={`${styles.button}`} href={href} download={fileName}>
      {children}
      <svg
        className={styles.icon}
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className={styles.arrow} d="M9 2v9M5 7.5 9 11.5l4-4" />
        <path d="M2.5 15.5h13" />
      </svg>
    </a>
  );
}
