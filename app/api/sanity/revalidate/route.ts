import {
  isValidSignature,
  SIGNATURE_HEADER_NAME,
} from "@sanity/webhook";
import { revalidateTag } from "next/cache";

import { getSanityRevalidationTags } from "@/lib/sanity/revalidation";

const MAX_WEBHOOK_BODY_BYTES = 64 * 1024;

type SanityWebhookPayload = {
  _id: string;
  _type: string;
  projectId: string;
  dataset: string;
  slug?: string | null;
  previousSlug?: string | null;
};

function jsonResponse(
  body: Record<string, boolean | string>,
  status: number,
): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOptionalSlug(value: unknown): value is string | null | undefined {
  return (
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.length > 0 && value.length <= 96)
  );
}

async function readBodyWithinLimit(
  request: Request,
): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_WEBHOOK_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(bytes);
}

function parseWebhookPayload(
  value: unknown,
  projectId: string,
  dataset: string,
): SanityWebhookPayload | null {
  if (
    !isRecord(value) ||
    typeof value._id !== "string" ||
    value._id.length === 0 ||
    value._id.length > 512 ||
    typeof value._type !== "string" ||
    value._type.length === 0 ||
    value._type.length > 128 ||
    value.projectId !== projectId ||
    value.dataset !== dataset ||
    !isOptionalSlug(value.slug) ||
    !isOptionalSlug(value.previousSlug)
  ) {
    return null;
  }

  return {
    _id: value._id,
    _type: value._type,
    projectId,
    dataset,
    slug: value.slug,
    previousSlug: value.previousSlug,
  };
}

export async function POST(request: Request): Promise<Response> {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

  if (!secret || !projectId || !dataset) {
    console.error(
      "[sanity webhook] Missing server configuration for signature verification.",
    );
    return jsonResponse({ error: "Webhook unavailable." }, 503);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_WEBHOOK_BODY_BYTES) {
    return jsonResponse({ error: "Payload too large." }, 413);
  }

  let rawBody: string | null;
  try {
    rawBody = await readBodyWithinLimit(request);
  } catch (error) {
    console.error("[sanity webhook] Could not read request body.", error);
    return jsonResponse({ error: "Invalid request." }, 400);
  }

  if (rawBody === null) {
    return jsonResponse({ error: "Payload too large." }, 413);
  }

  const signature = request.headers.get(SIGNATURE_HEADER_NAME) ?? "";
  let validSignature: boolean;
  try {
    validSignature = await isValidSignature(rawBody, signature, secret);
  } catch (error) {
    console.error("[sanity webhook] Signature verification failed.", {
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return jsonResponse({ error: "Webhook verification failed." }, 500);
  }

  if (!validSignature) {
    return jsonResponse({ error: "Unauthorized." }, 401);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "Malformed JSON payload." }, 400);
  }

  const payload = parseWebhookPayload(body, projectId, dataset);
  if (!payload) {
    return jsonResponse({ error: "Invalid webhook payload." }, 400);
  }

  const tags = getSanityRevalidationTags({
    documentType: payload._type,
    slug: payload.slug,
    previousSlug: payload.previousSlug,
  });

  if (tags.length === 0) {
    console.info("[sanity webhook] Ignored unsupported document type.", {
      documentId: payload._id,
      documentType: payload._type,
    });
    return jsonResponse({ revalidated: false }, 200);
  }

  try {
    for (const tag of tags) {
      revalidateTag(tag, { expire: 0 });
    }
  } catch (error) {
    console.error("[sanity webhook] Cache invalidation failed.", {
      documentId: payload._id,
      documentType: payload._type,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return jsonResponse({ error: "Revalidation failed." }, 500);
  }

  return jsonResponse({ revalidated: true }, 200);
}
