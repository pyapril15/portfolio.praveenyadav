import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/redis/client";
import { contactSchema } from "@/schemas/contact.schema";
import { submitContactMessage } from "@/services/contact.service";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = await checkRateLimit(`pf:rl:contact:${ip}`, 5, 3600);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        status: "error",
        message: "Too many messages sent. Please try again later.",
        code: "RATE_LIMITED",
        retryable: true,
      },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        status: "error",
        message:
          parsed.error.issues[0]?.message || "Please review the form fields.",
        code: "VALIDATION_ERROR",
        fieldErrors,
        retryable: false,
      },
      { status: 400 },
    );
  }

  const result = await submitContactMessage(parsed.data);
  if (result.status === "success") {
    return NextResponse.json(
      {
        ...result,
        message: "Message sent! I'll get back to you as soon as possible.",
      },
      { status: result.source === "static" ? 200 : 201 },
    );
  }

  return NextResponse.json(result, {
    status:
      result.status === "error" && result.code === "MISSING_BACKEND_CONFIG"
        ? 503
        : 500,
  });
}
