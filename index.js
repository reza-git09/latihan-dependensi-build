"use strict";

const express = require("express");

const app = express();
const DEFAULT_PORT = 3000;

/**
 * Mengambil port aplikasi dari environment atau memakai nilai default.
 * @param {string | undefined} configuredPort
 * @returns {number | string}
 */
function getServerPort(configuredPort) {
  return configuredPort || DEFAULT_PORT;
}

/**
 * Memulai server HTTP pada port yang ditentukan.
 * @param {number | string} port
 * @returns {import('node:http').Server}
 */
function startServer(port) {
  return app.listen(port, () => {
    console.log(`Server berjalan di port ${port}`);
  });
}

app.get("/", (req, res) => {
  res.json({
    message: "Halo dari latihan dependensi & build",
    version: "1.0.0",
  });
});

if (require.main === module) {
  startServer(getServerPort(process.env.PORT));
}

module.exports = app;
