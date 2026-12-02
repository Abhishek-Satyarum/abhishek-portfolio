
"use client";

import type { FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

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

  const fieldClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#11151d] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10";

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
            className={fieldClass}
          />
        </label>

        <label className="block text-sm text-zinc-300">
          Email address
          <input
            required
            name="email"
            type="email"
            placeholder="john@example.com"
            className={fieldClass}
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
          className={fieldClass}
        />
      </label>

      <label className="block text-sm text-zinc-300">
        Message
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell me a little about your idea..."
          className={`${fieldClass} resize-y`}
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-violet-400 px-5 py-3 text-sm font-semibold text-[#111018] transition hover:-translate-y-0.5 hover:bg-violet-300"
      >
        <Send size={15} />
        Send message
        <ArrowUpRight size={15} />
      </button>

      <p className="text-xs text-zinc-600">
        Your email app will open with your message ready to send.
      </p>
    </form>
  );
}
