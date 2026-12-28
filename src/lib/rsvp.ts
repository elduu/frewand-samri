export interface RsvpValues {
  name: string;
  attending: "yes" | "no";
  wish: string;
}

const RSVP_URL = "https://apibase.inviteyours.com/api/ferewandsamrawit/rsvp";

/** Saves the guest's reply. If the server refuses it, the form shows its error message. */
export async function submitRsvp(values: RsvpValues): Promise<void> {
  const response = await fetch(RSVP_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`RSVP was not saved (${response.status})`);
}