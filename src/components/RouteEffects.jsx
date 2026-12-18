import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { getPage, normalise, pageUrl } from "../seo/head";

/*
  Runs when the visitor moves between pages: updates the browser title and
  description, and starts the new page at the top (or at the #section in the link).
*/
export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  const firstLoad = useRef(true);

  useEffect(() => {
    const page = getPage(pathname);
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href = pageUrl(normalise(pathname), new URL(canonical.href).origin);
    }
  }, [pathname]);

  useEffect(() => {
    // On first load the browser already handles the scroll position
    if (firstLoad.current && !hash) {
      firstLoad.current = false;
      return;
    }
    firstLoad.current = false;

    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
