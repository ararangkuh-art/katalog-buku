/*
  Warnings:

  - You are about to drop the column `keterangan` on the `kategori` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `buku` ADD COLUMN `penerbit` VARCHAR(100) NOT NULL DEFAULT '-';

-- AlterTable
ALTER TABLE `kategori` DROP COLUMN `keterangan`;
