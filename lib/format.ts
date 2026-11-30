/** Ambang gratis ongkir dalam rupiah. */
export const FREE_SHIPPING_THRESHOLD = 1_500_000;

/** Tarif kirim dalam negeri di bawah ambang gratis ongkir (lihat /shipping). */
export const STANDARD_SHIPPING_COST = 120_000;

/**
 * Format rupiah tanpa Intl: pemisah ribuan dibuat manual agar hasil di server
 * dan di browser identik (Intl bisa berbeda soal spasi pada mata uang).
 */
export function formatPrice(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "-" : "";
  const digits = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}Rp ${digits}`;
}

export function lineKey(productId: string, size: string, color: string): string {
  return `${productId}__${size}__${color}`;
}

export function orderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `NRE-${stamp}${rand}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value.trim());
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
