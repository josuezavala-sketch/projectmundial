/**
 * RUTAS: Grupos
 * Endpoints para visualización y configuración de grupos
 */

import express from "express";
import {
  getAllGrupos,
  getGrupoById,
  createGrupo,
  updateGrupo,
  deleteGrupo
} from "../controllers/gruposController.js";

const router = express.Router();

// GET - Obtener todos los grupos
router.get("/", getAllGrupos);

// GET - Obtener grupo específico
router.get("/:id", getGrupoById);

// POST - Crear nuevo grupo
router.post("/", createGrupo);

// PUT - Actualizar grupo existente
router.put("/:id", updateGrupo);

// DELETE - Eliminar grupo
router.delete("/:id", deleteGrupo);

export default router;
