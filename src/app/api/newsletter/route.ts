import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/redis/client";
import { newsletterSchema } from "@/schemas/newsletter.schema";
import { subscribeToNewsletter } from "@/services/newsletter.service";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = await checkRateLimit(`pf:rl:newsletter:${ip}`, 10, 3600);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        status: "error",
        message: "Too many subscription attempts. Please try again later.",
        code: "RATE_LIMITED",
        retryable: true,
      },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: "error",
        message:
          parsed.error.issues[0]?.message ||
          "Please enter a valid email address.",
        code: "VALIDATION_ERROR",
        retryable: false,
      },
      { status: 400 },
    );
  }

  const result = await subscribeToNewsletter(parsed.data);
  if (result.status === "success") {
    const message = result.data.alreadySubscribed
      ? "You're already subscribed! Thanks for following along."
      : "Subscribed! Thanks for joining the newsletter.";
    return NextResponse.json(
      { ...result, message },
      { status: result.data.alreadySubscribed ? 200 : 201 },
    );
  }

  return NextResponse.json(result, {
    status:
      result.status === "error" && result.code === "MISSING_BACKEND_CONFIG"
        ? 503
        : 500,
  });
}
