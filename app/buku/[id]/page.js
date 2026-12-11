// app/buku/[id]/page.js — detail satu buku (Pertemuan 1: dari data contoh)
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarBuku, namaKategori } from "@/lib/contoh-data";
import Memuat from "@/components/Memuat";

export default function HalamanDetailBuku({ params }) {
  return (
    <div className="max-w-lg">
      <Suspense fallback={<Memuat />}>
        <DetailBuku params={params} />
      </Suspense>
    </div>
  );
}

async function DetailBuku({ params }) {
  const { id } = await params; // id dari URL selalu berupa teks, misalnya "7"
  const buku = daftarBuku.find((b) => b.id === Number(id));
  if (!buku) notFound();

  return (
    <>
      <h1 className="text-2xl font-bold">{buku.judul}</h1>
      <dl className="mt-4 grid grid-cols-3 gap-y-2 rounded-xl bg-white p-4 shadow-sm">
        <dt className="text-slate-500">Penulis</dt>
        <dd className="col-span-2">{buku.penulis}</dd>
        <dt className="text-slate-500">Tahun terbit</dt>
        <dd className="col-span-2">{buku.tahun}</dd>
        <dt className="text-slate-500">Kategori</dt>
        <dd className="col-span-2">{namaKategori(buku.kategori_id)}</dd>
        <dt className="text-slate-500">Stok</dt>
        <dd className="col-span-2">{buku.stok}</dd>
      </dl>
      <Link href="/buku" className="mt-4 inline-block text-slate-600 hover:underline">
        Kembali
      </Link>
    </>
  );
}