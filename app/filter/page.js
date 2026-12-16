// app/filter/page.js — filter buku berdasarkan kategori
import { Suspense } from "react";
import { ambilSemuaBuku, ambilSemuaKategori } from "@/lib/data";
import Memuat from "@/components/Memuat";
import FilterBuku from "@/components/FilterBuku";

export default function HalamanFilter() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Filter Buku</h1>
      <Suspense fallback={<Memuat />}>
        <IsiFilter />
      </Suspense>
    </div>
  );
}

async function IsiFilter() {
  const daftarBuku = await ambilSemuaBuku();
  const daftarKategori = await ambilSemuaKategori();
  return <FilterBuku daftarBuku={daftarBuku} daftarKategori={daftarKategori} />;
}