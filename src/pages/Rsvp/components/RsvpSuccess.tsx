import { Check } from "lucide-react";

export function RsvpSuccess() {
  return (
    <div
      role="status"
      className="mt-12 text-center bg-cream border border-gold/40 p-10 shadow-soft"
    >
      <div className="mx-auto w-14 h-14 rounded-full bg-sage-deep text-cream flex items-center justify-center">
        <Check />
      </div>
      <h2 className="mt-5 text-3xl text-sage-deep">Thank you</h2>
      <p className="mt-2 text-sage-deep/70 max-w-md mx-auto">
        Your reply has been received. We can't wait to celebrate with you.
      </p>
    </div>
  );
}
