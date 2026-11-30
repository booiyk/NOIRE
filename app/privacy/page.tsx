import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privasi",
  description:
    "Cara NOIRÉ menangani data Anda: keranjang dan favorit hanya tersimpan di browser, tanpa analitik dan tanpa pelacak pihak ketiga.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Layanan klien — Privasi"
      title="Data Anda, disimpan"
      accent="tenang"
      intro="NOIRÉ meminta sangat sedikit. Halaman ini menjelaskan apa yang situs simpan, ke mana datanya pergi, dan cara menghapusnya — dengan bahasa sehari-hari, bukan bahasa hukum yang berbelit."
      updated="November 2026"
      sections={[
        {
          id: "scope",
          title: "Cakupan kebijakan ini",
          paragraphs: [
            "Kebijakan ini berlaku untuk noire.studio dan seluruh halaman yang disajikan darinya: koleksi, halaman produk, keranjang, daftar favorit, dan formulir kontak.",
            "Versi ini adalah demonstrasi pengalaman digital NOIRÉ. Tidak ada pembayaran yang diproses, tidak ada pesanan yang dikirim, dan tidak ada sistem akun.",
          ],
        },
        {
          id: "collect",
          title: "Apa yang kami kumpulkan",
          paragraphs: [
            "Tidak ada data yang mengidentifikasi Anda meninggalkan perangkat Anda. Tidak ada basis data pelanggan di server, tidak ada login, dan tidak ada catatan pesanan yang kami simpan.",
          ],
          bullets: [
            "Keranjang dan favorit — hanya tersimpan di browser Anda.",
            "Formulir kontak dan buletin — divalidasi di browser, lalu dilepas. Tidak ada yang dikirim lewat email atau disimpan.",
            "Data pembayaran (nama, email, alamat) — dipakai untuk menyusun konfirmasi di layar saja, lalu dilepas saat panel ditutup.",
          ],
        },
        {
          id: "storage",
          title: "Penyimpanan lokal",
          paragraphs: [
            "Dua kunci ditulis ke penyimpanan lokal browser agar pilihan Anda bertahan setelah halaman dimuat ulang. Keduanya dapat dihapus kapan saja dengan membersihkan data situs.",
          ],
          bullets: [
            "noire.cart.v1 — produk, ukuran, warna, dan jumlah di keranjang Anda.",
            "noire.wishlist.v1 — penanda potongan yang Anda simpan.",
          ],
        },
        {
          id: "cookies",
          title: "Cookie dan analitik",
          paragraphs: [
            "Situs ini tidak memasang cookie dan tidak memuat analitik, iklan, atau perekam sesi. Tidak ada banner persetujuan karena tidak ada yang perlu disetujui.",
          ],
        },
        {
          id: "third-parties",
          title: "Pihak ketiga",
          paragraphs: [
            "Font dan foto disajikan dari domain ini, sehingga membuka halaman tidak mengirim permintaan ke layanan font atau jaringan gambar.",
            "Tautan Instagram, Pinterest, dan email membuka layanan pihak ketiga. Setelah Anda meninggalkan situs ini, kebijakan privasi mereka yang berlaku.",
          ],
        },
        {
          id: "rights",
          title: "Hak Anda",
          paragraphs: [
            "Karena data berada di browser Anda, Anda yang memegangnya. Untuk memakai hak akses, koreksi, atau penghapusan, bersihkan data situs untuk domain ini — keranjang dan favorit ikut terhapus.",
            "Bila Anda menilai sesuatu di situs ini menangani data Anda secara keliru, tulis kepada kami dan kami akan menjawab langsung.",
          ],
        },
        {
          id: "contact",
          title: "Kontak",
          paragraphs: [
            "Pertanyaan tentang kebijakan ini, atau permintaan yang membutuhkan orang dan bukan tombol: hello@noire.studio. Kami menjawab dalam dua hari kerja.",
          ],
        },
        {
          id: "changes",
          title: "Perubahan kebijakan",
          paragraphs: [
            "Ketika situs ini memiliki sistem pesanan yang nyata, kebijakan ini akan ditulis ulang sebelum sistem itu berjalan, dan tanggal di atas akan berubah. Tidak ada perubahan yang dilakukan diam-diam.",
          ],
        },
      ]}
      related={[
        { href: "/terms", label: "Ketentuan penggunaan" },
        { href: "/shipping", label: "Pengiriman & pengembalian" },
        { href: "/contact", label: "Hubungi layanan klien" },
      ]}
    />
  );
}
