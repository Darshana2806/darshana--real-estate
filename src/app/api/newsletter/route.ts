import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation/newsletterSchema";
import { subscribeToNewsletter } from "@/lib/email/resend";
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

  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const { email, website, formRenderedAt } = parsed.data;

  const isHoneypotTripped = Boolean(website);
  const isTooFast = Date.now() - formRenderedAt < MIN_FILL_TIME_MS;

  if (isHoneypotTripped || isTooFast) {
    console.warn(`[newsletter] spam heuristic tripped for ${clientKey}`, { isHoneypotTripped, isTooFast });
    return NextResponse.json({ success: true });
  }

  const result = await subscribeToNewsletter(email);

  if (result.status === "error") {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
