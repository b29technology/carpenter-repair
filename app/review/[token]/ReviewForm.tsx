"use client";

import { useState } from "react";
import { Check, Star } from "lucide-react";
import { submitReviewAction } from "../actions";

type Tag = { id: string; label: string; sentence: string };

const RATING_WORDS = ["", "Poor", "Not good", "Okay", "Good", "Excellent"];

export function ReviewForm({ token, defaultName, tags }: { token: string; defaultName: string; tags: Tag[] }) {
  const [rating, setRating] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [edited, setEdited] = useState(false);
  const [name, setName] = useState(defaultName);

  function toggle(id: string) {
    const next = picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id];
    setPicked(next);
    // Build the text from the picked options until the customer types their own.
    if (!edited) {
      setComment(
        tags
          .filter((t) => next.includes(t.id))
          .map((t) => t.sentence)
          .join(" ")
      );
    }
  }

  return (
    <form action={submitReviewAction} className="mt-5 space-y-5">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="rating" value={rating || ""} />
      <input type="hidden" name="tags" value={picked.join(",")} />

      <div>
        <div className="text-sm font-bold text-[#1F1B18]">1. Tap the stars</div>
        <div className="mt-2 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              onClick={() => setRating(n)}
              className="p-1"
            >
              <Star
                className={`h-9 w-9 ${n <= rating ? "fill-amber-400 text-amber-400" : "text-[#D9CFC2]"}`}
              />
            </button>
          ))}
          <span className="ml-2 text-sm font-bold text-[#8A7D71]">{RATING_WORDS[rating]}</span>
        </div>
      </div>

      <div>
        <div className="text-sm font-bold text-[#1F1B18]">2. What did you like? (tap any)</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((t) => {
            const on = picked.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggle(t.id)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-2 text-sm font-semibold ${
                  on ? "border-[#C59B63] bg-[#C59B63] text-white" : "border-[#EFE8DD] bg-white text-[#5A5046]"
                }`}
              >
                {on && <Check className="h-4 w-4" />}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="comment" className="text-sm font-bold text-[#1F1B18]">
          3. Your review <span className="font-normal text-[#8A7D71]">(change it if you like)</span>
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={3}
          maxLength={1000}
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            setEdited(true);
          }}
          placeholder="Tap the options above, or write a line in your own words."
          className="mt-2 w-full rounded-xl border border-[#EFE8DD] bg-[#FAF6EF] p-3 text-sm text-[#1F1B18] outline-none focus:border-[#C59B63]"
        />
      </div>

      <div>
        <label htmlFor="name" className="text-sm font-bold text-[#1F1B18]">
          4. Your name
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-xl border border-[#EFE8DD] bg-[#FAF6EF] p-3 text-sm text-[#1F1B18] outline-none focus:border-[#C59B63]"
        />
      </div>

      <button
        type="submit"
        disabled={rating === 0}
        className="w-full rounded-full bg-[#C59B63] py-3.5 text-sm font-black text-white disabled:opacity-40"
      >
        {rating === 0 ? "Tap the stars to continue" : "Submit review"}
      </button>
    </form>
  );
}
