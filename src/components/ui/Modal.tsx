import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface ModalProps {
  title: string;
  kicker?: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}

const FOCUSABLE = "button, a[href], input, select, textarea, [tabindex='0']";

/** Scrollable panel: a bottom sheet on phones, a centred card on larger screens. */
export function Modal({ title, kicker, closeLabel, onClose, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useLockBodyScroll(true);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey ? at === first || at === panel : at === last) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-6 bg-black/60 animate-modal-fade"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full sm:max-w-3xl max-h-[88dvh] sm:max-h-[82dvh] flex-col bg-paper border-t sm:border border-gold/50 rounded-t-2xl sm:rounded-none shadow-soft outline-none animate-modal-rise"
      >
        <header className="flex items-center justify-between gap-4 border-b border-gold/30 pl-5 pr-2 py-3 sm:pl-8 sm:pr-4 sm:py-5">
          <div>
            {kicker && <p className="text-[11px] tracking-[0.3em] uppercase text-gold">{kicker}</p>}
            <h2 className="text-2xl sm:text-3xl text-sage-deep">{title}</h2>
          </div>
          <button
            aria-label={closeLabel}
            onClick={onClose}
            className="w-11 h-11 shrink-0 flex items-center justify-center text-sage-deep hover:text-gold transition-colors"
          >
            <X size={24} />
          </button>
        </header>
        <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-7 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
