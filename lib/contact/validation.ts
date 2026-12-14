export type ContactSubmission = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactValidationResult =
  | { kind: "valid"; submission: ContactSubmission }
  | { kind: "spam" }
  | { kind: "invalid" };

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const HEADER_CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;
const MESSAGE_CONTROL_CHARACTERS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

export function isValidEmailAddress(value: string): boolean {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateContactSubmission(
  value: unknown,
): ContactValidationResult {
  if (!isRecord(value) || typeof value.website !== "string") {
    return { kind: "invalid" };
  }

  if (value.website.trim().length > 0) {
    return { kind: "spam" };
  }

  if (
    typeof value.name !== "string" ||
    typeof value.email !== "string" ||
    typeof value.subject !== "string" ||
    typeof value.message !== "string"
  ) {
    return { kind: "invalid" };
  }

  const name = value.name.trim();
  const email = value.email.trim();
  const subject = value.subject.trim();
  const message = value.message.trim();

  if (
    name.length === 0 ||
    name.length > 100 ||
    HEADER_CONTROL_CHARACTERS.test(name) ||
    !isValidEmailAddress(email) ||
    subject.length === 0 ||
    subject.length > 150 ||
    HEADER_CONTROL_CHARACTERS.test(subject) ||
    message.length < 10 ||
    message.length > 5000 ||
    MESSAGE_CONTROL_CHARACTERS.test(message)
  ) {
    return { kind: "invalid" };
  }

  return {
    kind: "valid",
    submission: { name, email, subject, message },
  };
}
