const express = require("express");
const router = express.Router();

// "Base de datos" en memoria
let ordenes = [
  {
    id: 1,
    maquina: "Empacadora 01",
    falla: "Ruido en rodamiento",
    prioridad: "alta",
    estado: "abierta",
    turno: "tarde",
    reportadoPor: "Mario",
    creadaEn: new Date().toISOString()
  }
];

// GET /api/ordenes  -> listar todas
router.get("/", (req, res) => {
  res.json(ordenes);
});

// GET /api/ordenes/:id -> obtener una
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const orden = ordenes.find((o) => o.id === id);

  if (!orden) return res.status(404).json({ error: "Orden no encontrada" });

  res.json(orden);
});

// POST /api/ordenes -> crear
router.post("/", (req, res) => {
  const { maquina, falla, prioridad, estado, turno, reportadoPor } = req.body;

  if (!maquina || !falla || !prioridad || !estado) {
    return res.status(400).json({
      error: "Faltan campos obligatorios: maquina, falla, prioridad, estado"
    });
  }

  const nuevaOrden = {
    id: ordenes.length ? ordenes[ordenes.length - 1].id + 1 : 1,
    maquina,
    falla,
    prioridad,
    estado,
    turno: turno || "no_definido",
    reportadoPor: reportadoPor || "anonimo",
    creadaEn: new Date().toISOString()
  };

  ordenes.push(nuevaOrden);
  res.status(201).json(nuevaOrden);
});

// PUT /api/ordenes/:id -> actualizar
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = ordenes.findIndex((o) => o.id === id);

  if (index === -1) return res.status(404).json({ error: "Orden no encontrada" });

  ordenes[index] = { ...ordenes[index], ...req.body, id };
  res.json(ordenes[index]);
});

// DELETE /api/ordenes/:id -> eliminar
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = ordenes.findIndex((o) => o.id === id);

  if (index === -1) return res.status(404).json({ error: "Orden no encontrada" });

  const eliminada = ordenes.splice(index, 1)[0];
  res.json({ message: "Orden eliminada", eliminada });
});

module.exports = router;