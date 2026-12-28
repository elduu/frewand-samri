import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface OverlayProps {
  label: string;
  onClose: () => void;
  /** Background / extra classes for the backdrop. */
  backdropClassName?: string;
  closeClassName?: string;
  children: ReactNode;
}

/** Full-screen modal: closes on Escape, backdrop click or the X button; locks page scroll. */
export function Overlay({
  label,
  onClose,
  backdropClassName = "bg-sage-deep/90",
  closeClassName = "text-cream",
  children,
}: OverlayProps) {
  useLockBodyScroll(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`fixed inset-0 z-[60] flex items-center justify-center p-4 ${backdropClassName}`}
      onClick={onClose}
    >
      <button
        aria-label="Close"
        className={`absolute top-5 right-5 p-2 ${closeClassName}`}
        onClick={onClose}
      >
        <X />
      </button>
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
}
