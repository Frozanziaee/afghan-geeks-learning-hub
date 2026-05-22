"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    event.currentTarget.reset();
  }

  return (
    <form className="space-y-6 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm" onSubmit={handleSubmit}>
      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-2">
          Name
        </span>

        <input
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          name="name"
          placeholder="Your name"
          required
        />
      </label>

      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </span>

        <input
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          name="email"
          type="email"
          placeholder="your@email.com"
          required
        />
      </label>

      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-2">
          Message
        </span>

        <textarea
          className="w-full border border-gray-300 rounded-lg px-4 py-3 min-h-[140px] outline-none focus:ring-2 focus:ring-blue-500"
          name="message"
          placeholder="Write your message here..."
          required
        />
      </label>

      <button
        className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium"
        type="submit"
      >
        Send Message
      </button>

      {submitted && (
        <p className="text-green-600 font-medium">
          Thank you! This demo form shows a success message without a backend.
        </p>
      )}
    </form>
  );
}