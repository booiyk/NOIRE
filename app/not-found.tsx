import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center px-5 pt-28">
      <div className="text-center">
        <p className="label text-ash">Kesalahan 404</p>
        <h1 className="mt-5 font-display text-[clamp(3rem,10vw,7rem)] leading-none">Garisnya hilang.</h1>
        <p className="mx-auto mt-6 max-w-[38ch] text-sm leading-relaxed text-ash">
          Halaman yang Anda cari bukan bagian dari koleksi ini.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="label border border-ink px-7 py-4 transition-colors duration-500 hover:bg-ink hover:text-paper"
          >
            Jelajahi koleksi
          </Link>
          <Link href="/" className="label link-line text-ink/55 transition-colors hover:text-ink">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
