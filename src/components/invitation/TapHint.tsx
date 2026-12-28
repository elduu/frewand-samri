import { Pointer } from "lucide-react";

/** Tells guests what to do first: a tapping finger with a short instruction. */
export function TapHint({ text, hidden }: { text: string; hidden: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute left-1/2 top-[calc(50%+var(--card-w)*0.7)] -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-300 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <p className="tap-hint flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#c39a6a] bg-[#fffaf1] py-2.5 pl-4 pr-5 text-[15px] [@media(max-height:500px)]:py-1 [@media(max-height:500px)]:text-xs text-[#4a3826] shadow-[0_8px_22px_-8px_#7a523099]">
        <span className="relative flex">
          <span className="tap-hint-ring absolute -left-1 -top-1.5 h-5 w-5 rounded-full border-2 border-[#b3813f]" />
          <Pointer size={20} className="tap-hint-finger text-[#8d6330]" />
        </span>
        {text}
      </p>
    </div>
  );
}
