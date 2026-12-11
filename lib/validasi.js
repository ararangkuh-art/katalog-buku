import { z } from "zod";

export const skemaKategori = z.object({
    nama: z.string().trim().min(1, "Nama kategori wajib diisi.").max(50, "Nama kategori maksimal 50 karakter." ),
});