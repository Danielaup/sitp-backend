import mongoose from "mongoose";

const BusSchema = new mongoose.Schema({
  numero: {
    type: String,
    required: true,
    unique: true
  },
  ruta: {
    type: String,
    required: true
  },
  placa: {
    type: String,
    required: true,
    unique: true
  },
  estado: {
    type: String,
    default: "Disponible" // Disponible, En Mantenimiento, Fuera de Servicio
  }
});

const Bus = mongoose.model("Bus", BusSchema);

export default Bus;
