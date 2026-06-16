/**
 * CONTROLLER: Grupos
 * Maneja la lógica para grupos y visualización de grupos
 */

import { grupos } from "../data/index.js";
import { getEquiposByIds } from "../db.js";

/**
 * GET /grupos
 * Retorna todos los grupos con sus equipos populados desde SQLite
 */
export async function getAllGrupos(req, res) {
  try {
    const gruposConDetalle = [];

    for (const grupo of grupos) {
      const equiposDelGrupo = await getEquiposByIds(grupo.equipos);
      gruposConDetalle.push({
        id: grupo.id,
        nombre: grupo.nombre,
        equipos: equiposDelGrupo
      });
    }

    res.json({
      success: true,
      total: gruposConDetalle.length,
      data: gruposConDetalle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener grupos",
      error: error.message
    });
  }
}

/**
 * GET /grupos/:id
 * Retorna un grupo específico con detalle de equipos
 */
export async function getGrupoById(req, res) {
  try {
    const { id } = req.params;
    const grupo = grupos.find(g => g.id === id.toUpperCase());

    if (!grupo) {
      return res.status(404).json({
        success: false,
        message: `Grupo ${id} no encontrado`
      });
    }

    const equiposDelGrupo = await getEquiposByIds(grupo.equipos);

    res.json({
      success: true,
      data: {
        id: grupo.id,
        nombre: grupo.nombre,
        equipos: equiposDelGrupo
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener grupo",
      error: error.message
    });
  }
}

/**
 * POST /grupos
 * Crea un nuevo grupo con 4 equipos
 * Body esperado: { id: "M", nombre: "Grupo M", equipos: [1, 2, 3, 4] }
 */
export async function createGrupo(req, res) {
  try {
    const { id, nombre, equipos: nuevosEquipos } = req.body;

    if (!id || !nombre || !nuevosEquipos || !Array.isArray(nuevosEquipos)) {
      return res.status(400).json({
        success: false,
        message: "Campos requeridos: id, nombre, equipos (array de 4 IDs)"
      });
    }

    if (nuevosEquipos.length !== 4) {
      return res.status(400).json({
        success: false,
        message: "Un grupo debe tener exactamente 4 equipos"
      });
    }

    const grupoExistente = grupos.find(g => g.id === id.toUpperCase());
    if (grupoExistente) {
      return res.status(409).json({
        success: false,
        message: `El grupo ${id.toUpperCase()} ya existe`
      });
    }

    const equiposDelGrupo = await getEquiposByIds(nuevosEquipos);
    if (equiposDelGrupo.length !== nuevosEquipos.length) {
      return res.status(400).json({
        success: false,
        message: "Uno o más IDs de equipos no existen"
      });
    }

    const grupoNuevo = {
      id: id.toUpperCase(),
      nombre,
      equipos: nuevosEquipos
    };

    grupos.push(grupoNuevo);

    res.status(201).json({
      success: true,
      message: "Grupo creado exitosamente",
      data: {
        ...grupoNuevo,
        equipos: equiposDelGrupo
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al crear grupo",
      error: error.message
    });
  }
}

/**
 * PUT /grupos/:id
 * Actualiza un grupo existente
 */
export async function updateGrupo(req, res) {
  try {
    const { id } = req.params;
    const { nombre, equipos: nuevosEquipos } = req.body;

    const grupo = grupos.find(g => g.id === id.toUpperCase());
    if (!grupo) {
      return res.status(404).json({
        success: false,
        message: `Grupo ${id} no encontrado`
      });
    }

    if (nuevosEquipos !== undefined) {
      if (!Array.isArray(nuevosEquipos) || nuevosEquipos.length !== 4) {
        return res.status(400).json({
          success: false,
          message: "El campo equipos debe ser un array de 4 IDs"
        });
      }

      const equiposDelGrupo = await getEquiposByIds(nuevosEquipos);
      if (equiposDelGrupo.length !== nuevosEquipos.length) {
        return res.status(400).json({
          success: false,
          message: "Uno o más IDs de equipos no existen"
        });
      }

      grupo.equipos = nuevosEquipos;
      grupo.nombre = nombre || grupo.nombre;

      return res.json({
        success: true,
        message: "Grupo actualizado exitosamente",
        data: {
          id: grupo.id,
          nombre: grupo.nombre,
          equipos: equiposDelGrupo
        }
      });
    }

    if (nombre) {
      grupo.nombre = nombre;
    }

    const equiposDelGrupo = await getEquiposByIds(grupo.equipos);
    res.json({
      success: true,
      message: "Grupo actualizado exitosamente",
      data: {
        id: grupo.id,
        nombre: grupo.nombre,
        equipos: equiposDelGrupo
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al actualizar grupo",
      error: error.message
    });
  }
}

/**
 * DELETE /grupos/:id
 * Elimina un grupo existente
 */
export async function deleteGrupo(req, res) {
  try {
    const { id } = req.params;
    const index = grupos.findIndex(g => g.id === id.toUpperCase());

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Grupo ${id} no encontrado`
      });
    }

    const grupoEliminado = grupos.splice(index, 1)[0];
    const equiposDelGrupo = await getEquiposByIds(grupoEliminado.equipos);

    res.json({
      success: true,
      message: "Grupo eliminado exitosamente",
      data: {
        id: grupoEliminado.id,
        nombre: grupoEliminado.nombre,
        equipos: equiposDelGrupo
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al eliminar grupo",
      error: error.message
    });
  }
}
