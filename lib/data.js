import { prisma } from "@/lib/prisma";

function kategoriId(id) {
    const n = Number(id);
    return Number.isInteger(n) && n > 0 ? n : null;
}

export async function ambilSemuaBarang() {
    return prisma.kategori.findMany({
        orderBy: { nama: "asc" },
        inlcude: {_count: { select: { buku: true } } },
    });
}

export async function ambilKategori() {
    const n = keId(id);
    if (!n) return null;
    return prisma.kategori.findUnique({ where: { id: n } });
}