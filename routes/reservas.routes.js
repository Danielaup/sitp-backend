// backend/routes/reservas.routes.js
const express = require("express");
const router = express.Router();
const reservasCtrl = require("../controllers/reservas.controller");

// Crear nueva reserva
router.post("/", reservasCtrl.crearReserva);

// Obtener todas las reservas de un pasajero (Tus compras)
router.get("/pasajero/:telefono", reservasCtrl.obtenerReservasPorTelefono);

// Obtener todas las reservas (opcional, para admin)
router.get("/", reservasCtrl.obtenerReservas);

module.exports = router;
