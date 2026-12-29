import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const isFirstLoad = location.key === "default";
    if (navigationType === "POP" && !isFirstLoad) return;

    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location, navigationType]);

  return null;
}
