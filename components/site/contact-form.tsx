"use client";

import { useRef, useState, type FormEvent } from "react";

type SubmissionStatus =
  | { kind: "loading" | "success" | "error"; message: string }
  | null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>(null);
  const submittingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus({ kind: "loading", message: "Sending your message..." });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const value = (name: string) => formData.get(name)?.toString() ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          subject: value("subject"),
          message: value("message"),
          website: value("website"),
        }),
      });

      let responseBody: unknown;
      try {
        responseBody = await response.json();
      } catch {
        responseBody = null;
      }

      if (!response.ok) {
        const errorMessage =
          isRecord(responseBody) && typeof responseBody.error === "string"
            ? responseBody.error
            : "We couldn't send your message. Please try again later.";
        setStatus({ kind: "error", message: errorMessage });
        return;
      }

      const successMessage =
        isRecord(responseBody) && typeof responseBody.message === "string"
          ? responseBody.message
          : "Thanks. Your message has been sent.";
      form.reset();
      setStatus({ kind: "success", message: successMessage });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't send your message. Please try again later.",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="contact-form"
      aria-describedby="contact-form-note"
      onSubmit={handleSubmit}
    >
      <p id="contact-form-note" className="section-note">
        All fields are required. Your email will be used to reply to your
        message.
      </p>

      <div className="form-field">
        <label htmlFor="contact-name">Name</label>
        <input
          autoComplete="name"
          id="contact-name"
          name="name"
          type="text"
          maxLength={100}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email</label>
        <input
          autoComplete="email"
          id="contact-email"
          name="email"
          type="email"
          maxLength={254}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={150}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          minLength={10}
          maxLength={5000}
          required
        />
      </div>

      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>

      {status ? (
        <p
          className="section-note"
          role={status.kind === "error" ? "alert" : "status"}
          aria-live={status.kind === "error" ? "assertive" : "polite"}
        >
          {status.message}
        </p>
      ) : null}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
