import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { wedding } from "@/config/wedding";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { usePrefs } from "@/hooks/usePrefs";
import { useScrolled } from "@/hooks/useScrolled";
import { navItems, paths } from "@/routes/paths";
import { buttonStyles } from "@/components/ui/buttonStyles";

export function Navbar() {
  const { t } = usePrefs();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useLockBodyScroll(open);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Transparent over the hero; solid after scrolling.
  const solid = scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solid ? "bg-cream/90 backdrop-blur-md shadow-soft" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto max-w-7xl px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between"
      >
        <Link to={paths.home} aria-label="Home" className="flex min-h-11 items-center gap-1">
          <span className="font-script text-2xl text-sage-deep">{wedding.groom[0]}</span>
          <span className="text-gold text-sm">&</span>
          <span className="font-script text-2xl text-sage-deep">{wedding.bride[0]}</span>
        </Link>

        <ul className="hidden xl:flex items-center gap-5 text-[12px] tracking-[0.16em] whitespace-nowrap uppercase">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === paths.home}
                className={({ isActive }) =>
                  `transition-colors hover:text-gold ${isActive ? "text-gold" : "text-sage-deep/80"}`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
         
          <button
            aria-label="Open menu"
            aria-expanded={open}
            className="xl:hidden text-sage-deep w-11 h-11 -mr-2 flex items-center justify-center"
            onClick={() => setOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        inert={!open}
        className={`xl:hidden fixed inset-x-0 top-0 h-dvh overflow-y-auto pb-10 bg-cream z-50 transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-3">
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="text-sage-deep w-11 h-11 flex items-center justify-center"
          >
            <X size={24} />
          </button>
        </div>
        <ul className="flex flex-col items-center gap-2 mt-0 text-sage-deep">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === paths.home}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-1 font-display text-3xl ${isActive ? "text-gold" : ""}`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center font-script text-3xl text-gold">
          {wedding.groom} & {wedding.bride}
        </div>
      </div>
    </header>
  );
}
