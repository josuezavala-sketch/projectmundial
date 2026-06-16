/**
 * RUTAS: Equipos
 * Endpoints para CRUD de equipos
 */

import express from "express";
import {
  getAllEquipos,
  getEquipoById,
  createEquipo,
  updateEquipo,
  deleteEquipo
} from "../controllers/equiposController.js";

const router = express.Router();

// GET - Obtener todos los equipos
router.get("/", getAllEquipos);

// GET - Obtener equipo por ID
router.get("/:id", getEquipoById);

// POST - Crear nuevo equipo
router.post("/", createEquipo);

// PUT - Actualizar equipo
router.put("/:id", updateEquipo);

// DELETE - Eliminar equipo
router.delete("/:id", deleteEquipo);

export default router;
