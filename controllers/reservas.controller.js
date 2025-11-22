// backend/controllers/reservas.controller.js
const Reserva = require("../models/reserva");
const Ruta = require("../models/ruta");

// ==========================
// 🔹 CREAR RESERVA CON CANTIDAD
// ==========================
exports.crearReserva = async (req, res) => {
  try {
    const { rutaId, pasajero, telefono, origenSeleccionado, destinoSeleccionado, cantidad } = req.body;

    if (!rutaId || !pasajero || !telefono || !cantidad) {
      return res.status(400).json({ ok: false, mensaje: "Datos incompletos" });
    }

    // 1️⃣ Buscar ruta
    const ruta = await Ruta.findById(rutaId);
    if (!ruta) {
      return res.status(404).json({ ok: false, mensaje: "Ruta no encontrada" });
    }

    // 2️⃣ Validar cupo
    if (ruta.cupo < cantidad) {
      return res.status(400).json({
        ok: false,
        mensaje: `Solo quedan ${ruta.cupo} cupos disponibles`
      });
    }

    // 3️⃣ Descontar cupos
    ruta.cupo -= cantidad;
    await ruta.save();

    // 4️⃣ Crear reserva
    const nuevaReserva = await Reserva.create({
      rutaId,
      pasajero,
      telefono,
      origenSeleccionado,
      destinoSeleccionado,
      cantidad
    });

    // 5️⃣ Respuesta final
    res.status(201).json({
      ok: true,
      mensaje: "Reserva creada exitosamente",
      reserva: nuevaReserva,
      cupoRestante: ruta.cupo
    });

  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};

// ==========================
// 🔹 OBTENER RESERVAS POR TELÉFONO
// ==========================
exports.obtenerReservasPorTelefono = async (req, res) => {
  try {
    const telefono = req.params.telefono;

    const reservas = await Reserva.find({ telefono })
      .populate("rutaId", "codigo nombre");

    res.json(reservas);
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};

// ==========================
// 🔹 OBTENER TODAS LAS RESERVAS
// ==========================
exports.obtenerReservas = async (req, res) => {
  try {
    const reservas = await Reserva.find();
    res.json(reservas);
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};
