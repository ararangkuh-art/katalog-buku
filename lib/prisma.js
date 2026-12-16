// lib/prisma.js — satu Prisma Client untuk seluruh aplikasi
import { io } from "next/cache";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

function buatPrisma() {
  // Pecah DATABASE_URL, misalnya mysql://root:rahasia@localhost:3306/katalog_buku
  const url = new URL(process.env.DATABASE_URL);

  // Prisma 7 terhubung ke MySQL lewat "driver adapter". Adapter MariaDB juga dipakai untuk MySQL.
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    connectionLimit: 5,
    // MySQL 8 tanpa TLS perlu mengambil kunci publik server untuk login.
    // Aman untuk database di komputer sendiri saja.
    allowPublicKeyRetrieval: url.hostname === "localhost",
  });

  return new PrismaClient({ adapter }).$extends({
    query: {
      // Sebelum setiap query: beri tahu Next.js bahwa ada operasi I/O (database),
      // sehingga query berjalan saat ada permintaan pengguna, bukan saat build.
      async $allOperations({ args, query }) {
        await io();
        return query(args);
      },
    },
  });
}

// Saat `npm run dev`, berkas ini dimuat ulang berkali-kali.
// Simpan di globalThis agar tidak membuat koneksi baru setiap kali.
export const prisma = globalThis.prisma ?? buatPrisma();
globalThis.prisma = prisma;