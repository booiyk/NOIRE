import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Perawatan",
  description:
    "Cara mencuci, mengeringkan, dan menyimpan katun, denim, merino, dan rajutan NOIRÉ agar potongan tetap menjaga garisnya.",
};

export default function CarePage() {
  return (
    <LegalPage
      eyebrow="Layanan klien — Perawatan"
      title="Jaga"
      accent="garisnya"
      intro="Sebuah pakaian tetap tepat selama bertahun-tahun bila lebih jarang dicuci dan dikeringkan dengan hati-hati. Ini instruksi yang kami pakai di atelier."
      updated="November 2026"
      sections={[
        {
          id: "principles",
          title: "Tiga prinsip",
          bullets: [
            "Lebih jarang mencuci — angin-anginkan potongan di antara pemakaian; katun dan merino sama-sama pulih dalam semalam.",
            "Cuci dengan air dingin — 30°C atau lebih rendah, balik sisi dalam, siklus singkat. Panaslah yang membuat kain menua.",
            "Keringkan dengan dibentangkan, di tempat teduh — jangan pakai mesin pengering, jangan di bawah sinar matahari langsung.",
          ],
        },
        {
          id: "cotton",
          title: "Jersey katun dan kemeja",
          paragraphs: [
            "Cuci mesin dengan air dingin 30°C, balik sisi dalam, dengan deterjen pH netral tanpa pelembut. Pelembut melapisi benang dan membuat permukaan kain yang dicelup jadi tampak kusam.",
            "Bentuk kembali saat masih lembap dan keringkan dengan dibentangkan. Jersey berbobot yang digantung akan melar di bahu; itulah cara paling umum sebuah kaos kehilangan garisnya.",
            "Setrika kemeja dari sisi dalam dengan suhu dingin. Jangan menekan tepi kerah hingga rata — kerah harus tetap menggulung.",
          ],
        },
        {
          id: "denim",
          title: "Denim",
          paragraphs: [
            "Denim kaku dicuci dari sisi dalam, dengan air dingin, dan jarang — setiap delapan sampai sepuluh kali pemakaian. Indigo lepas perlahan; itulah yang membuat pudarnya menjadi milik Anda.",
            "Balik sisi dalam sebelum dicuci, kancingkan, dan hindari putaran di atas 600 rpm. Keringkan dengan dibentangkan, jauh dari radiator.",
            "Jangan menyetrika ujung bawah yang masih mentah. Setrika hanya plaket dan bagian dalam saku.",
          ],
        },
        {
          id: "knitwear",
          title: "Merino dan rajutan",
          paragraphs: [
            "Cuci tangan dengan air sejuk dan deterjen wol, atau gunakan siklus wol mesin pada 30°C di dalam kantong jaring. Jangan pernah diperas.",
            "Gulingkan potongan di dalam handuk untuk mengeluarkan air, lalu keringkan dengan dibentangkan di rak jaring. Simpan dengan dilipat — rajutan yang digantung akan melar di bahu dalam satu musim.",
            "Bulukan di bagian ketiak dan manset adalah hal wajar pada minggu-minggu pertama. Hilangkan dengan sisir kasmir, jangan dengan pisau cukur.",
          ],
        },
        {
          id: "outerwear",
          title: "Luaran dan aksesori",
          paragraphs: [
            "Sikat luaran daripada mencucinya. Bersihkan noda dengan kain lembap dan setetes sabun netral, lalu biarkan potongan diangin-anginkan sepenuhnya sebelum disimpan.",
            "Topi katun dicuci tangan dengan air dingin, dibentuk kembali di atas mangkuk, dan dikeringkan di tempat teduh agar visornya tetap melengkung.",
            "Kulit dan suede membutuhkan spesialis — tulis kepada kami dan kami akan memberi tahu atelier yang kami gunakan.",
          ],
        },
        {
          id: "storage",
          title: "Penyimpanan",
          paragraphs: [
            "Simpan potongan dalam keadaan bersih dan benar-benar kering, di dalam kantong pakaian yang bernapas dan bukan plastik. Beri jarak antarpakaian: lipatan karena himpitan membekas permanen pada kain.",
            "Kayu sedar lebih baik daripada kapur barus. Keduanya tidak boleh menyentuh kain secara langsung.",
          ],
        },
        {
          id: "repairs",
          title: "Perbaikan",
          paragraphs: [
            "Kami memperbaiki potongan NOIRÉ selama potongan itu masih ada: jahitan lepas, kancing hilang, manset aus. Tulis ke hello@noire.studio dengan foto dan nomor pesanan Anda.",
            "Perbaikan gratis pada tahun pertama. Setelah itu kami hanya mengenakan biaya bahan.",
          ],
        },
      ]}
      related={[
        { href: "/shipping", label: "Pengiriman & pengembalian" },
        { href: "/size-guide", label: "Panduan ukuran" },
        { href: "/contact", label: "Hubungi layanan klien" },
      ]}
    />
  );
}
