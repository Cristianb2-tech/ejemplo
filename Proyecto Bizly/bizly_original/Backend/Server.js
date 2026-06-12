const express = require("express");
const db = require("./config/db");

const app = express();

app.get("/", (req, res) => {
  res.send("🔥 Backend Bizly funcionando 🔥");
});

app.get("/test-db", (req, res) => {
  db.query("SELECT NOW() AS fecha", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

app.get("/productos", (req, res) => {
  db.query("SELECT * FROM productos", (err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(rows);
  });
});

app.get("/usuarios", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/clientes", (req, res) => {
  db.query("SELECT * FROM clientes", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/categorias", (req, res) => {
  db.query("SELECT * FROM categorias", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/ventas", (req, res) => {
  db.query("SELECT * FROM ventas", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.listen(3001, () => {
  console.log("🚀 Servidor ejecutándose en puerto 3001");
});