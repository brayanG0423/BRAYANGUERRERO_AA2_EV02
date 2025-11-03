const express = require("express");
const router = express.Router();
const database = require("../basedatos");

//  Obtener todas las reservas
router.get("/", async (req, res) => {
  try {
    const connection = await database.getConnection();
    const [rows] = await connection.query("SELECT * FROM registro");
    res.json(rows); // 👈 enviamos solo el array
  } catch (error) {
    console.error("Error al obtener reservas:", error);
    res.status(500).json({ message: "Error al obtener reservas" });
  }
});

//  Crear una nueva reserva
router.post("/", async (req, res) => {
  try {
    const { nombre, cedula, telefono, fecha_inicio, fecha_salida, estado } = req.body;
    const connection = await database.getConnection();

    const [result] = await connection.query(
      "INSERT INTO registro (nombre, cedula, telefono, fecha_inicio, fecha_fin, estado) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, cedula, telefono, fecha_inicio, fecha_salida, estado]
    );

    res.json({ message: "Reserva creada exitosamente", id: result.insertId });
  } catch (error) {
    console.error("Error al crear reserva:", error);
    res.status(500).json({ message: "Error al crear reserva" });
  }
});

//  Actualizar una reserva existente
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, cedula, telefono, fecha_inicio, fecha_salida, estado } = req.body;
    const connection = await database.getConnection();

    await connection.query(
      "UPDATE registro SET nombre=?, cedula=?, telefono=?, fecha_inicio=?, fecha_fin=?, estado=? WHERE id=?",
      [nombre, cedula, telefono, fecha_inicio, fecha_salida, estado, id]
    );

    res.json({ message: "Reserva actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar reserva:", error);
    res.status(500).json({ message: "Error al actualizar reserva" });
  }
});

//  Eliminar una reserva
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await database.getConnection();

    await connection.query("DELETE FROM registro WHERE id=?", [id]);
    res.json({ message: "Reserva eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar reserva:", error);
    res.status(500).json({ message: "Error al eliminar reserva" });
  }
});

module.exports = router;
