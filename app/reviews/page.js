"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

function StarRating({ rating, interactive = false, onChange }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type={interactive ? "button" : undefined}
          disabled={!interactive}
          className={`${interactive ? "cursor-pointer" : "cursor-default"}`}
          onClick={() => interactive && onChange(star)}
          onMouseEnter={() => interactive && setHovered(star)}
          onMouseLeave={() => interactive && setHovered(0)}
        >
          <svg
            className={`w-5 h-5 transition-colors ${
              star <= (interactive ? hovered || rating : rating)
                ? "text-gym-red"
                : "text-gym-gray-light"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    rating: 0,
    membership_type: "",
    review: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function fetchReviews() {
    const { data, error: fetchError } = await supabase
      .from("reviews")
      .select("*")
      .eq("approved", true)
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setReviews(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    const { error: insertError } = await supabase.from("reviews").insert({
      name: formData.name,
      rating: formData.rating,
      membership_type: formData.membership_type,
      review: formData.review,
    });

    if (insertError) {
      setSubmitError(insertError.message);
      setSubmitting(false);
      return;
    }

    setSubmitSuccess(true);
    setFormData({ name: "", rating: 0, membership_type: "", review: "" });
    setSubmitting(false);
  };

  return (
    <>
      <section className="pt-32 pb-20 bg-gym-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="px-4 py-2 bg-gym-red/10 border border-gym-red/30 rounded-full text-gym-red text-sm font-medium tracking-wide uppercase">
              Testimonials
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mt-6 mb-6">
              WHAT OUR <span className="text-gym-red">MEMBERS SAY</span>
            </h1>
            <p className="text-lg text-gym-white/60 leading-relaxed">
              Real feedback from real members who have transformed their lives
              at IronForge Gym.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gym-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-gym-red border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {error && (
            <div className="max-w-md mx-auto p-6 bg-red-500/10 border border-red-500/30 rounded-2xl text-center">
              <p className="text-red-400 font-medium">
                Failed to load reviews
              </p>
              <p className="text-red-400/60 text-sm mt-1">{error}</p>
            </div>
          )}

          {!loading && !error && reviews.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gym-white/40 text-lg">
                No reviews available yet.
              </p>
            </div>
          )}

          {!loading && !error && reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="p-8 bg-gym-gray rounded-2xl border border-gym-gray-light/50 flex flex-col"
                >
                  <StarRating rating={review.rating} />
                  <p className="text-gym-white/60 text-sm leading-relaxed mt-4 mb-6 flex-1">
                    &ldquo;{review.review}&rdquo;
                  </p>
                  <div className="border-t border-gym-gray-light/50 pt-4">
                    <p className="text-white font-bold text-sm">
                      {review.name}
                    </p>
                    {review.membership_type && (
                      <p className="text-gym-red text-xs font-medium mt-1">
                        {review.membership_type} Member
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-gym-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              LEAVE A <span className="text-gym-red">REVIEW</span>
            </h2>
            <p className="text-gym-white/50">
              Share your experience with the IronForge community.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gym-white/70 mb-2"
                >
                  Your Name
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
                  htmlFor="membership_type"
                  className="block text-sm font-medium text-gym-white/70 mb-2"
                >
                  Membership Type
                </label>
                <select
                  id="membership_type"
                  name="membership_type"
                  value={formData.membership_type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white focus:outline-none focus:border-gym-red transition-colors"
                >
                  <option value="">Select membership</option>
                  <option value="Starter">Starter</option>
                  <option value="Pro">Pro</option>
                  <option value="Elite">Elite</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gym-white/70 mb-2">
                Rating
              </label>
              <StarRating
                rating={formData.rating}
                interactive
                onChange={(val) => setFormData({ ...formData, rating: val })}
              />
            </div>

            <div>
              <label
                htmlFor="review"
                className="block text-sm font-medium text-gym-white/70 mb-2"
              >
                Your Review
              </label>
              <textarea
                id="review"
                name="review"
                value={formData.review}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-gym-gray border border-gym-gray-light/50 rounded-lg text-white placeholder-gym-white/30 focus:outline-none focus:border-gym-red transition-colors resize-none"
                placeholder="Tell us about your experience at IronForge..."
              />
            </div>

            {submitSuccess && (
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm text-center">
                Thank you! Your review has been submitted and will appear once
                approved.
              </div>
            )}

            {submitError && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm text-center">
                Failed to submit review. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || formData.rating === 0}
              className="w-full py-4 bg-gym-red hover:bg-gym-red-dark text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-gym-red/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
