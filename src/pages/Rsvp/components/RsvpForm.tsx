import { useState, type FormEvent } from "react";
import { buttonStyles } from "@/components/ui/buttonStyles";
import type { RsvpValues } from "@/lib/rsvp";
import { RadioCards, TextAreaField, TextField } from "./fields";

interface RsvpFormProps {
  onSubmit: (values: RsvpValues) => Promise<void>;
}

export function RsvpForm({ onSubmit }: RsvpFormProps) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    setSending(true);
    setError(false);
    try {
      await onSubmit({
        name: text("name"),
        attending: data.get("attending") === "no" ? "no" : "yes",
        wish: text("wish"),
      });
    } catch {
      setError(true);
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 sm:mt-12 grid gap-6 bg-cream border border-gold/30 p-5 sm:p-10 shadow-soft"
    >
      <TextField label="Full Name" id="name" autoComplete="name" required />

      <RadioCards
        legend="Will you attend?"
        name="attending"
        defaultValue="yes"
        options={[
          { value: "yes", label: "Joyfully accepts" },
          { value: "no", label: "Regretfully declines" },
        ]}
      />

      <TextAreaField label="Your wish for the couple" id="wish" rows={4} />

      {error && (
        <p role="alert" className="text-sm text-destructive">
          Sorry, something went wrong. Please try again.
        </p>
      )}

      <button type="submit" disabled={sending} className={buttonStyles("solid", "md", "py-4")}>
        {sending ? "Sending…" : "Send Response"}
      </button>
    </form>
  );
}