"use strict";

// Satu checksum untuk seluruh isi node_modules (jalan di Windows maupun Linux).
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

/**
 * Menghitung hash SHA-256 (hex) dari data yang diberikan.
 */
function generateSha256(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

/**
 * Menelusuri folder beserta subfoldernya dan mengumpulkan daftar semua file.
 */
function collectFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectFiles(full);
    return entry.isFile() ? [full] : [];
  });
}

/**
 * Menghasilkan daftar checksum untuk semua file dalam direktori.
 * @param {string} directory
 * @returns {string[]} Daftar baris checksum yang tersortir.
 */
function generateChecksumLines(directory) {
  return collectFiles(directory)
    .map((file) => {
      const normalizedPath = file.split(path.sep).join("/");
      return `${generateSha256(fs.readFileSync(file))}  ${normalizedPath}`;
    })
    .sort();
}

/**
 * Menjalankan proses checksum node_modules.
 * @returns {void}
 */
function printNodeModulesChecksum() {
  const lines = generateChecksumLines("node_modules");
  const combinedChecksum = generateSha256(lines.join("\n"));
  console.log(`${lines.length} file, checksum gabungan: ${combinedChecksum}`);
}

printNodeModulesChecksum();
