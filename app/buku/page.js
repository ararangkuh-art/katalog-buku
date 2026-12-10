// app/buku/page.js — daftar buku (Pertemuan 1: dari data contoh)
import { daftarBuku, namaKategori } from "@/lib/contoh-data";
import TabelBuku from "@/components/TabelBuku";

export default function HalamanBuku() {
  // Tambahkan objek kategori ke setiap buku, bentuknya sama dengan data dari database nanti
  const buku = daftarBuku.map((b) => ({ ...b, kategori: { nama: namaKategori(b.kategori_id) } }));

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Buku</h1>
      <TabelBuku daftarBuku={buku} />
    </div>
  );
}