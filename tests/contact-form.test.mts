import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isValidEmailAddress,
  validateContactSubmission,
} from "../lib/contact/validation.ts";
import {
  checkContactRateLimit,
  getContactRateLimitKey,
} from "../lib/contact/rate-limit.ts";

function validPayload() {
  return {
    name: "Sample Visitor",
    email: "visitor@example.com",
    subject: "Portfolio inquiry",
    message: "I would like to discuss a project.",
    website: "",
  };
}

test("validates and normalizes contact form fields", () => {
  const result = validateContactSubmission({
    ...validPayload(),
    name: "  Sample Visitor  ",
    subject: "  Portfolio inquiry  ",
  });

  assert.deepEqual(result, {
    kind: "valid",
    submission: {
      name: "Sample Visitor",
      email: "visitor@example.com",
      subject: "Portfolio inquiry",
      message: "I would like to discuss a project.",
    },
  });
});

test("rejects malformed, oversized, and header-injection input", () => {
  assert.equal(validateContactSubmission(null).kind, "invalid");
  assert.equal(
    validateContactSubmission({
      ...validPayload(),
      email: "visitor@example",
    }).kind,
    "invalid",
  );
  assert.equal(
    validateContactSubmission({
      ...validPayload(),
      name: "Visitor\nBcc: other@example.com",
    }).kind,
    "invalid",
  );
  assert.equal(
    validateContactSubmission({
      ...validPayload(),
      subject: "x".repeat(151),
    }).kind,
    "invalid",
  );
  assert.equal(
    validateContactSubmission({
      ...validPayload(),
      message: "short",
    }).kind,
    "invalid",
  );
  assert.equal(
    validateContactSubmission({
      ...validPayload(),
      message: "x".repeat(5001),
    }).kind,
    "invalid",
  );
});

test("rejects a filled honeypot and validates configured email addresses", () => {
  assert.equal(
    validateContactSubmission({
      ...validPayload(),
      website: "https://spam.example",
    }).kind,
    "spam",
  );
  assert.equal(isValidEmailAddress("anasanxari2002@gmail.com"), true);
  assert.equal(isValidEmailAddress("not-an-email"), false);
});

test("limits each key to five requests per minute and then resets", () => {
  const key = "contact-rate-limit-test";
  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.deepEqual(checkContactRateLimit(key, 1_000), { allowed: true });
  }

  assert.deepEqual(checkContactRateLimit(key, 1_000), {
    allowed: false,
    retryAfterSeconds: 60,
  });
  assert.deepEqual(checkContactRateLimit(key, 61_000), { allowed: true });
});

test("uses trusted proxy address headers for rate-limit keys", () => {
  assert.equal(
    getContactRateLimitKey(
      new Headers({
        "x-real-ip": "203.0.113.10",
        "x-forwarded-for": "198.51.100.2",
      }),
    ),
    "contact:203.0.113.10",
  );
  assert.equal(
    getContactRateLimitKey(
      new Headers({ "x-forwarded-for": "198.51.100.2, 203.0.113.1" }),
    ),
    "contact:198.51.100.2",
  );
});
