"use client";

import { useRef, useState, type FormEvent } from "react";
import { SendIcon } from "@/components/ui/Icons";

const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

type FormFeedback = {
  type: "success" | "error";
  message: string;
} | null;

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback>(null);
  const submissionInProgress = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionInProgress.current) {
      return;
    }

    if (!endpoint) {
      setFeedback({
        type: "error",
        message:
          "The contact form is not configured yet. Add NEXT_PUBLIC_FORMSPREE_ENDPOINT to .env.local and restart the development server.",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const subject = String(formData.get("subject") || "").trim();
    formData.set("_subject", `Portfolio contact: ${subject}`);

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.status === 429) {
        setFeedback({
          type: "error",
          message:
            "Too many messages have been sent recently. Please wait a little and try again.",
        });
        return;
      }

      if (!response.ok) {
        setFeedback({
          type: "error",
          message:
            "Your message could not be sent. Please try again in a moment.",
        });
        return;
      }

      form.reset();
      setFeedback({
        type: "success",
        message: "Thanks for reaching out. Your message has been sent.",
      });
    } catch {
      setFeedback({
        type: "error",
        message:
          "We couldn't connect to the contact service. Check your connection and try again.",
      });
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="contact-form"
      aria-busy={isSubmitting}
    >
      {!endpoint && (
        <p className="contact-feedback contact-feedback-error" role="alert">
          The contact form is not configured yet. Add{" "}
          <code>NEXT_PUBLIC_FORMSPREE_ENDPOINT</code> to <code>.env.local</code>{" "}
          and restart the development server.
        </p>
      )}

      <div className="contact-form-fields">
        <div className="contact-form-row">
          <label className="contact-field-label">
            Name
            <input
              required
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className="form-field"
            />
          </label>

          <label className="contact-field-label">
            Email
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="form-field"
            />
          </label>
        </div>

        <label className="contact-field-label">
          Subject
          <input
            required
            name="subject"
            type="text"
            placeholder="What would you like to discuss?"
            className="form-field"
          />
        </label>

        <label className="contact-field-label">
          Message
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Share a little about what you have in mind..."
            className="form-field resize-y"
          />
        </label>
      </div>

      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        className="button button-primary contact-submit"
        disabled={isSubmitting || !endpoint}
      >
        <SendIcon size={15} aria-hidden="true" />
        {isSubmitting ? "Sending..." : "Send message"}
      </button>

      <p className="contact-feedback-slot" aria-live="polite" aria-atomic="true">
        {isSubmitting ? (
          <span role="status">Sending your message...</span>
        ) : feedback ? (
          <span
            role={feedback.type === "success" ? "status" : "alert"}
            className={
              feedback.type === "success"
                ? "contact-feedback-success"
                : "contact-feedback-error"
            }
          >
            {feedback.message}
          </span>
        ) : null}
      </p>
    </form>
  );
}
