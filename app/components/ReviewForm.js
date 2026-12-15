"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { reviews } from "@/lib/content";

const t = reviews.form;
const label = "kh-t13 flex flex-col gap-1.5 font-mono text-[13px] text-muted-2";
const field =
  "min-h-11 rounded-[10px] border border-white/12 bg-bg px-3.5 font-sans text-[16px] text-text";

// "Write a review" button that expands into an inline form inside its card.
export default function ReviewForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState(null); // null | "sending" | "ok" | "error"
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          role: data.get("role"),
          rating,
          message: data.get("message"),
          website: data.get("website"), // honeypot
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("ok");
      form.reset();
      setRating(5);
      setOpen(false);
      router.refresh();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  if (!open) {
    return (
      <>
        <button
          type="button"
          onClick={() => {
            setStatus(null);
            setOpen(true);
          }}
          className="flex min-h-11 cursor-pointer items-center rounded-[10px] border border-white/16 bg-transparent px-[18px] font-medium text-text"
        >
          {reviews.cta.label}
        </button>
        {status === "ok" && <p className="font-mono text-[13px] text-accent">{t.success}</p>}
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3.5">
      <label className={label}>
        {t.name}
        <input name="name" type="text" required maxLength={60} className={field} />
      </label>
      <label className={label}>
        {t.role}
        <input name="role" type="text" maxLength={60} className={field} />
      </label>

      <div className={label} role="group" aria-label={t.rating}>
        {t.rating}
        <div className="flex gap-1 text-[24px] leading-none">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} out of 5 stars`}
              aria-pressed={rating === n}
              onClick={() => setRating(n)}
              className={`min-h-11 min-w-9 cursor-pointer bg-transparent ${
                n <= rating ? "text-accent" : "text-white/20"
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {/* Honeypot: hidden from real users, catches simple bots. */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        aria-hidden="true"
      />

      <label className={label}>
        {t.message}
        <textarea
          name="message"
          rows={4}
          required
          maxLength={500}
          className={`${field} resize-y py-3`}
        />
      </label>

      <div className="flex gap-2.5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-11 cursor-pointer rounded-[10px] border-0 bg-accent px-[18px] font-sans text-[16px] font-semibold text-on-accent disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="min-h-11 cursor-pointer rounded-[10px] border border-white/16 bg-transparent px-[18px] font-medium text-text"
        >
          {t.cancel}
        </button>
      </div>
      {status === "error" && <p className="font-mono text-[13px] text-red-400">{errorMsg}</p>}
    </form>
  );
}
