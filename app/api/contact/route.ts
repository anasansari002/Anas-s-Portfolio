import "server-only";

import { Resend } from "resend";

import {
  isValidEmailAddress,
  validateContactSubmission,
} from "@/lib/contact/validation";
import {
  checkContactRateLimit,
  getContactRateLimitKey,
} from "@/lib/contact/rate-limit";

const MAX_REQUEST_BODY_BYTES = 16 * 1024;

function jsonResponse(
  body: Record<string, string>,
  status: number,
  extraHeaders: Record<string, string> = {},
): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  const rateLimit = checkContactRateLimit(
    getContactRateLimitKey(request.headers),
  );
  if (!rateLimit.allowed) {
    return jsonResponse(
      { error: "Too many messages. Please wait a minute and try again." },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return jsonResponse({ error: "Invalid request." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (
    Number.isFinite(contentLength) &&
    contentLength > MAX_REQUEST_BODY_BYTES
  ) {
    return jsonResponse({ error: "Request is too large." }, 413);
  }

  let payload: unknown;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_REQUEST_BODY_BYTES) {
      return jsonResponse({ error: "Request is too large." }, 413);
    }
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "Invalid request." }, 400);
  }

  const validation = validateContactSubmission(payload);
  if (validation.kind === "spam") {
    return jsonResponse({ error: "Unable to submit this message." }, 400);
  }
  if (validation.kind === "invalid") {
    return jsonResponse(
      { error: "Please check your details and try again." },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL?.trim();
  const sender = process.env.RESEND_FROM_EMAIL?.trim();

  if (
    !apiKey ||
    !recipient ||
    !isValidEmailAddress(recipient) ||
    !sender ||
    /[\r\n]/.test(sender)
  ) {
    console.error("[contact] Email delivery is not configured.");
    return jsonResponse(
      { error: "The contact form is temporarily unavailable." },
      503,
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: validation.submission.email,
      subject: "New portfolio contact inquiry",
      text: [
        `Name: ${validation.submission.name}`,
        `Email: ${validation.submission.email}`,
        `Subject: ${validation.submission.subject}`,
        "",
        validation.submission.message,
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] Resend rejected the message.", {
        name: error.name,
        statusCode: error.statusCode,
      });
      return jsonResponse(
        { error: "We couldn't send your message. Please try again later." },
        502,
      );
    }
  } catch (error) {
    console.error("[contact] Resend request failed.", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    return jsonResponse(
      { error: "We couldn't send your message. Please try again later." },
      502,
    );
  }

  return jsonResponse(
    { message: "Thanks. Your message has been sent." },
    200,
  );
}
