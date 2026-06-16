/**
 * RUTAS: Partidos
 * Endpoints para obtener información de partidos
 */

import express from "express";
import {
  getAllPartidos,
  getPartidoById,
  getPartidosPorGrupo,
  createPartido,
  updatePartido,
  deletePartido
} from "../controllers/partidosController.js";

const router = express.Router();

// GET - Obtener todos los partidos (con filtro opcional por estado)
router.get("/", getAllPartidos);

// GET - Obtener partidos de un grupo
router.get("/grupo/:grupoId", getPartidosPorGrupo);

// GET - Obtener partido específico
router.get("/:id", getPartidoById);

// POST - Crear nuevo partido
router.post("/", createPartido);

// PUT - Actualizar partido existente
router.put("/:id", updatePartido);

// DELETE - Eliminar partido
router.delete("/:id", deletePartido);

export default router;
