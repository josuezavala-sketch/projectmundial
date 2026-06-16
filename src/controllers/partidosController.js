/**
 * CONTROLLER: Partidos
 * Maneja la lógica para partidos de la fase de grupos
 */

import { partidos, equipos } from "../data/index.js";

/**
 * GET /partidos
 * Retorna todos los partidos con información enriquecida de equipos
 */
export function getAllPartidos(req, res) {
  try {
    // Filtro opcional por estado (pendiente, jugado)
    const { estado } = req.query;

    let partidosFiltrados = partidos;

    if (estado) {
      partidosFiltrados = partidos.filter(p => p.estado === estado);
    }

    // Enriquecer con nombres de equipos
    const partidosConDetalle = partidosFiltrados.map(partido => {
      const equipoLocal = equipos.find(e => e.id === partido.equipoLocal);
      const equipoVisitante = equipos.find(e => e.id === partido.equipoVisitante);

      return {
        id: partido.id,
        grupo: partido.grupo,
        equipoLocal: {
          id: equipoLocal.id,
          nombre: equipoLocal.nombre
        },
        equipoVisitante: {
          id: equipoVisitante.id,
          nombre: equipoVisitante.nombre
        },
        golLocal: partido.golLocal,
        golVisitante: partido.golVisitante,
        estado: partido.estado
      };
    });

    res.json({
      success: true,
      total: partidosFiltrados.length,
      filtro: estado ? { estado } : null,
      data: partidosConDetalle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener partidos",
      error: error.message
    });
  }
}

/**
 * GET /partidos/:id
 * Retorna un partido específico
 */
