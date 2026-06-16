/**
 * CONTROLLER: Equipos
 * Maneja la lógica CRUD para equipos usando SQLite
 */

import {
  getAllEquiposFromDb,
  getEquipoByIdFromDb,
  createEquipoInDb,
  updateEquipoInDb,
  deleteEquipoFromDb
} from "../db.js";

/**
 * GET /equipos
 * Retorna todos los equipos con su lista de jugadores y formación
 */
export async function getAllEquipos(req, res) {
  try {
    const equipos = await getAllEquiposFromDb();

    res.json({
      success: true,
      total: equipos.length,
      data: equipos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener equipos",
      error: error.message
    });
  }
}

/**
 * GET /equipos/:id
 * Retorna un equipo específico con sus jugadores y formación
 */
export async function getEquipoById(req, res) {
  try {
    const { id } = req.params;
    const equipo = await getEquipoByIdFromDb(id);

    if (!equipo) {
      return res.status(404).json({
        success: false,
        message: `Equipo con ID ${id} no encontrado`
      });
    }

    res.json({
      success: true,
      data: equipo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener el equipo",
      error: error.message
    });
  }
}

/**
 * POST /equipos
 * Crea un nuevo equipo con formación y jugadores opcionales
 */
export async function createEquipo(req, res) {
  try {
    const { nombre, codigo, grupo, confederacion, formacion, jugadores } = req.body;

    if (!nombre || !grupo || !confederacion) {
      return res.status(400).json({
        success: false,
        message: "Faltan campos requeridos: nombre, grupo, confederacion"
      });
    }

    const equipoCreado = await createEquipoInDb(
      { nombre, codigo, grupo, confederacion, formacion },
      Array.isArray(jugadores) ? jugadores : []
    );

    res.status(201).json({
      success: true,
      message: "Equipo creado exitosamente",
      data: equipoCreado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al crear equipo",
      error: error.message
    });
  }
}

/**
 * PUT /equipos/:id
 * Actualiza un equipo y su formación o jugadores
 */
export async function updateEquipo(req, res) {
  try {
    const { id } = req.params;
    const { nombre, codigo, grupo, confederacion, formacion, jugadores } = req.body;

    const equipoActualizado = await updateEquipoInDb(
      id,
      { nombre, codigo, grupo, confederacion, formacion },
      Array.isArray(jugadores) ? jugadores : null
    );

    if (!equipoActualizado) {
      return res.status(404).json({
        success: false,
        message: `Equipo con ID ${id} no encontrado`
      });
    }

    res.json({
      success: true,
      message: "Equipo actualizado exitosamente",
      data: equipoActualizado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al actualizar equipo",
      error: error.message
    });
  }
}

/**
 * DELETE /equipos/:id
 * Elimina un equipo y sus jugadores asociados
 */
export async function deleteEquipo(req, res) {
  try {
    const { id } = req.params;
    const equipoEliminado = await deleteEquipoFromDb(id);

    if (!equipoEliminado) {
      return res.status(404).json({
        success: false,
        message: `Equipo con ID ${id} no encontrado`
      });
    }

    res.json({
      success: true,
      message: "Equipo eliminado exitosamente",
      data: equipoEliminado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al eliminar equipo",
      error: error.message
    });
  }
}
