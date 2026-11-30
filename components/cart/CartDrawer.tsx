"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { getProductById } from "@/lib/products";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  formatPrice,
  isValidEmail,
  orderNumber,
} from "@/lib/format";
import { EASE, drawerPanel, overlayFade } from "@/lib/motion";
import type { CartLineDetailed } from "@/lib/types";

type Step = "cart" | "details" | "done";

interface FormState {
  name: string;
  email: string;
  address: string;
  city: string;
  postal: string;
}

const EMPTY_FORM: FormState = { name: "", email: "", address: "", city: "", postal: "" };

export function CartDrawer() {
  const lines = useCartStore((state) => state.lines);
  const isOpen = useCartStore((state) => state.isOpen);
  const close = useCartStore((state) => state.close);
  const remove = useCartStore((state) => state.remove);
  const setQty = useCartStore((state) => state.setQty);
  const changeSize = useCartStore((state) => state.changeSize);
  const clear = useCartStore((state) => state.clear);
  const reduced = useReducedMotion();

  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const detailed = useMemo<CartLineDetailed[]>(() => {
    return lines.flatMap((line) => {
      const product = getProductById(line.productId);
      if (!product) return [];
      return [{ ...line, product, lineTotal: product.price * line.qty }];
    });
  }, [lines]);

  const subtotal = detailed.reduce((total, line) => total + line.lineTotal, 0);
  const itemCount = detailed.reduce((total, line) => total + line.qty, 0);
  const shippingFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = shippingFree ? 0 : STANDARD_SHIPPING_COST;
  const total = subtotal + shippingCost;

  useEffect(() => {
    if (!isOpen) {
      const timer = window.setTimeout(() => {
        if (step === "done") {
          setStep("cart");
          setForm(EMPTY_FORM);
          setConfirmation(null);
        }
      }, 400);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Mohon masukkan nama lengkap Anda.";
    if (!isValidEmail(form.email)) next.email = "Mohon masukkan alamat email yang valid.";
    if (form.address.trim().length < 6) next.address = "Mohon masukkan alamat pengiriman yang lengkap.";
    if (form.city.trim().length < 2) next.city = "Kota wajib diisi.";
    if (!/^[0-9]{4,8}$/.test(form.postal.trim())) next.postal = "Kode pos harus 4–8 angka.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function placeOrder() {
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setConfirmation(orderNumber());
      setStep("done");
      clear();
      setSubmitting(false);
    }, 900);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[95]">
          <motion.button
            type="button"
            aria-label="Tutup keranjang"
            className="absolute inset-0 cursor-default bg-obsidian/55 backdrop-blur-[2px]"
            variants={overlayFade}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={close}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang belanja"
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-paper shadow-[-24px_0_60px_-30px_rgba(0,0,0,0.35)]"
            variants={reduced ? overlayFade : drawerPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Kepala panel */}
            <div className="flex items-center justify-between border-b border-rule px-6 py-5">
              <div className="flex items-baseline gap-3">
                <h2 className="label">
                  {step === "details" ? "Pembayaran" : step === "done" ? "Konfirmasi" : "Keranjang Anda"}
                </h2>
                {step === "cart" && (
                  <span className="label text-ash">
                    {itemCount} {itemCount === 1 ? "barang" : "barang"}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Tutup keranjang"
                className="p-1 text-ink/50 transition-colors hover:text-ink"
              >
                <svg width="15" height="15" viewBox="0 0 14 14" aria-hidden>
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.1" />
                </svg>
              </button>
            </div>

            {/* Isi */}
            <div className="flex-1 overflow-y-auto">
              {step === "cart" && (
                <>
                  {detailed.length === 0 ? (
                    <div className="flex h-full min-h-[320px] flex-col items-center justify-center px-8 text-center">
                      <p className="font-display text-[1.6rem]">Keranjang Anda kosong.</p>
                      <p className="mt-3 max-w-[22ch] text-sm leading-relaxed text-ash">
                        Setiap lemari dimulai dari satu potongan yang dipikirkan.
                      </p>
                      <button
                        type="button"
                        onClick={close}
                        className="label mt-8 border border-ink px-6 py-3.5 transition-colors duration-500 hover:bg-ink hover:text-paper"
                      >
                        Lanjut belanja
                      </button>
                    </div>
                  ) : (
                    <ul>
                      <AnimatePresence initial={false}>
                        {detailed.map((line) => (
                          <motion.li
                            key={line.key}
                            layout={!reduced}
                            initial={reduced ? undefined : { opacity: 0, height: 0 }}
                            animate={reduced ? undefined : { opacity: 1, height: "auto" }}
                            exit={reduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden border-b border-rule"
                          >
                            <div className="flex gap-4 px-6 py-5">
                              <div className="relative aspect-[4/5] w-[74px] shrink-0 overflow-hidden bg-bone">
                                <Image
                                  src={line.product.images[0].src}
                                  alt={line.product.images[0].alt}
                                  fill
                                  sizes="80px"
                                  className="photo object-cover"
                                />
                              </div>

                              <div className="flex min-w-0 flex-1 flex-col">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="truncate text-[0.86rem] leading-snug">{line.product.name}</p>
                                    <p className="label-sm mt-1.5 text-ash">{line.color}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => remove(line.key)}
                                    aria-label={`Hapus ${line.product.name} dari keranjang`}
                                    className="mt-0.5 text-ink/35 transition-colors hover:text-ink"
                                  >
                                    <svg width="11" height="11" viewBox="0 0 14 14" aria-hidden>
                                      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.2" />
                                    </svg>
                                  </button>
                                </div>

                                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                                  <label className="label-sm flex items-center gap-1.5 text-ash">
                                    Ukuran
                                    <span className="relative inline-flex items-center">
                                      <select
                                        value={line.size}
                                        onChange={(event) => changeSize(line.key, event.target.value)}
                                        aria-label={`Ukuran untuk ${line.product.name}`}
                                        className="appearance-none border-b border-ink/20 bg-transparent pb-0.5 pl-0 pr-4 text-[0.6rem] tracking-[0.18em] text-ink outline-none"
                                      >
                                        {line.product.sizes.map((size) => (
                                          <option key={size} value={size}>
                                            {size}
                                          </option>
                                        ))}
                                      </select>
                                      <svg
                                        aria-hidden
                                        width="7"
                                        height="4"
                                        viewBox="0 0 8 5"
                                        fill="none"
                                        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink/40"
                                      >
                                        <path d="M0 0l4 4 4-4" stroke="currentColor" strokeWidth="1" />
                                      </svg>
                                    </span>
                                  </label>

                                  <div className="flex items-center border border-ink/15">
                                    <button
                                      type="button"
                                      onClick={() => setQty(line.key, line.qty - 1)}
                                      aria-label={`Kurangi jumlah ${line.product.name}`}
                                      className="px-2 py-1 text-xs text-ink/60 transition-colors hover:text-ink"
                                    >
                                      −
                                    </button>
                                    <span className="min-w-[1.5rem] text-center text-[0.7rem] tabular-nums">
                                      {line.qty}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setQty(line.key, line.qty + 1)}
                                      aria-label={`Tambah jumlah ${line.product.name}`}
                                      className="px-2 py-1 text-xs text-ink/60 transition-colors hover:text-ink"
                                    >
                                      +
                                    </button>
                                  </div>

                                  <span className="ml-auto text-[0.82rem] tabular-nums">
                                    {formatPrice(line.lineTotal)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  )}
                </>
              )}

              {step === "details" && (
                <div className="px-6 py-6">
                  <p className="text-sm leading-relaxed text-ink/60">
                    Ini adalah simulasi pembayaran. Tidak ada pembayaran yang diproses dan tidak ada
                    data yang keluar dari browser Anda.
                  </p>

                  {/* onChange di level wadah menghapus status error begitu
                      pengguna memperbaiki isian, bukan menunggu submit ulang */}
                  <div
                    className="mt-6 space-y-5"
                    onChange={() => {
                      if (Object.keys(errors).length > 0) setErrors({});
                    }}
                  >
                    <Field
                      id="name"
                      label="Nama lengkap"
                      value={form.name}
                      error={errors.name}
                      onChange={(value) => setForm({ ...form, name: value })}
                      autoComplete="name"
                    />
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      value={form.email}
                      error={errors.email}
                      onChange={(value) => setForm({ ...form, email: value })}
                      autoComplete="email"
                    />
                    <Field
                      id="address"
                      label="Alamat"
                      value={form.address}
                      error={errors.address}
                      onChange={(value) => setForm({ ...form, address: value })}
                      autoComplete="street-address"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Field
                        id="city"
                        label="Kota"
                        value={form.city}
                        error={errors.city}
                        onChange={(value) => setForm({ ...form, city: value })}
                        autoComplete="address-level2"
                      />
                      <Field
                        id="postal"
                        label="Kode pos"
                        value={form.postal}
                        error={errors.postal}
                        onChange={(value) => setForm({ ...form, postal: value })}
                        autoComplete="postal-code"
                        inputMode="numeric"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === "done" && (
                <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M4 12.5 9.2 18 20 6.5" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </span>
                  <p className="mt-6 font-display text-[1.7rem] leading-tight">Pesanan diterima.</p>
                  <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-ash">
                    Konfirmasi telah disiapkan untuk{" "}
                    <span className="text-ink">{form.email || "email Anda"}</span>. Ini simulasi —
                    tidak ada pembayaran yang diambil.
                  </p>
                  <p className="label mt-8 text-ash">Nomor pesanan</p>
                  <p className="mt-2 text-sm tracking-[0.2em]">{confirmation}</p>
                  <button
                    type="button"
                    onClick={close}
                    className="label mt-10 border border-ink px-7 py-3.5 transition-colors duration-500 hover:bg-ink hover:text-paper"
                  >
                    Lanjut belanja
                  </button>
                </div>
              )}
            </div>

            {/* Kaki panel */}
            {step !== "done" && detailed.length > 0 && (
              <div className="border-t border-rule px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="label text-ash">Subtotal</span>
                  <span className="text-[1.05rem] tabular-nums">{formatPrice(subtotal)}</span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <span className="label text-ash">Ongkir</span>
                  <span className="text-[0.9rem] tabular-nums text-ink/70">
                    {shippingFree ? "Gratis" : formatPrice(shippingCost)}
                  </span>
                </div>

                <p className="mt-2 text-[0.72rem] leading-relaxed text-ash">
                  {shippingFree
                    ? "Gratis ongkir diterapkan."
                    : `Tambah ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} untuk gratis ongkir.`}
                </p>

                <div className="mt-4 h-px w-full bg-rule" />

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="label">Total</span>
                  <span className="text-[1.05rem] tabular-nums">{formatPrice(total)}</span>
                </div>

                {step === "cart" ? (
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="label mt-6 w-full bg-ink py-4 text-paper transition-opacity duration-500 hover:opacity-85"
                  >
                    Lanjut ke pembayaran
                  </button>
                ) : (
                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={placeOrder}
                      disabled={submitting}
                      className="label w-full bg-ink py-4 text-paper transition-opacity duration-500 hover:opacity-85 disabled:opacity-50"
                    >
                      {submitting ? "Memproses…" : `Buat pesanan — ${formatPrice(total)}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="label w-full border border-rule py-3.5 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                    >
                      Kembali ke keranjang
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "email";
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="label-sm text-ash">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full border-b bg-transparent pb-2 text-sm outline-none transition-colors ${
          error ? "border-ink" : "border-ink/20 focus:border-ink"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.7rem] text-ink/60">
          {error}
        </p>
      )}
    </div>
  );
}
