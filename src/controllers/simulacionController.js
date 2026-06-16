/**
 * CONTROLLER: Simulación
 * Maneja la lógica de simulación del torneo y cálculos de clasificación
 */

import { partidos, equipos, grupos, resetData } from "../data/index.js";

/**
 * POST /simular-fase-grupos
 * Simula todos los partidos pendientes generando goles aleatorios
 */
export function simularFaseGrupos(req, res) {
  try {
    // Obtener partidos pendientes
    const partidosPendientes = partidos.filter(p => p.estado === "pendiente");

    if (partidosPendientes.length === 0) {
      return res.json({
        success: true,
        message: "No hay partidos pendientes para simular",
        simulados: 0
      });
    }

    // Simular cada partido
    let simulados = 0;
    partidosPendientes.forEach(partido => {
      // Generar goles aleatorios (0-4 goles por equipo)
      const golLocal = Math.floor(Math.random() * 5);
      const golVisitante = Math.floor(Math.random() * 5);

      // Actualizar partido
      partido.golLocal = golLocal;
      partido.golVisitante = golVisitante;
      partido.estado = "jugado";

      simulados++;
    });

    res.json({
      success: true,
      message: `Simulación completada: ${simulados} partidos jugados`,
      simulados,
      data: {
        totalSimulado: simulados,
        partidosRestantes: partidos.filter(p => p.estado === "pendiente").length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al simular fase de grupos",
      error: error.message
    });
  }
}

/**
 * GET /tablas-posiciones
 * Retorna las tablas de posiciones de los 12 grupos
 */
export function obtenerTablasposiciones(req, res) {
  try {
    const tablas = {};

    // Procesar cada grupo
    grupos.forEach(grupo => {
      const equiposGrupo = grupo.equipos;

      // Crear objeto con estadísticas para cada equipo
      const estadisticas = equiposGrupo.map(equipoId => {
        const equipo = equipos.find(e => e.id === equipoId);
        
        if (!equipo) {
          console.error(`Equipo no encontrado: ${equipoId}`);
          return null;
        }
        
        return {
          equipoId: equipoId,
          equipoNombre: equipo.nombre,
          pais: equipo.pais,
          PJ: 0, // Partidos Jugados
          PG: 0, // Partidos Ganados
          PE: 0, // Partidos Empatados
          PP: 0, // Partidos Perdidos
          GF: 0, // Goles a Favor
          GC: 0, // Goles en Contra
          DG: 0, // Diferencia de Goles
          Pts: 0 // Puntos (3 por PG, 1 por PE)
        };
      }).filter(e => e !== null);

      // Obtener partidos del grupo jugados
      const partidosGrupo = partidos.filter(p => p.grupo === grupo.id && p.estado === "jugado");

      // Calcular estadísticas
      partidosGrupo.forEach(partido => {
        const localStats = estadisticas.find(e => e.equipoId === partido.equipoLocal);
        const visitanteStats = estadisticas.find(e => e.equipoId === partido.equipoVisitante);

        if (!localStats || !visitanteStats) {
          console.warn(`Equipo no encontrado en estadísticas para partido: ${partido.equipoLocal} vs ${partido.equipoVisitante}`);
          return;
        }

        // Actualizar Partidos Jugados
        localStats.PJ++;
        visitanteStats.PJ++;

        // Actualizar Goles
        localStats.GF += partido.golLocal;
        localStats.GC += partido.golVisitante;
        visitanteStats.GF += partido.golVisitante;
        visitanteStats.GC += partido.golLocal;

        // Determinar resultado y actualizar puntos
        if (partido.golLocal > partido.golVisitante) {
          // Gana local
          localStats.PG++;
          visitanteStats.PP++;
          localStats.Pts += 3;
        } else if (partido.golLocal < partido.golVisitante) {
          // Gana visitante
          visitanteStats.PG++;
          localStats.PP++;
          visitanteStats.Pts += 3;
        } else {
          // Empate
          localStats.PE++;
          visitanteStats.PE++;
          localStats.Pts += 1;
          visitanteStats.Pts += 1;
        }
      });

      // Calcular Diferencia de Goles
      estadisticas.forEach(stat => {
        stat.DG = stat.GF - stat.GC;
      });

      // Ordenar por: Puntos (DESC), Diferencia de Goles (DESC), Goles a Favor (DESC)
      estadisticas.sort((a, b) => {
        if (b.Pts !== a.Pts) return b.Pts - a.Pts;
        if (b.DG !== a.DG) return b.DG - a.DG;
        return b.GF - a.GF;
      });

      // Añadir posición
      estadisticas.forEach((stat, index) => {
        stat.posicion = index + 1;
      });

      tablas[grupo.id] = {
        grupoId: grupo.id,
        grupoPosicion: `Grupo ${grupo.id}`,
        equipos: estadisticas
      };
    });

    res.json({
      success: true,
      message: "Tablas de posiciones generadas correctamente",
      data: tablas
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener tablas de posiciones",
      error: error.message
    });
  }
}

/**
 * GET /clasificados-ronda-32
 * Retorna los 32 equipos clasificados a Ronda de 32:
 * - 2 primeros de cada grupo (24 equipos)
 * - 8 mejores terceros (8 equipos)
 */
export function obtenerClasificadosRonda32(req, res) {
  try {
    const primeros = [];
    const segundos = [];
    const terceros = [];

    // Obtener primeros, segundos y terceros de cada grupo
    grupos.forEach(grupo => {
      const equiposGrupo = grupo.equipos;

      const estadisticas = equiposGrupo.map(equipoId => {
        const equipo = equipos.find(e => e.id === equipoId);

        if (!equipo) {
          console.error(`Equipo no encontrado: ${equipoId}`);
          return null;
        }

        return {
          equipoId: equipoId,
          equipoNombre: equipo.nombre,
          pais: equipo.pais,
          grupo: grupo.id,
          PJ: 0,
          PG: 0,
          PE: 0,
          PP: 0,
          GF: 0,
          GC: 0,
          DG: 0,
          Pts: 0
        };
      }).filter(e => e !== null);

      // Calcular estadísticas del grupo
      const partidosGrupo = partidos.filter(p => p.grupo === grupo.id && p.estado === "jugado");

      partidosGrupo.forEach(partido => {
        const localStats = estadisticas.find(e => e.equipoId === partido.equipoLocal);
        const visitanteStats = estadisticas.find(e => e.equipoId === partido.equipoVisitante);

        if (!localStats || !visitanteStats) {
          console.warn(`Equipo no encontrado en estadísticas para partido: ${partido.equipoLocal} vs ${partido.equipoVisitante}`);
          return;
        }

        localStats.PJ++;
        visitanteStats.PJ++;

        localStats.GF += partido.golLocal;
        localStats.GC += partido.golVisitante;
        visitanteStats.GF += partido.golVisitante;
        visitanteStats.GC += partido.golLocal;

        if (partido.golLocal > partido.golVisitante) {
          localStats.PG++;
          visitanteStats.PP++;
          localStats.Pts += 3;
        } else if (partido.golLocal < partido.golVisitante) {
          visitanteStats.PG++;
          localStats.PP++;
          visitanteStats.Pts += 3;
        } else {
          localStats.PE++;
          visitanteStats.PE++;
          localStats.Pts += 1;
          visitanteStats.Pts += 1;
        }
      });

      // Calcular Diferencia de Goles
      estadisticas.forEach(stat => {
        stat.DG = stat.GF - stat.GC;
      });

      // Ordenar por: Puntos (DESC), Diferencia de Goles (DESC), Goles a Favor (DESC)
      estadisticas.sort((a, b) => {
        if (b.Pts !== a.Pts) return b.Pts - a.Pts;
        if (b.DG !== a.DG) return b.DG - a.DG;
        return b.GF - a.GF;
      });

      // Clasificar
      primeros.push(estadisticas[0]);
      segundos.push(estadisticas[1]);
      terceros.push(estadisticas[2]);
    });

    // Ordenar terceros por: Puntos (DESC), Diferencia de Goles (DESC), Goles a Favor (DESC)
    terceros.sort((a, b) => {
      if (b.Pts !== a.Pts) return b.Pts - a.Pts;
      if (b.DG !== a.DG) return b.DG - a.DG;
      return b.GF - a.GF;
    });

    // Tomar los 8 mejores terceros
    const mejoresTerceros = terceros.slice(0, 8);

    // Armar lista de clasificados
    const clasificados = [
      ...primeros.map((eq, i) => ({
        posicion: i + 1,
        clasificacion: "1.º del grupo",
        ...eq
      })),
      ...segundos.map((eq, i) => ({
        posicion: 12 + i + 1,
        clasificacion: "2.º del grupo",
        ...eq
      })),
      ...mejoresTerceros.map((eq, i) => ({
        posicion: 24 + i + 1,
        clasificacion: "Mejor 3.º",
        ...eq
      }))
    ];

    res.json({
      success: true,
      message: "Equipos clasificados a Ronda de 32 obtenidos correctamente",
      totalClasificados: clasificados.length,
      desglose: {
        primerosGrupos: primeros.length,
        segundosGrupos: segundos.length,
        mejoresTerceros: mejoresTerceros.length
      },
      data: clasificados
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al obtener clasificados a Ronda de 32",
      error: error.message
    });
  }
}

/**
 * POST /reset-simulacion
 * Resetea todos los datos de simulación al estado inicial
 */
export function resetSimulacion(req, res) {
  try {
    resetData();
    res.json({
      success: true,
      message: "Simulación reseteada correctamente",
      data: {
        partidosPendientes: partidos.filter(p => p.estado === "pendiente").length,
        partidosJugados: partidos.filter(p => p.estado === "jugado").length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al resetear la simulación",
      error: error.message
    });
  }
}
