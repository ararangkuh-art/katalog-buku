// app/kategori/page.js — daftar kategori (Pertemuan 1: dari data contoh)
import { daftarBuku, daftarKategori } from "@/lib/contoh-data";

export default function HalamanKategori() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Kategori</h1>
      <table className="w-full bg-white text-left shadow-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-2">Nama</th>
            <th className="px-4 py-2">Jumlah buku</th>
          </tr>
        </thead>
        <tbody>
          {daftarKategori.map((k) => (
            <tr key={k.id} className="border-t border-slate-200">
              <td className="px-4 py-2">{k.nama}</td>
              <td className="px-4 py-2">{daftarBuku.filter((b) => b.kategori_id === k.id).length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}