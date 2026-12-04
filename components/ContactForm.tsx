
"use client";

import type { FormEvent } from "react";
import { ArrowUpRightIcon, SendIcon } from "@/components/ui/Icons";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "Portfolio enquiry");
    const message = String(formData.get("message") || "");

    const body = [
      `Hi Abhishek,`,
      "",
      message,
      "",
      `From: ${name}`,
      `Email: ${email}`,
    ].join("\n");

    const mailto = `mailto:satyarumabhishek@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-zinc-300">
          Your name
          <input
            required
            name="name"
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            className="form-field"
          />
        </label>

        <label className="block text-sm text-zinc-300">
          Email address
          <input
            required
            name="email"
            type="email"
            placeholder="john@example.com"
            autoComplete="email"
            className="form-field"
          />
        </label>
      </div>

      <label className="block text-sm text-zinc-300">
        Subject
        <input
          required
          name="subject"
          type="text"
          placeholder="What's this about?"
          className="form-field"
        />
      </label>

      <label className="block text-sm text-zinc-300">
        Message
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell me a little about your idea..."
          className="form-field resize-y"
        />
      </label>

      <button
        type="submit"
        className="button button-primary"
      >
        <SendIcon size={15} aria-hidden="true" />
        Send message
        <ArrowUpRightIcon size={15} aria-hidden="true" />
      </button>

      <p className="text-xs text-zinc-400">
        Your email app will open with your message ready to send.
      </p>
    </form>
  );
}
