import { useEffect, useState } from "react";

/**
 * Returns the id of the section being read, or null while still in the header.
 * Pass the ids in the order they appear on the page.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      // A section counts as current once its top is a third of the way up the screen.
      const line = window.innerHeight / 3;
      let current: string | null = null;

      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }

      // A short last section may never reach the line, so the page's end counts too.
      const page = document.documentElement;
      const atBottom = window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      if (atBottom && window.scrollY > 0) current = ids[ids.length - 1];

      setActiveId(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return activeId;
}
