import { useEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { navItems, sectionId } from "@/routes/paths";

/**
 * Keeps the address and the scroll position in step on the one-page site:
 * opening `/gallery` scrolls to the gallery, and scrolling there selects it in the menu.
 */
export function SectionScroller() {
  const location = useLocation();
  const action = useNavigationType();
  const navigate = useNavigate();
  const first = useRef(true);
  const current = useRef(location.pathname);

  useEffect(() => {
    current.current = location.pathname;
    const fromScroll = action !== "POP" && location.state?.fromScroll;
    if (!fromScroll) {
      document
        .getElementById(sectionId(location.pathname))
        ?.scrollIntoView({ behavior: first.current ? "instant" : undefined });
    }
    first.current = false;
  }, [location, action]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        const item = navItems.find(({ path }) => sectionId(path) === visible?.target.id);
        if (!item || item.path === current.current) return;
        navigate(item.path, { replace: true, state: { fromScroll: true } });
      },
      // A thin line across the middle of the screen.
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("[data-page-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navigate]);

  return null;
}
