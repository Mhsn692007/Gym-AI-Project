"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({ name: formData.name, email: formData.email, message: formData.message });

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gym-white/70 mb-2"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gym-white/70 mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gym-white/70 mb-2"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors"
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gym-white/70 mb-2"
          >
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white focus:outline-none focus:border-gym-red transition-colors"
          >
            <option value="">Select a subject</option>
            <option value="membership">Membership Inquiry</option>
            <option value="training">Personal Training</option>
            <option value="classes">Group Classes</option>
            <option value="general">General Question</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gym-white/70 mb-2"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors resize-none"
          placeholder="Tell us how we can help you..."
        />
      </div>

      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm text-center">
          Message sent successfully! We&apos;ll get back to you soon.
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm text-center">
          Something went wrong. Please try again.
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-gym-red hover:bg-gym-red-dark text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gym-red/25 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
