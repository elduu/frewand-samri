
export interface RsvpValues {
  name: string;
  attending: "yes" | "no";
  wish: string;
}
/**
 * Placeholder submit handler. Replace the body with a real request
 * (your API, Formspree, EmailJS, Google Sheets, …) — the form already
 * awaits it and shows the success state when it resolves.
 */
export async function submitRsvp(values: RsvpValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.info("RSVP submitted", values);
}
