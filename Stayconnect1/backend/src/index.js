// server.js
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

const app = express();
app.set("port", 4000);

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

dotenv.config();
// Configuración conexión BD
const dbConfig = {
  host: process.env.host,
  user: process.env.user,       // cambia según tu configuración
  password: process.env.password,       // tu contraseña
  database: process.env.database, // cambia por tu nombre de base
};

//  Obtener conexión
const getConnection = async () => {
  return await mysql.createConnection(dbConfig);
};

//  Obtener todas las reservas
app.get("/api/reservas", async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.query("SELECT * FROM registro");
    res.json(rows);
  } catch (err) {
    console.error("Error al obtener reservas:", err);
    res.status(500).json({ error: "Error al obtener reservas" });
  }
});

//  Crear nueva reserva
app.post("/api/reservas", async (req, res) => {
  try {
    const { nombre, cedula, telefono, fecha_inicio, fecha_salida, estado } = req.body;
    const conn = await getConnection();
    const [result] = await conn.query(
      "INSERT INTO registro (nombre, cedula, telefono, fecha_inicio, fecha_salida, estado) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, cedula, telefono, fecha_inicio, fecha_salida, estado]
    );
    res.json({ id: result.insertId, nombre, cedula, telefono, fecha_inicio, fecha_salida, estado });
  } catch (err) {
    console.error("Error al crear reserva:", err);
    res.status(500).json({ error: "Error al crear reserva" });
  }
});

//  Actualizar reserva
app.put("/api/reservas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, cedula, telefono, fecha_inicio, fecha_salida, estado } = req.body;
    const conn = await getConnection();
    await conn.query(
      "UPDATE registro SET nombre=?, cedula=?, telefono=?, fecha_inicio=?, fecha_salida=?, estado=? WHERE id=?",
      [nombre, cedula, telefono, fecha_inicio, fecha_salida, estado, id]
    );
    res.json({ id, nombre, cedula, telefono, fecha_inicio, fecha_salida, estado });
  } catch (err) {
    console.error("Error al actualizar reserva:", err);
    res.status(500).json({ error: "Error al actualizar reserva" });
  }
});

//  Eliminar reserva
app.delete("/api/reservas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const conn = await getConnection();
    await conn.query("DELETE FROM registro WHERE id=?", [id]);
    res.json({ message: "Reserva eliminada correctamente" });
  } catch (err) {
    console.error("Error al eliminar reserva:", err);
    res.status(500).json({ error: "Error al eliminar reserva" });
  }
});

app.listen(app.get("port"), () => {
  console.log(` Servidor corriendo en http://localhost:${app.get("port")}`);
});
