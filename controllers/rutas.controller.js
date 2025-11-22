const Ruta = require("../models/ruta");

// ========== CREAR RUTA ==========
exports.crearRuta = async (req, res) => {
  try {
    const nuevaRuta = await Ruta.create(req.body);
    res.status(201).json({ mensaje: "Ruta creada", ruta: nuevaRuta });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear ruta", error });
  }
};

// ========== LISTAR TODAS ==========
exports.obtenerRutas = async (req, res) => {
  try {
    const rutas = await Ruta.find().sort({ codigo: 1 });
    res.json(rutas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener rutas" });
  }
};

// ========== OBTENER POR ID ==========
exports.obtenerRutaPorId = async (req, res) => {
  try {
    const ruta = await Ruta.findById(req.params.id);
    if (!ruta) return res.status(404).json({ mensaje: "Ruta no encontrada" });
    res.json(ruta);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar ruta" });
  }
};

// ========== ACTUALIZAR ==========
exports.actualizarRuta = async (req, res) => {
  try {
    const rutaActualizada = await Ruta.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!rutaActualizada)
      return res.status(404).json({ mensaje: "Ruta no encontrada" });
    res.json({ mensaje: "Ruta actualizada", ruta: rutaActualizada });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar ruta" });
  }
};

// ========== ELIMINAR ==========
exports.eliminarRuta = async (req, res) => {
  try {
    const rutaEliminada = await Ruta.findByIdAndDelete(req.params.id);
    if (!rutaEliminada)
      return res.status(404).json({ mensaje: "Ruta no encontrada" });
    res.json({ mensaje: "Ruta eliminada" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar ruta" });
  }
};
