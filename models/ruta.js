const mongoose = require("mongoose");

const rutaSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  zona: { type: String, required: true },
  origen: { type: String, required: true },
  destino: { type: String, required: true },
  precio: { type: Number, required: true },
  cupo: { type: Number, default: 10 },
  barrios: [{ type: String }],
  vehiculo: { type: String, required: true } 
});

module.exports = mongoose.model("ruta", rutaSchema);
