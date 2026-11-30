"use client";

import { useState, type FormEvent } from "react";
import { isValidEmail } from "@/lib/format";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: FormState = { name: "", email: "", subject: "Pertanyaan umum", message: "" };

const subjects = [
  "Pertanyaan umum",
  "Pesanan & pengiriman",
  "Pengembalian",
  "Media & pers",
  "Grosir",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Mohon beri tahu nama Anda.";
    if (!isValidEmail(form.email)) next.email = "Mohon masukkan alamat email yang valid.";
    if (form.message.trim().length < 12) next.message = "Mohon tambahkan sedikit detail (minimal 12 karakter).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setSent(true);
    setForm(EMPTY);
    setErrors({});
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full"
      onChange={() => {
        if (Object.keys(errors).length > 0) setErrors({});
        if (sent) setSent(false);
      }}
    >
      {sent && (
        <div
          role="status"
          className="mb-8 border border-ink/15 bg-bone px-5 py-4 text-[0.82rem] leading-relaxed text-ink/70"
        >
          Pesan Anda telah disiapkan. Ini formulir demo — tidak ada yang dikirim dan tidak ada data
          yang keluar dari browser Anda.
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label-sm text-ash">
            Nama
          </label>
          <input
            id="contact-name"
            name="name"
            value={form.name}
            autoComplete="name"
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`mt-2 w-full border-b bg-transparent pb-2.5 text-[0.9rem] outline-none transition-colors ${
              errors.name ? "border-ink" : "border-ink/20 focus:border-ink"
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-2 text-[0.7rem] text-ink/60">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="label-sm text-ash">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            autoComplete="email"
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`mt-2 w-full border-b bg-transparent pb-2.5 text-[0.9rem] outline-none transition-colors ${
              errors.email ? "border-ink" : "border-ink/20 focus:border-ink"
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-2 text-[0.7rem] text-ink/60">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-subject" className="label-sm text-ash">
          Subjek
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={form.subject}
          onChange={(event) => setForm({ ...form, subject: event.target.value })}
          className="mt-2 w-full appearance-none border-b border-ink/20 bg-transparent pb-2.5 text-[0.9rem] font-normal outline-none transition-colors focus:border-ink"
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-message" className="label-sm text-ash">
          Pesan
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`mt-2 w-full resize-none border-b bg-transparent pb-2.5 text-[0.9rem] leading-relaxed outline-none transition-colors ${
            errors.message ? "border-ink" : "border-ink/20 focus:border-ink"
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-[0.7rem] text-ink/60">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="label mt-9 bg-ink px-9 py-4 text-paper transition-opacity duration-500 hover:opacity-85"
      >
        Kirim pesan
      </button>
    </form>
  );
}