export function getPartidoById(req, res) {
  try {
    const { id } = req.params;
    const partido = partidos.find(p => p.id === parseInt(id));

    if (!partido) {
      return res.status(404).json({
        success: false,
        message: `Partido con ID ${id} no encontrado`
      });
    }

    const equipoLocal = equipos.find(e => e.id === partido.equipoLocal);
    const equipoVisitante = equipos.find(e => e.id === partido.equipoVisitante);

    res.json({
      success: true,
      data: {
        id: partido.id,
        grupo: partido.grupo,
        equipoLocal: {
          id: equipoLocal.id,
          nombre: equipoLocal.nombre
        },
        equipoVisitante: {
          id: equipoVisitante.id,
          nombre: equipoVisitante.nombre
        },
        golLocal: partido.golLocal,
        golVisitante: partido.golVisitante,
        estado: partido.estado
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener partido",
      error: error.message
    });
  }
}

/**
 * POST /partidos
 * Crea un nuevo partido de fase de grupos
 */
export function createPartido(req, res) {
  try {
    const { grupo, equipoLocal, equipoVisitante, golLocal = null, golVisitante = null, estado = "pendiente" } = req.body;
    const equipoLocalId = Number(equipoLocal);
    const equipoVisitanteId = Number(equipoVisitante);

    if (!grupo || !equipoLocal || !equipoVisitante || Number.isNaN(equipoLocalId) || Number.isNaN(equipoVisitanteId)) {
      return res.status(400).json({
        success: false,
        message: "Campos requeridos: grupo, equipoLocal, equipoVisitante"
      });
    }

    if (equipoLocalId === equipoVisitanteId) {
      return res.status(400).json({
        success: false,
        message: "equipoLocal y equipoVisitante no pueden ser el mismo equipo"
      });
    }

    const equipoLocalExistente = equipos.find(e => e.id === equipoLocalId);
    const equipoVisitanteExistente = equipos.find(e => e.id === equipoVisitanteId);

    if (!equipoLocalExistente || !equipoVisitanteExistente) {
      return res.status(400).json({
        success: false,
        message: "Uno o más equipos no existen"
      });
    }

    if (estado === "jugado" && (typeof golLocal !== "number" || typeof golVisitante !== "number")) {
      return res.status(400).json({
        success: false,
        message: "golLocal y golVisitante deben ser números cuando el partido ya fue jugado"
      });
    }

    const nuevoId = partidos.length > 0 ? Math.max(...partidos.map(p => p.id)) + 1 : 1;
    const partidoNuevo = {
      id: nuevoId,
      grupo: grupo.toUpperCase(),
      equipoLocal: equipoLocalId,
      equipoVisitante: equipoVisitanteId,
      golLocal,
      golVisitante,
      estado
    };

    partidos.push(partidoNuevo);

    res.status(201).json({
      success: true,
      message: "Partido creado exitosamente",
      data: partidoNuevo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al crear partido",
      error: error.message
    });
  }
}

/**
 * PUT /partidos/:id
 * Actualiza un partido existente
 */
export function updatePartido(req, res) {
  try {
    const { id } = req.params;
    const { grupo, equipoLocal, equipoVisitante, golLocal, golVisitante, estado } = req.body;

    const partido = partidos.find(p => p.id === parseInt(id, 10));
    if (!partido) {
      return res.status(404).json({
        success: false,
        message: `Partido con ID ${id} no encontrado`
      });
    }

    const nuevoEquipoLocal = equipoLocal !== undefined ? Number(equipoLocal) : partido.equipoLocal;
    const nuevoEquipoVisitante = equipoVisitante !== undefined ? Number(equipoVisitante) : partido.equipoVisitante;

    if (Number.isNaN(nuevoEquipoLocal) || Number.isNaN(nuevoEquipoVisitante)) {
      return res.status(400).json({
        success: false,
        message: "equipoLocal y equipoVisitante deben ser IDs numéricos válidos"
      });
    }

    if (nuevoEquipoLocal === nuevoEquipoVisitante) {
      return res.status(400).json({
        success: false,
        message: "equipoLocal y equipoVisitante no pueden ser el mismo equipo"
      });
    }

    if (equipoLocal !== undefined) {
      const equipoLocalExistente = equipos.find(e => e.id === nuevoEquipoLocal);
      if (!equipoLocalExistente) {
        return res.status(400).json({
          success: false,
          message: "Equipo local no existe"
        });
      }
      partido.equipoLocal = nuevoEquipoLocal;
    }

    if (equipoVisitante !== undefined) {
      const equipoVisitanteExistente = equipos.find(e => e.id === nuevoEquipoVisitante);
      if (!equipoVisitanteExistente) {
        return res.status(400).json({
          success: false,
          message: "Equipo visitante no existe"
        });
      }
      partido.equipoVisitante = nuevoEquipoVisitante;
    }

    if (grupo !== undefined) {
      partido.grupo = grupo.toUpperCase();
    }

    if (estado !== undefined) {
      partido.estado = estado;
    }

    if (golLocal !== undefined) {
      partido.golLocal = golLocal;
    }

    if (golVisitante !== undefined) {
      partido.golVisitante = golVisitante;
    }

    if (partido.estado === "pendiente") {
      partido.golLocal = null;
      partido.golVisitante = null;
    }

    res.json({
      success: true,
      message: "Partido actualizado exitosamente",
      data: partido
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al actualizar partido",
      error: error.message
    });
  }
}

/**
 * DELETE /partidos/:id
 * Elimina un partido existente
 */
export function deletePartido(req, res) {
  try {
    const { id } = req.params;
    const index = partidos.findIndex(p => p.id === parseInt(id, 10));

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Partido con ID ${id} no encontrado`
      });
    }

    const partidoEliminado = partidos.splice(index, 1)[0];
    res.json({
      success: true,
      message: "Partido eliminado exitosamente",
      data: partidoEliminado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al eliminar partido",
      error: error.message
    });
  }
}

/**
 * GET /partidos/grupo/:grupoId
 * Retorna todos los partidos de un grupo específico
 */
export function getPartidosPorGrupo(req, res) {
  try {
    const { grupoId } = req.params;
    const grupoPartidos = partidos.filter(p => p.grupo === grupoId.toUpperCase());

    if (grupoPartidos.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No hay partidos para el grupo ${grupoId}`
      });
    }

    const partidosConDetalle = grupoPartidos.map(partido => {
      const equipoLocal = equipos.find(e => e.id === partido.equipoLocal);
      const equipoVisitante = equipos.find(e => e.id === partido.equipoVisitante);

      return {
        id: partido.id,
        grupo: partido.grupo,
        equipoLocal: {
          id: equipoLocal.id,
          nombre: equipoLocal.nombre
        },
        equipoVisitante: {
          id: equipoVisitante.id,
          nombre: equipoVisitante.nombre
        },
        golLocal: partido.golLocal,
        golVisitante: partido.golVisitante,
        estado: partido.estado
      };
    });

    res.json({
      success: true,
      total: grupoPartidos.length,
      grupo: grupoId.toUpperCase(),
      data: partidosConDetalle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener partidos del grupo",
      error: error.message
    });
  }
}
