/**
 * RUTAS: Simulación
 * Endpoints para simular el torneo y obtener resultados
 */

import express from "express";
import {
  simularFaseGrupos,
  obtenerTablasposiciones,
  obtenerClasificadosRonda32,
  resetSimulacion
} from "../controllers/simulacionController.js";

const router = express.Router();

// POST - Simular todos los partidos pendientes de fase de grupos
router.post("/simular-fase-grupos", simularFaseGrupos);

// GET - Obtener tablas de posiciones de los 12 grupos
router.get("/tablas-posiciones", obtenerTablasposiciones);

// GET - Obtener los 32 clasificados a Ronda de 32
router.get("/clasificados-ronda-32", obtenerClasificadosRonda32);

// POST - Resetear la simulación al estado inicial
router.post("/reset-simulacion", resetSimulacion);

export default router;
