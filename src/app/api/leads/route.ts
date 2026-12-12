import { NextResponse } from "next/server";
import { leadSchema, formatZodErrors } from "@/lib/validation/leadSchema";
import { saveLead } from "@/lib/database/leads";
import { sendLeadNotification } from "@/lib/email/sendLeadNotification";
import { isRateLimited } from "@/lib/rateLimit";

const MIN_FILL_TIME_MS = 1500;

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() ?? "unknown";
}

export async function POST(request: Request) {
  const clientKey = getClientKey(request);

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { success: false, message: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Please correct the highlighted fields.", fieldErrors: formatZodErrors(parsed.error) },
      { status: 400 }
    );
  }

  const { website, formRenderedAt, ...lead } = parsed.data;

  const isHoneypotTripped = Boolean(website);
  const isTooFast = Date.now() - formRenderedAt < MIN_FILL_TIME_MS;

  if (isHoneypotTripped || isTooFast) {
    console.warn(`[leads] spam heuristic tripped for ${clientKey}`, { isHoneypotTripped, isTooFast });
    return NextResponse.json({ success: true, id: "ok" });
  }

  try {
    const record = await saveLead(lead);
    await sendLeadNotification(record);
    return NextResponse.json({ success: true, id: record.id });
  } catch (error) {
    console.error("[leads] failed to save lead", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again or contact us directly." },
      { status: 500 }
    );
  }
}
