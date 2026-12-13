import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, Star, X } from 'lucide-react';
import type { CustomerReview } from '../types/bakery';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
  onAddReview: (review: Omit<CustomerReview, 'id' | 'date'>) => void;
}

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [occasion, setOccasion] = useState('Birthday Celebration');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const visibleCount = 3;
  const maxStart = Math.max(0, reviews.length - visibleCount);

  function handlePrev() {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  }

  function handleNext() {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  }

  const visibleReviews =
    reviews.length <= visibleCount
      ? reviews
      : reviews.slice(startIndex, startIndex + visibleCount);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;
    onAddReview({
      name: name.trim(),
      location: location.trim() || 'Mumbai',
      occasion: occasion.trim() || 'Celebration',
      quote: quote.trim(),
      rating,
    });
    setName('');
    setLocation('');
    setQuote('');
    setRating(5);
    setStartIndex(0);
    setIsFormOpen(false);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);
  }

  return (
    <section
      id="reviews"
      className="bg-[#F5EFE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Header & Controls */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl leading-[1.12] font-normal text-[#26150E] uppercase sm:text-[2.25rem]">
              SWEET WORDS
              <br />
              FROM OUR CUSTOMERS
            </h2>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer reviews"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#26150E]/20 text-[#26150E] transition-colors hover:bg-[#26150E] hover:text-[#F5EFE6]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer reviews"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#26150E]/20 text-[#26150E] transition-colors hover:bg-[#26150E] hover:text-[#F5EFE6]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                className="ml-2 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#26150E]/25 px-4 text-xs font-medium text-[#26150E] transition-colors hover:bg-[#26150E] hover:text-[#F5EFE6]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Share Your Review</span>
              </button>
            </div>

            {submittedNotice && (
              <p className="mt-4 text-xs font-medium text-[#7A5229]">
                Thank you! Your review has been added to our guestbook.
              </p>
            )}
          </div>

          {/* Right Review Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#26150E]/8 bg-[#FAF6F0] p-6 shadow-[0_10px_28px_-18px_rgba(38,21,14,0.18)]"
              >
                <div className="flex items-start gap-3.5">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 shrink-0 rounded-full object-cover border border-[#26150E]/12"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#26150E] text-xs font-semibold text-[#F5EFE6]">
                      {review.name.charAt(0)}
                    </div>
                  )}
                  <p className="text-xs leading-relaxed text-[#382117]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[#26150E]/8 pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#26150E]">
                      — {review.name}
                    </span>
                    <span className="text-[11px] text-[#6E4D3B]">
                      {review.occasion}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < review.rating
                            ? 'fill-[#C89F6E] text-[#C89F6E]'
                            : 'text-[#DFD2C0]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Add Review Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B0E09]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#26150E]/12 bg-[#FAF6F0] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between">
              <h3
                id="review-modal-title"
                className="font-display text-2xl font-medium text-[#26150E]"
              >
                Share Your Moment
              </h3>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Close review modal"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#4E3529] hover:bg-[#26150E]/8"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4E3529]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav K."
                  className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#26150E] focus:border-[#26150E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4E3529]">
                    City
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Mumbai"
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#26150E] focus:border-[#26150E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#4E3529]">
                    Occasion
                  </label>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="Anniversary"
                    className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#26150E] focus:border-[#26150E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4E3529]">
                  Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating
                            ? 'fill-[#C89F6E] text-[#C89F6E]'
                            : 'text-[#DFD2C0]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4E3529]">
                  Your Experience
                </label>
                <textarea
                  required
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Tell us about the flavor, texture, and celebration..."
                  className="w-full rounded-xl border border-[#26150E]/20 bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#26150E] focus:border-[#26150E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#26150E] py-3 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#382117]"
              >
                Publish Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
