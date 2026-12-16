"use client";
// components/TabelBuku.js — tabel buku dengan pencarian dan filter kategori (berjalan di browser)
import { useState } from "react";
import Link from "next/link";
import TombolHapus from "@/components/TombolHapus";

export default function TabelBuku({ daftarBuku, daftarKategori, hapusBuku }) {
  const [kata, setKata] = useState("");
  const [kategoriId, setKategoriId] = useState(""); // "" berarti semua kategori

  // Saring berdasarkan kata (judul/penulis) dan kategori yang dipilih
  const hasil = daftarBuku.filter(
    (b) =>
      (b.judul.toLowerCase().includes(kata.toLowerCase()) ||
        b.penulis.toLowerCase().includes(kata.toLowerCase())) &&
      (kategoriId === "" || b.kategoriId === Number(kategoriId))
  );

  return (
    <>
      <div className="mb-2 flex gap-3">
        <input
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Cari judul atau penulis"
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <select
          value={kategoriId}
          onChange={(e) => setKategoriId(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2"
        >
          <option value="">Semua kategori</option>
          {daftarKategori.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nama}
            </option>
          ))}
        </select>
      </div>
      <p className="mb-2 text-sm text-slate-500">{hasil.length} buku ditemukan</p>
      <table className="w-full bg-white text-left shadow-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-2">Judul</th>
            <th className="px-4 py-2">Penulis</th>
            <th className="px-4 py-2">Tahun</th>
            <th className="px-4 py-2">Kategori</th>
            <th className="px-4 py-2">Stok</th>
            <th className="px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {hasil.map((b) => (
            <tr key={b.id} className="border-t border-slate-200">
              <td className="px-4 py-2">
                <Link href={`/buku/${b.id}`} className="font-medium text-indigo-700 hover:underline">
                  {b.judul}
                </Link>
              </td>
              <td className="px-4 py-2">{b.penulis}</td>
              <td className="px-4 py-2">{b.tahun}</td>
              <td className="px-4 py-2">{b.kategori.nama}</td>
              <td className="px-4 py-2">{b.stok === 0 ? "Habis" : b.stok}</td>
              <td className="space-x-3 px-4 py-2">
                <Link href={`/buku/${b.id}/ubah`} className="text-indigo-700 hover:underline">
                  Ubah
                </Link>
                <TombolHapus action={hapusBuku} id={b.id} nama={b.judul} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}