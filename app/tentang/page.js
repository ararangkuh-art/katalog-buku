// app/tentang/page.js — halaman tentang aplikasi
export default function HalamanTentang() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Tentang Aplikasi</h1>
      <p className="text-slate-600">
        Katalog Buku adalah aplikasi sederhana untuk mencatat buku dan kategorinya,
        dibuat sebagai latihan dasar React dan Next.js.
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Dibangun dengan Next.js dan React</li>
        <li>Tampilan memakai Tailwind CSS</li>
        <li>Data tersimpan di MySQL lewat Prisma</li>
      </ul>
    </div>
  );
}