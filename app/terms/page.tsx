import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Ketentuan",
  description:
    "Ketentuan penggunaan situs NOIRÉ: pembayaran simulasi, harga, hak kekayaan intelektual, dan tanggung jawab.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Layanan klien — Ketentuan"
      title="Ketentuan"
      accent="penggunaan"
      intro="Aturan di balik situs ini, ditulis apa adanya. Dengan menjelajahi NOIRÉ Anda menerimanya; bila tidak, silakan tutup halaman ini."
      updated="November 2026"
      sections={[
        {
          id: "agreement",
          title: "Persetujuan",
          paragraphs: [
            "Ketentuan ini mengatur penggunaan noire.studio. Ketentuan ditulis untuk dibaca, bukan untuk menyembunyikan klausul: bila ada kalimat yang tidak jelas, tulis kepada kami dan kami akan memperbaikinya.",
          ],
        },
        {
          id: "demonstration",
          title: "Toko demonstrasi",
          paragraphs: [
            "Versi ini adalah demonstrasi desain dan rekayasa pengalaman NOIRÉ. Pembayaran disimulasikan: tidak ada pembayaran yang diambil, tidak ada data kartu yang diminta, tidak ada pesanan yang dibuat, dan tidak ada barang yang dikirim.",
            "Nomor pesanan yang tampil setelah langkah konfirmasi dibuat di browser Anda dan tidak ada di tempat lain.",
          ],
        },
        {
          id: "orders",
          title: "Pesanan dan harga",
          bullets: [
            "Semua harga ditampilkan dalam rupiah. Pajak dan bea masuk tidak dihitung.",
            "Potongan masuk keranjang dengan harga yang tampil saat Anda menambahkannya; total di perangkat Anda adalah acuan untuk demonstrasi ini.",
            "Gratis ongkir di atas Rp 1.500.000 adalah detail presentasi, bukan janji yang mengikat, sampai sistem pesanan nyata tersedia.",
          ],
        },
        {
          id: "products",
          title: "Representasi produk",
          paragraphs: [
            "Fotografi ditampilkan dalam monokrom sesuai desain, sehingga warna merupakan pendekatan dan bukan reproduksi persis. Ukuran diambil dalam posisi datar dan tercantum di setiap halaman produk serta di panduan ukuran.",
            "Perbedaan kecil pada pewarnaan, tenunan, dan hasil akhir adalah hal yang wajar dalam produksi pakaian dan bukan cacat.",
          ],
        },
        {
          id: "property",
          title: "Hak kekayaan intelektual",
          paragraphs: [
            "Nama NOIRÉ, wordmark, tata letak, teks, geometri 3D, dan kode di situs ini milik rumah mode ini. Anda boleh membaca, menautkan, dan mengutipnya; Anda tidak boleh menjualnya kembali atau mengklaimnya sebagai milik Anda.",
            "Fotografi demonstrasi adalah stok berlisensi yang dipakai sebagai pengganti dan akan diganti dengan fotografi kampanye untuk produksi.",
          ],
        },
        {
          id: "use",
          title: "Penggunaan yang dapat diterima",
          bullets: [
            "Jangan mencoba mengganggu situs, menyelidiki celah keamanan di luar pelaporan yang terkoordinasi, atau mengotomatiskan permintaan yang memperlambat situs bagi orang lain.",
            "Jangan mengambil isi koleksi untuk keperluan komersial.",
            "Bila menemukan masalah keamanan, beri tahu kami lebih dulu secara pribadi di hello@noire.studio.",
          ],
        },
        {
          id: "liability",
          title: "Tanggung jawab",
          paragraphs: [
            "Situs disediakan sebagaimana adanya, tanpa jaminan ketersediaan tanpa gangguan. Sejauh diizinkan hukum, NOIRÉ tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari penggunaan situs demonstrasi ini.",
            "Tidak ada bagian dari ketentuan ini yang membatasi hak Anda menurut hukum perlindungan konsumen yang tidak dapat dibatasi dengan kesepakatan.",
          ],
        },
        {
          id: "law",
          title: "Hukum yang berlaku",
          paragraphs: [
            "Ketentuan ini mengikuti hukum Republik Indonesia, dan sengketa diselesaikan di Jakarta. Bila Anda membeli sebagai konsumen, perlindungan wajib di negara Anda tetap berlaku.",
          ],
        },
        {
          id: "contact",
          title: "Kontak",
          paragraphs: ["hello@noire.studio — pertanyaan tentang ketentuan ini, atau tentang sebuah pesanan."],
        },
      ]}
      related={[
        { href: "/privacy", label: "Kebijakan privasi" },
        { href: "/shipping", label: "Pengiriman & pengembalian" },
        { href: "/contact", label: "Hubungi layanan klien" },
      ]}
    />
  );
}
