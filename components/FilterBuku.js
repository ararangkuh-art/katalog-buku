"use client";
// components/FilterBuku.js — saring buku berdasarkan kategori (berjalan di browser)
import { useState } from "react";
import Link from "next/link";

export default function FilterBuku({ daftarBuku, daftarKategori }) {
  const [kategoriId, setKategoriId] = useState(""); // "" berarti semua kategori

  const hasil = daftarBuku.filter((b) => kategoriId === "" || b.kategoriId === Number(kategoriId));

  return (
    <>
      <select
        value={kategoriId}
        onChange={(e) => setKategoriId(e.target.value)}
        className="mb-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
      >
        <option value="">Semua kategori</option>
        {daftarKategori.map((k) => (
          <option key={k.id} value={k.id}>
            {k.nama}
          </option>
        ))}
      </select>
      <p className="mb-2 text-sm text-slate-500">{hasil.length} buku ditemukan</p>
      <table className="w-full bg-white text-left shadow-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-2">Judul</th>
            <th className="px-4 py-2">Penulis</th>
            <th className="px-4 py-2">Kategori</th>
            <th className="px-4 py-2">Stok</th>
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
              <td className="px-4 py-2">{b.kategori.nama}</td>
              <td className="px-4 py-2">{b.stok === 0 ? "Habis" : b.stok}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}