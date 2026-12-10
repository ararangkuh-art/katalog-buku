// app/page.js — beranda: judul, sambutan, dan dua kartu menu
import Link from "next/link";

export default function Beranda() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Katalog Buku</h1>
      <p className="text-slate-600">Aplikasi sederhana untuk mencatat buku dan kategorinya.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <KartuMenu judul="Buku" keterangan="Lihat dan cari daftar buku." href="/buku" />
        <KartuMenu judul="Kategori" keterangan="Lihat daftar kategori buku." href="/kategori" />
      </div>
    </div>
  );
}

// Komponen kecil yang menerima data lewat props
function KartuMenu({ judul, keterangan, href }) {
  return (
    <Link href={href} className="block rounded-xl bg-white p-6 shadow-sm hover:ring-2 hover:ring-indigo-300">
      <h2 className="text-xl font-semibold text-indigo-700">{judul}</h2>
      <p className="text-slate-600">{keterangan}</p>
    </Link>
  );
}