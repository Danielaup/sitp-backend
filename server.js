// backend/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

// Importar conexión de MongoDB
const connectDB = require("./config/database");

// Importar modelos
const Ruta = require("./models/ruta");
const Reserva = require("./models/reserva");

const app = express();
app.use(cors());
app.use(express.json());

// Conectar a MongoDB (desde archivo externalizado)
connectDB();

// ===================== SEED DE RUTAS (LLENADO INICIAL) =====================
async function seedRutas() {
  const count = await Ruta.countDocuments();
  if (count > 0) return;

  await Ruta.insertMany([
    {
      codigo: "C1",
      nombre: "Ruta C1",
      zona: "Sur",
      origen: "Obonuco",
      destino: "Altos de Chapalito",
      precio: 2800,
      cupo: 10,
      barrios: ["Obonuco", "Santa Clara", "Chapalito"],
      vehiculo: "Bus S-01",
    },
    {
      codigo: "C2",
      nombre: "Ruta C2",
      zona: "Sur",
      origen: "Los Laureles",
      destino: "La Paz",
      precio: 2800,
      cupo: 10,
      barrios: ["Los Laureles", "Anganoy", "La Paz"],
      vehiculo: "Bus S-02",
    },
    {
      codigo: "C3",
      nombre: "Ruta C3",
      zona: "Norte",
      origen: "San Carlos",
      destino: "Arnulfo Guerrero",
      precio: 3000,
      cupo: 10,
      barrios: ["San Carlos", "Buesaquillo", "Arnulfo Guerrero"],
      vehiculo: "Bus N-03",
    },
    {
      codigo: "C5",
      nombre: "Ruta C5",
      zona: "Norte",
      origen: "Buesaquillo",
      destino: "Universidad de Nariño",
      precio: 3000,
      cupo: 10,
      barrios: ["Buesaquillo", "Torobajo", "Universidad de Nariño"],
      vehiculo: "Bus N-05",
    },
    {
      codigo: "C7",
      nombre: "Ruta C7",
      zona: "Norte",
      origen: "Anganoy",
      destino: "Altos de Chapalito",
      precio: 3000,
      cupo: 10,
      barrios: ["Anganoy", "Santa Clara", "Chapalito"],
      vehiculo: "Bus N-07",
    },
    {
      codigo: "C8",
      nombre: "Ruta C8",
      zona: "Oriente",
      origen: "Cujacal",
      destino: "Chapal",
      precio: 2600,
      cupo: 10,
      barrios: ["Cujacal", "Doce de Octubre", "Chapal"],
      vehiculo: "Bus O-08",
    },
    {
      codigo: "E1",
      nombre: "Ruta E1",
      zona: "Occidente",
      origen: "Dolores",
      destino: "Universidad de Nariño",
      precio: 2600,
      cupo: 10,
      barrios: ["Dolores", "Tamasagra", "Torobajo", "Universidad de Nariño"],
      vehiculo: "Bus W-01",
    },
    {
      codigo: "E2",
      nombre: "Ruta E2",
      zona: "Norte",
      origen: "Altos de Chapalito",
      destino: "Universidad de Nariño",
      precio: 3000,
      cupo: 10,
      barrios: ["Chapalito", "Torobajo", "Universidad de Nariño"],
      vehiculo: "Bus N-02",
    },
  ]);

  console.log("⚡ Rutas iniciales de Pasto creadas");
}
seedRutas().catch(console.error);

// ===================== ENDPOINTS =====================

// Obtener todas las rutas
app.get("/api/rutas", async (req, res) => {
  try {
    const rutas = await Ruta.find().sort({ codigo: 1 });
    res.json(rutas);
  } catch {
    res.status(500).json({ error: "Error al obtener rutas" });
  }
});

// Buscar rutas por origen, destino o zona
app.get("/api/rutas/search", async (req, res) => {
  try {
    const { origen = "", destino = "", zona = "" } = req.query;
    const query = {};

    if (origen) query.origen = { $regex: origen, $options: "i" };
    if (destino) query.destino = { $regex: destino, $options: "i" };
    if (zona) query.zona = { $regex: zona, $options: "i" };

    const resultados = await Ruta.find(query);
    res.json(resultados);
  } catch {
    res.status(500).json({ error: "Error en búsqueda de rutas" });
  }
});

// Estado general de rutas
app.get("/api/estado", async (req, res) => {
  try {
    const estado = await Ruta.find({}, { nombre: 1, codigo: 1, cupo: 1, vehiculo: 1, destino: 1 });
    res.json(estado);
  } catch {
    res.status(500).json({ error: "Error al obtener estado" });
  }
});

// Crear reserva
app.post("/api/reserva", async (req, res) => {
  try {
    const { rutaId, pasajero, telefono, origenSeleccionado, destinoSeleccionado } = req.body;
    if (!rutaId || !pasajero || !telefono)
      return res.status(400).json({ mensaje: "rutaId, pasajero y telefono son obligatorios" });

    const rutaActualizada = await Ruta.findOneAndUpdate(
      { _id: rutaId, cupo: { $gt: 0 } },
      { $inc: { cupo: -1 } },
      { new: true }
    );

    if (!rutaActualizada)
      return res.status(400).json({ mensaje: "Lo sentimos, el cupo está completo para esta ruta" });

    const reserva = await Reserva.create({
      rutaId: rutaActualizada._id,
      rutaCodigo: rutaActualizada.codigo,
      pasajero,
      telefono,
      origenSeleccionado,
      destinoSeleccionado,
    });

    res.status(200).json({
      mensaje: "Reserva confirmada",
      reserva,
      cupoRestante: rutaActualizada.cupo,
    });
  } catch {
    res.status(500).json({ mensaje: "Error al procesar la reserva" });
  }
});

// Ver TODAS las reservas
app.get("/api/reservas", async (req, res) => {
  try {
    const reservas = await Reserva.find().populate("rutaId", "nombre codigo destino");
    res.json(reservas);
  } catch {
    res.status(500).json({ error: "Error al obtener reservas" });
  }
});

// ===================== NUEVO ENDPOINT =====================
// Ver reservas por número de teléfono (HISTORIAL DEL PASAJERO)
app.get("/api/reservas/pasajero/:telefono", async (req, res) => {
  try {
    const { telefono } = req.params;
    const reservas = await Reserva.find({ telefono }).sort({ createdAt: -1 });

    res.json(reservas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener reservas del pasajero" });
  }
});

// Servir el frontend
const publicDir = path.join(__dirname, "../frontend");
app.use(express.static(publicDir));

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend funcionando en http://localhost:${PORT}`);
});
