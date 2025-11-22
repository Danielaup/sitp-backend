const express = require("express");
const router = express.Router();
const rutasCtrl = require("../controllers/rutas.controller");

// CRUD completo
router.post("/", rutasCtrl.crearRuta);
router.get("/", rutasCtrl.obtenerRutas);
router.get("/:id", rutasCtrl.obtenerRutaPorId);
router.put("/:id", rutasCtrl.actualizarRuta);
router.delete("/:id", rutasCtrl.eliminarRuta);

module.exports = router;
