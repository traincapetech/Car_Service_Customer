
"use client";

import { useState } from "react";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import Link from "next/link";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  category: "",
  bookingId: "",
  message: "",
  consent: false,
};

const categories = [
  "General Enquiry",
  "Booking and Service Support",
  "Payment and Refund",
  "Service Quality Complaint",
  "Warranty Claim",
  "Service Centre Partnership",
  "Grievance Redressal",
  "Other",
];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setFeedback(null);

    const phone = form.phone.trim();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setFeedback({
        type: "error",
        message: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    if (form.fullName.trim().length < 2) {
      setFeedback({
        type: "error",
        message: "Please enter your full name.",
      });
      return;
    }

    if (form.message.trim().length < 10) {
      setFeedback({
        type: "error",
        message: "Please enter at least 10 characters in your message.",
      });
      return;
    }

    if (!form.consent) {
      setFeedback({
        type: "error",
        message: "Please accept the privacy policy.",
      });
      return;
    }

    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("Support service is not configured.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: form.fullName.trim(),
            email: form.email.trim(),
            phone: `+91${phone}`,
            category: form.category,
            bookingId: form.bookingId.trim(),
            message: form.message.trim(),
            consent: form.consent,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit your request."
        );
      }

      setFeedback({
        type: "success",
        message: data.ticketId
          ? `Your request has been submitted successfully. Ticket ID: ${data.ticketId}`
          : "Your request has been submitted successfully.",
      });

      setForm(initialForm);

    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${
            feedback.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 size={20} className="shrink-0" />
          ) : (
            <AlertCircle size={20} className="shrink-0" />
          )}

          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">

        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Full Name *
          </label>

          <input
            id="fullName"
            type="text"
            name="fullName"
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            maxLength={100}
            required
            className={inputClass}
          />
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Mobile Number *
          </label>

          <div className="flex overflow-hidden rounded-lg border border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

            <span className="flex items-center border-r border-slate-300 bg-slate-100 px-3 text-sm text-slate-600">
              +91
            </span>

            <input
              id="phone"
              type="tel"
              name="phone"
              inputMode="numeric"
              autoComplete="tel-national"
              value={form.phone}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  phone: event.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10),
                }))
              }
              placeholder="Enter mobile number"
              required
              className="w-full min-w-0 px-3 py-3 text-sm outline-none"
            />

          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email Address *
          </label>

          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email address"
            maxLength={254}
            required
            className={inputClass}
          />
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Query Category *
          </label>

          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">Select category</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Booking ID */}
      <div>
        <label
          htmlFor="bookingId"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Booking ID (Optional)
        </label>

        <input
          id="bookingId"
          type="text"
          name="bookingId"
          value={form.bookingId}
          onChange={handleChange}
          placeholder="Enter your booking reference"
          maxLength={100}
          className={inputClass}
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Your Message *
        </label>

        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          minLength={10}
          maxLength={2000}
          placeholder="Describe your query or concern..."
          required
          className={`${inputClass} resize-y`}
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {form.message.length}/2000
        </p>
      </div>

      {/* Consent */}
      <div className="flex items-start gap-3">

        <input
          id="consent"
          type="checkbox"
          name="consent"
          checked={form.consent}
          onChange={handleChange}
          required
          className="mt-1 h-4 w-4 accent-blue-600"
        />

        <label
          htmlFor="consent"
          className="text-sm leading-relaxed text-slate-600"
        >
          I agree to the{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-blue-600 hover:underline"
          >
            Privacy Policy
          </Link>{" "}
          and consent to being contacted regarding my request.
        </label>

      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send size={18} />
            Submit Request
          </>
        )}
      </button>

    </form>
  );
}
