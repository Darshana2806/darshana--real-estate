import type { LeadRecord } from "@/lib/database/leads";

/**
 * Best-effort email notification for new leads. Fully configurable via
 * environment variables — never hard-code credentials here or ship them
 * to the client. With no provider configured, this safely no-ops so lead
 * submission still succeeds (persistence in src/lib/database/leads.ts is
 * the source of truth, not this notification).
 *
 * To go live, wire a provider (Resend, SendGrid, Postmark, etc.) using:
 *   LEAD_NOTIFICATION_WEBHOOK_URL — a provider or internal webhook endpoint
 *   LEAD_NOTIFICATION_EMAIL       — destination inbox for new-lead alerts
 */
export async function sendLeadNotification(lead: LeadRecord): Promise<void> {
  const webhookUrl = process.env.LEAD_NOTIFICATION_WEBHOOK_URL;
  const destination = process.env.LEAD_NOTIFICATION_EMAIL;

  if (!webhookUrl || !destination) {
    console.info(`[lead-notification] no provider configured, skipping email for lead ${lead.id}`);
    return;
  }

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: destination, lead }),
    });
  } catch (error) {
    console.error(`[lead-notification] failed to notify for lead ${lead.id}`, error);
  }
}
