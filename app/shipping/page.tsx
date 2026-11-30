import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Pengiriman & pengembalian",
  description:
    "Waktu pengiriman, tarif per kawasan, bea masuk, dan kebijakan pengembalian 30 hari untuk potongan NOIRÉ.",
};

export default function ShippingPage() {
  return (
    <LegalPage
      eyebrow="Layanan klien — Pengiriman"
      title="Dikirim dengan"
      accent="niat"
      intro="Segala hal tentang bagaimana potongan NOIRÉ sampai kepada Anda, dan bagaimana ia kembali bila ukurannya tidak tepat."
      updated="November 2026"
      sections={[
        {
          id: "dispatch",
          title: "Pengiriman",
          paragraphs: [
            "Pesanan meninggalkan studio Jakarta dalam 48 jam, Senin sampai Jumat. Potongan yang dipesan bersama dikemas dalam satu kotak karton daur ulang, dibungkus kertas tisu tanpa pemutih, dan disegel tanpa plastik.",
            "Saat rilis koleksi, pengiriman bisa memakan hingga tiga hari kerja. Kami akan memberi tahu Anda bila hal itu terjadi.",
          ],
        },
        {
          id: "rates",
          title: "Tarif pengiriman",
          bullets: [
            "Indonesia — gratis di atas Rp 1.500.000, selain itu Rp 120.000. Dikirim dalam 2–4 hari kerja.",
            "Asia Pasifik — Rp 280.000 rata, dikirim dalam 4–7 hari kerja.",
            "Eropa dan Inggris — Rp 450.000 rata, dikirim dalam 5–9 hari kerja.",
            "Amerika Utara — Rp 420.000 rata, dikirim dalam 5–9 hari kerja.",
            "Kawasan lain — Rp 550.000 rata, dikirim dalam 7–12 hari kerja.",
          ],
        },
        {
          id: "tracking",
          title: "Pelacakan",
          paragraphs: [
            "Nomor pelacakan diterbitkan saat paket diambil kurir. Setiap pengiriman diasuransikan sebesar nilai penuhnya dan memerlukan tanda tangan saat diterima untuk pesanan di atas Rp 4.500.000.",
          ],
        },
        {
          id: "duties",
          title: "Bea masuk dan pajak",
          paragraphs: [
            "Harga ditampilkan dalam rupiah dan belum termasuk pajak setempat. Bea masuk, PPN, dan biaya kepabeanan ditetapkan oleh negara tujuan dan menjadi tanggung jawab klien.",
            "Bila paket dikembalikan kepada kami karena bea tidak dibayar, kami mengembalikan nilai pakaian tetapi tidak biaya pengiriman awal.",
          ],
        },
        {
          id: "returns",
          title: "Pengembalian — 30 hari",
          paragraphs: [
            "Potongan yang belum dipakai dan masih memiliki label dapat dikembalikan dalam 30 hari setelah diterima. Pengembalian gratis di dalam Indonesia; biaya kirim balik internasional menjadi tanggung jawab klien.",
            "Potongan diterima bila belum dipakai, dicuci, diubah, atau terkena parfum. Cobalah di dalam ruangan, seperti Anda mencoba di atelier.",
          ],
          bullets: [
            "Tulis ke hello@noire.studio dengan nomor pesanan dan potongan yang ingin dikembalikan.",
            "Kami membalas dalam satu hari kerja dengan label prabayar atau jadwal penjemputan.",
            "Dana dikembalikan ke metode pembayaran awal dalam lima hari kerja setelah paket tiba di studio.",
          ],
        },
        {
          id: "exchanges",
          title: "Penukaran",
          paragraphs: [
            "Penukaran diperlakukan sebagai pengembalian ditambah pesanan baru, agar ukuran Anda tidak habis saat paket masih di jalan. Kami menahan penggantinya selama 48 jam setelah pengembalian Anda dikonfirmasi.",
          ],
        },
        {
          id: "exceptions",
          title: "Penjualan final dan pengecualian",
          bullets: [
            "Potongan bertanda penjualan final tidak dapat dikembalikan, kecuali ada cacat.",
            "Potongan arsip dan sampel dijual apa adanya, dengan segala perbedaan yang dijelaskan di halaman produk.",
            "Bila paket tiba dalam keadaan rusak, foto kemasannya sebelum dibuka dan tulis kepada kami di hari yang sama.",
          ],
        },
      ]}
      related={[
        { href: "/size-guide", label: "Panduan ukuran" },
        { href: "/care", label: "Instruksi perawatan" },
        { href: "/contact", label: "Hubungi layanan klien" },
      ]}
    />
  );
}
