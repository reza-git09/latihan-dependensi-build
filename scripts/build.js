"use strict";

const fs = require("node:fs");
const crypto = require("node:crypto");

const DIST_DIR = "dist";
const SOURCE_FILE = "index.js";
const CHECKSUM_FILE = "SHA256SUMS";

/**
 * Membersihkan output lama dan menyiapkan direktori build.
 * @returns {void}
 */
function prepareOutputDirectory() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR);
}

/**
 * Menyalin source dan menghitung checksum SHA-256.
 * @returns {string} Hash SHA-256 file hasil build.
 */
function createBuildArtifact() {
  const outputFile = `${DIST_DIR}/${SOURCE_FILE}`;
  fs.copyFileSync(SOURCE_FILE, outputFile);

  const content = fs.readFileSync(outputFile);
  const hash = crypto.createHash("sha256").update(content).digest("hex");
  fs.writeFileSync(`${DIST_DIR}/${CHECKSUM_FILE}`, `${hash}  ${SOURCE_FILE}\n`);
  return hash;
}

/**
 * Menjalankan proses build dan menampilkan hasilnya.
 * @returns {void}
 */
function buildProject() {
  prepareOutputDirectory();
  const hash = createBuildArtifact();
  console.log(`Build selesai: ${hash}`);
}

buildProject();
