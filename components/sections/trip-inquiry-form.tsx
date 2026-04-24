"use client";

import { useState, useTransition } from "react";
import type { FormEvent } from "react";

import { destinations } from "@/data/content";

type Status =
  | { kind: "idle"; message?: undefined }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function TripInquiryForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      destinationInterest: String(formData.get("destinationInterest") ?? ""),
      travelDates: String(formData.get("travelDates") ?? ""),
      guestCount: String(formData.get("guestCount") ?? ""),
      email: String(formData.get("email") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    };

    setStatus({ kind: "idle" });

    startTransition(async () => {
      try {
        const response = await fetch("/api/inquiry", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = (await response.json()) as { message?: string };

        if (!response.ok) {
          setStatus({
            kind: "error",
            message:
              data.message ?? "We could not submit your inquiry. Please review your details and try again.",
          });

          return;
        }

        form.reset();
        setStatus({
          kind: "success",
          message:
            data.message ??
            "Thank you. An Aurelia planning editor will review your brief shortly.",
        });
      } catch {
        setStatus({
          kind: "error",
          message:
            "We could not submit your inquiry just now. Please try again shortly.",
        });
      }
    });
  };

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="space-y-3">
          <span className="field-label">Destination Interest</span>
          <select className="field-shell" defaultValue="" name="destinationInterest" required>
            <option disabled value="">
              Select a destination or style
            </option>
            {destinations.map((destination) => (
              <option key={destination.name} value={destination.name}>
                {destination.name}
              </option>
            ))}
            <option value="Multi-stop journey">Multi-stop journey</option>
            <option value="Residence-led escape">Residence-led escape</option>
          </select>
        </label>

        <label className="space-y-3">
          <span className="field-label">Travel Dates</span>
          <input
            className="field-shell"
            name="travelDates"
            placeholder="September 2026 / flexible"
            required
            type="text"
          />
        </label>

        <label className="space-y-3">
          <span className="field-label">Number Of Guests</span>
          <select className="field-shell" defaultValue="" name="guestCount" required>
            <option disabled value="">
              Select party size
            </option>
            <option value="1-2 guests">1-2 guests</option>
            <option value="3-4 guests">3-4 guests</option>
            <option value="5-8 guests">5-8 guests</option>
            <option value="9+ guests">9+ guests</option>
          </select>
        </label>

        <label className="space-y-3">
          <span className="field-label">Email</span>
          <input
            className="field-shell"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
      </div>

      <label className="space-y-3">
        <span className="field-label">Notes</span>
        <textarea
          className="field-shell min-h-[170px] resize-y"
          name="notes"
          placeholder="Tell us about the atmosphere you want, the pace you prefer, and anything already fixed."
        />
      </label>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          disabled={isPending}
          type="submit"
        >
          <span>{isPending ? "Sending Inquiry" : "Request a Private Consultation"}</span>
          <span aria-hidden="true">→</span>
        </button>
        <p className="text-sm leading-7 text-white/48">
          A planning editor typically replies within one business day.
        </p>
      </div>

      <p
        aria-live="polite"
        className={
          status.kind === "error"
            ? "rounded-[20px] border border-[#9e674d]/35 bg-[#3a241b]/55 px-4 py-3 text-sm text-[#f2d4c4]"
            : status.kind === "success"
              ? "rounded-[20px] border border-[#8f7b55]/35 bg-[#2d271b]/55 px-4 py-3 text-sm text-[#efe3ca]"
              : "sr-only"
        }
      >
        {status.message}
      </p>
    </form>
  );
}
