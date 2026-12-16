// lib/data.js — semua fungsi untuk MEMBACA data dengan Prisma
import { prisma } from "@/lib/prisma";
// id dari URL berupa teks; kembalikan null bila bukan bilangan bulat
function keId(id) {
    const n = Number(id);
    return Number.isInteger(n) && n > 0 ? n : null;
}
// ---------- kategori
export async function ambilSemuaKategori() {
    return prisma.kategori.findMany({
        orderBy: { nama: "asc" },
        include: { _count: { select: { buku: true } } }, // jumlah buku per kategori
    });
}
export async function ambilKategori(id) {
    const n = keId(id);
    if (!n) return null;
    return prisma.kategori.findUnique({ where: { id: n } });
}
// ---------- buku
export async function ambilSemuaBuku() {
    return prisma.buku.findMany({
        include: { kategori: true }, // ikut ambil data kategori (JOIN)
        orderBy: { judul: "asc" },
    });
}
export async function ambilBuku(id) {
    const n = keId(id);
    if (!n) return null;
    return prisma.buku.findUnique({ where: { id: n }, include: { kategori: true } });
}