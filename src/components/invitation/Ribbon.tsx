import { useEffect, useRef, useState, type RefObject } from "react";
import { createRibbonScene } from "./ribbon/scene";

interface RibbonProps {
  /** Card the ribbon is tied around. */
  cardRef: RefObject<HTMLDivElement | null>;
  untied: boolean;
  label: string;
  onOpen: () => void;
  /** Called once the ribbon has fallen clear and the card can open. */
  onUntied: () => void;
}

/** Satin ribbon tied in a bow across the closed invitation. */
export function Ribbon({ cardRef, untied, label, onOpen, onUntied }: RibbonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof createRibbonScene>>(null);
  const onUntiedRef = useRef(onUntied);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    onUntiedRef.current = onUntied;
  }, [onUntied]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    if (!canvas || !card) return;
    try {
      sceneRef.current = createRibbonScene({
        canvas,
        card,
        onUntied: () => onUntiedRef.current(),
      });
    } catch (error) {
      console.error(error);
    }
    if (!sceneRef.current) setFlat(true);
    return () => {
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, [cardRef]);

  useEffect(() => {
    if (!untied) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) sceneRef.current?.untie();
    // Without 3D, or with reduced motion, the ribbon simply fades. Otherwise this is a safety net.
    const wait = reduced || !sceneRef.current ? 600 : 6000;
    const timer = setTimeout(() => onUntiedRef.current(), wait);
    return () => clearTimeout(timer);
  }, [untied]);

  return (
    <>
      {flat && (
        <span
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[var(--card-w)] h-14 satin shadow-soft transition-opacity duration-500 ${untied ? "opacity-0" : ""}`}
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full pointer-events-none ${untied ? "motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-500" : ""}`}
      />
      <button
        onClick={onOpen}
        disabled={untied}
        aria-label={label}
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[var(--card-w)] aspect-[9/16] rounded-sm focus-visible:outline-2 focus-visible:outline-gold ${
          untied ? "pointer-events-none" : "cursor-pointer"
        }`}
      />
    </>
  );
}
