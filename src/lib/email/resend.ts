import { Resend } from "resend";

export type SubscribeResult =
  | { status: "subscribed" }
  | { status: "not_configured" }
  | { status: "error"; message: string };

/**
 * Adds an email to the Resend Audience used for the site newsletter.
 * Requires RESEND_API_KEY (from the Vercel/Resend integration) and
 * RESEND_AUDIENCE_ID (created once in the Resend dashboard or API —
 * an API key alone doesn't identify which audience to add contacts to).
 * With either missing, this no-ops so the signup form still succeeds
 * visually in local/demo environments without a Resend account wired up.
 */
export async function subscribeToNewsletter(email: string): Promise<SubscribeResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    console.info("[newsletter] Resend not configured, skipping subscribe for", email);
    return { status: "not_configured" };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.contacts.create({
    email,
    audienceId,
    unsubscribed: false,
  });

  if (error) {
    const alreadySubscribed = /already|exists/i.test(error.message);
    if (alreadySubscribed) {
      return { status: "subscribed" };
    }
    console.error("[newsletter] Resend subscribe failed", error);
    return { status: "error", message: error.message };
  }

  return { status: "subscribed" };
}
