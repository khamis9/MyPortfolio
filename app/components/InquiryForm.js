"use client";

import { useState } from "react";
import { contact } from "@/lib/content";

const label = "kh-t13 flex flex-col gap-1.5 font-mono text-[13px] text-muted-2";
const field =
  "rounded-[10px] border border-white/12 bg-bg px-3.5 font-sans text-[16px] text-text";

export default function InquiryForm() {
  const [status, setStatus] = useState(null); // null | "sending" | "ok" | "error"
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"), // honeypot
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 rounded-[14px] border border-white/8 bg-card-2 p-7"
    >
      <label className={label}>
        {contact.fields.name}
        <input type="text" name="name" required maxLength={60} className={`${field} min-h-11`} />
      </label>
      <label className={label}>
        {contact.fields.email}
        <input type="email" name="email" required maxLength={120} className={`${field} min-h-11`} />
      </label>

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
        {contact.fields.message}
        <textarea
          name="message"
          rows={4}
          required
          maxLength={1000}
          className={`${field} resize-y py-3`}
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 cursor-pointer rounded-[10px] border-0 bg-accent font-sans text-[16px] font-semibold text-on-accent disabled:opacity-60"
      >
        {status === "sending" ? contact.sending : contact.submit}
      </button>

      {status === "ok" && (
        <p className="font-mono text-[13px] text-accent">{contact.success}</p>
      )}
      {status === "error" && <p className="font-mono text-[13px] text-red-400">{errorMsg}</p>}
    </form>
  );
}
