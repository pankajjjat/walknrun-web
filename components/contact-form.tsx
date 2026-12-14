"use client";

import { useState } from "react";
import { branches, site } from "@/data/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Appointment enquiry – ${data.get("branch") || "WalkNRun"}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Preferred centre: ${data.get("branch")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "w-full rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" required className={field} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required className={field} placeholder="+91" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="branch" className="mb-1.5 block text-sm font-medium">
            Preferred centre
          </label>
          <select id="branch" name="branch" className={field} defaultValue={branches[0].city}>
            {branches.map((b) => (
              <option key={b.city} value={`${b.city} – ${b.state}`}>
                {b.city}, {b.state}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={field}
          placeholder="Tell us about your condition, injury or goal."
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-11 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/80 sm:w-auto"
      >
        Send message
      </button>
      <p className="text-xs text-muted" aria-live="polite">
        {sent
          ? "Your email app should open with the message ready to send."
          : "This opens your email app with the message filled in. Prefer to talk? Call any branch directly."}
      </p>
    </form>
  );
}
