// backend/models/reserva.js
const mongoose = require("mongoose");

const ReservaSchema = new mongoose.Schema({
  rutaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Ruta",
    required: true
  },
  pasajero: {
    type: String,
    required: true
  },
  telefono: {
    type: String,
    required: true
  },
  origenSeleccionado: {
    type: String,
    required: true
  },
  destinoSeleccionado: {
    type: String,
    required: true
  },
  cantidad: {
    type: Number,
    required: true,
    default: 1
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Reserva", ReservaSchema);
