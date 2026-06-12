const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root", // cambia esto si tu usuario es otro
  password: "Admin123",
  database: "bizly_db"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Error de conexión:", err);
    return;
  }

  console.log("✅ Conectado a MySQL");
});

module.exports = db;