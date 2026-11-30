"use client";

import { useState, type FormEvent } from "react";
import { isValidEmail } from "@/lib/format";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <section className="bg-paper px-5 py-20 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 border-y border-rule py-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="label text-ash">Daftar privat</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.04]">
              Akses pertama, <span className="italic">tanpa suara</span>.
            </h2>
            <p className="mt-5 max-w-[40ch] text-[0.9rem] leading-relaxed text-ink/55">
              Rilis koleksi, catatan atelier, dan tidak ada yang lain. Dua surat satu musim, tidak
              pernah lebih.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="w-full">
            <div className="mt-1 flex flex-col gap-4 sm:mt-0 sm:flex-row sm:gap-3">
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Alamat email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="alamat@email.com"
                  aria-invalid={status === "error"}
                  aria-describedby="newsletter-status"
                  autoComplete="email"
                  className="w-full border-b border-ink/20 bg-transparent pb-3 text-[0.95rem] outline-none transition-colors focus:border-ink"
                />
              </div>
              <button
                type="submit"
                className="label shrink-0 bg-ink px-8 py-4 text-paper transition-opacity duration-500 hover:opacity-85"
              >
                Berlangganan
              </button>
            </div>

            <p
              id="newsletter-status"
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-[1.1rem] text-[0.72rem] ${
                status === "error" ? "text-ink" : "text-ash"
              }`}
            >
              {status === "error" && "Mohon masukkan alamat email yang valid."}
              {status === "success" && "Anda sudah ada di daftar. Selamat datang di NOIRÉ."}
              {status === "idle" && "Kami tidak pernah membagikan alamat Anda."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
