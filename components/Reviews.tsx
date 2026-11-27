"use client";

import { useEffect, useState } from "react";

type Review = {
  id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
};

const storageKey = "shiva-travels-reviews-v1";

function isReview(value: unknown): value is Review {
  if (!value || typeof value !== "object") return false;
  const review = value as Record<string, unknown>;
  return typeof review.id === "string"
    && typeof review.name === "string"
    && typeof review.rating === "number"
    && Number.isInteger(review.rating)
    && review.rating >= 1
    && review.rating <= 5
    && typeof review.message === "string"
    && typeof review.createdAt === "string"
    && Number.isFinite(Date.parse(review.createdAt));
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (!Array.isArray(parsed) || !parsed.every(isReview)) {
          throw new Error("Saved review data is invalid.");
        }
        setReviews(parsed);
      }
      setStorageReady(true);
    } catch {
      setStatus("We couldn’t load reviews saved in this browser.");
    }
  }, []);

  function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!storageReady) return;
    if (!trimmedName || !trimmedMessage || rating < 1 || rating > 5) {
      setStatus("Enter your name, choose a rating, and write a review before submitting.");
      return;
    }

    const review: Review = {
      id: `${Date.now()}`,
      name: trimmedName,
      rating,
      message: trimmedMessage,
      createdAt: new Date().toISOString()
    };
    const updatedReviews = [review, ...reviews];

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updatedReviews));
    } catch {
      setStatus("Your review couldn’t be saved. Check your browser’s storage settings and try again.");
      return;
    }

    setReviews(updatedReviews);
    setName("");
    setRating(0);
    setMessage("");
    setStatus("Thanks! Your review has been saved in this browser.");
  }

  return (
    <section className="section reviews-section" id="reviews">
      <div className="eyebrow" style={{ color: "#b47a27" }}>Guest feedback</div>
      <h2>Ratings &amp; reviews</h2>
      <p className="muted">Share how your Himachal trip went. Reviews are saved in this browser only.</p>
      <div className="reviews-layout">
        <form className="review-form" onSubmit={submitReview}>
          <h3>Leave a review</h3>
          <label className="field">
            Your name
            <input required maxLength={60} value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <fieldset className="rating-field">
            <legend>Your rating</legend>
            <div className="rating-buttons">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  aria-label={`${value} out of 5 stars`}
                  aria-pressed={rating === value}
                  className={value <= rating ? "rating-star selected" : "rating-star"}
                  key={value}
                  onClick={() => setRating(value)}
                  type="button"
                >
                  ★
                </button>
              ))}
            </div>
          </fieldset>
          <label className="field">
            Your review
            <textarea required maxLength={1000} rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
          </label>
          <button className="btn" disabled={!storageReady || rating === 0} type="submit">Submit review</button>
          {status && <p className="review-status" role="status">{status}</p>}
        </form>
        <div className="review-list" aria-live="polite">
          {reviews.length === 0 ? (
            <div className="review-empty">No reviews yet. Be the first to share your experience.</div>
          ) : reviews.map((review) => (
            <article className="review-card" key={review.id}>
              <div className="review-card-top">
                <strong>{review.name}</strong>
                <time dateTime={review.createdAt}>{new Date(review.createdAt).toLocaleDateString()}</time>
              </div>
              <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
              <p>{review.message}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
