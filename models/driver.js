import mongoose from "mongoose";

const DriverSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  identificacion: {
    type: String,
    required: true,
    unique: true
  },
  licencia: {
    type: String,
    required: true,
  }
});

const Driver = mongoose.model("Driver", DriverSchema);

export default Driver;
