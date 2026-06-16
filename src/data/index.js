/**
 * DATA MODULE - Estado global de la aplicación
 * Almacenamiento temporal en memoria para equipos, grupos y partidos
 */

// Arreglo de 48 equipos distribuidos en 12 grupos (A-L) de 4 equipos cada uno
// Datos del Mundial 2026 - Equipos clasificados reales
export const equipos = [
  // GRUPO A
  { id: 1, nombre: "Estados Unidos", codigo: "USA", grupo: "A", confederacion: "CONCACAF" },
  { id: 2, nombre: "Colombia", codigo: "COL", grupo: "A", confederacion: "CONMEBOL" },
  { id: 3, nombre: "Corea del Sur", codigo: "KOR", grupo: "A", confederacion: "AFC" },
  { id: 4, nombre: "Marruecos", codigo: "MAR", grupo: "A", confederacion: "CAF" },

  // GRUPO B
  { id: 5, nombre: "México", codigo: "MEX", grupo: "B", confederacion: "CONCACAF" },
  { id: 6, nombre: "Ecuador", codigo: "ECU", grupo: "B", confederacion: "CONMEBOL" },
  { id: 7, nombre: "Japón", codigo: "JPN", grupo: "B", confederacion: "AFC" },
  { id: 8, nombre: "Ucrania", codigo: "UKR", grupo: "B", confederacion: "UEFA" },

  // GRUPO C
  { id: 9, nombre: "Canadá", codigo: "CAN", grupo: "C", confederacion: "CONCACAF" },
  { id: 10, nombre: "Uruguay", codigo: "URU", grupo: "C", confederacion: "CONMEBOL" },
  { id: 11, nombre: "Australia", codigo: "AUS", grupo: "C", confederacion: "AFC" },
  { id: 12, nombre: "Jamaica", codigo: "JAM", grupo: "C", confederacion: "CONCACAF" },

  // GRUPO D
  { id: 13, nombre: "Argentina", codigo: "ARG", grupo: "D", confederacion: "CONMEBOL" },
  { id: 14, nombre: "Francia", codigo: "FRA", grupo: "D", confederacion: "UEFA" },
  { id: 15, nombre: "Arabia Saudita", codigo: "KSA", grupo: "D", confederacion: "AFC" },
  { id: 16, nombre: "Honduras", codigo: "HON", grupo: "D", confederacion: "CONCACAF" },

  // GRUPO E
  { id: 17, nombre: "Brasil", codigo: "BRA", grupo: "E", confederacion: "CONMEBOL" },
  { id: 18, nombre: "Inglaterra", codigo: "ENG", grupo: "E", confederacion: "UEFA" },
  { id: 19, nombre: "Egipto", codigo: "EGY", grupo: "E", confederacion: "CAF" },
  { id: 20, nombre: "Panamá", codigo: "PAN", grupo: "E", confederacion: "CONCACAF" },

  // GRUPO F
  { id: 21, nombre: "Bélgica", codigo: "BEL", grupo: "F", confederacion: "UEFA" },
  { id: 22, nombre: "Portugal", codigo: "POR", grupo: "F", confederacion: "UEFA" },
  { id: 23, nombre: "Irán", codigo: "IRN", grupo: "F", confederacion: "AFC" },
  { id: 24, nombre: "Costa Rica", codigo: "CRC", grupo: "F", confederacion: "CONCACAF" },

  // GRUPO G
  { id: 25, nombre: "España", codigo: "ESP", grupo: "G", confederacion: "UEFA" },
  { id: 26, nombre: "Países Bajos", codigo: "NED", grupo: "G", confederacion: "UEFA" },
  { id: 27, nombre: "Senegal", codigo: "SEN", grupo: "G", confederacion: "CAF" },
  { id: 28, nombre: "Perú", codigo: "PER", grupo: "G", confederacion: "CONMEBOL" },

  // GRUPO H
  { id: 29, nombre: "Italia", codigo: "ITA", grupo: "H", confederacion: "UEFA" },
  { id: 30, nombre: "Alemania", codigo: "GER", grupo: "H", confederacion: "UEFA" },
  { id: 31, nombre: "Túnez", codigo: "TUN", grupo: "H", confederacion: "CAF" },
  { id: 32, nombre: "Chile", codigo: "CHI", grupo: "H", confederacion: "CONMEBOL" },

  // GRUPO I
  { id: 33, nombre: "Croacia", codigo: "CRO", grupo: "I", confederacion: "UEFA" },
  { id: 34, nombre: "Dinamarca", codigo: "DEN", grupo: "I", confederacion: "UEFA" },
  { id: 35, nombre: "Argelia", codigo: "ALG", grupo: "I", confederacion: "CAF" },
  { id: 36, nombre: "Venezuela", codigo: "VEN", grupo: "I", confederacion: "CONMEBOL" },

  // GRUPO J
  { id: 37, nombre: "Suiza", codigo: "SUI", grupo: "J", confederacion: "UEFA" },
  { id: 38, nombre: "Austria", codigo: "AUT", grupo: "J", confederacion: "UEFA" },
  { id: 39, nombre: "Nigeria", codigo: "NGA", grupo: "J", confederacion: "CAF" },
  { id: 40, nombre: "Paraguay", codigo: "PAR", grupo: "J", confederacion: "CONMEBOL" },

  // GRUPO K
  { id: 41, nombre: "Polonia", codigo: "POL", grupo: "K", confederacion: "UEFA" },
  { id: 42, nombre: "Suecia", codigo: "SWE", grupo: "K", confederacion: "UEFA" },
  { id: 43, nombre: "Camerún", codigo: "CMR", grupo: "K", confederacion: "CAF" },
  { id: 44, nombre: "Qatar", codigo: "QAT", grupo: "K", confederacion: "AFC" },

  // GRUPO L
  { id: 45, nombre: "Gales", codigo: "WAL", grupo: "L", confederacion: "UEFA" },
  { id: 46, nombre: "Turquía", codigo: "TUR", grupo: "L", confederacion: "UEFA" },
  { id: 47, nombre: "Ghana", codigo: "GHA", grupo: "L", confederacion: "CAF" },
  { id: 48, nombre: "Nueva Zelanda", codigo: "NZL", grupo: "L", confederacion: "OFC" }
];

// Arreglo de 12 grupos (A-L), cada uno con sus 4 equipos
export const grupos = [
  { id: "A", nombre: "Grupo A", equipos: [1, 2, 3, 4] },
  { id: "B", nombre: "Grupo B", equipos: [5, 6, 7, 8] },
  { id: "C", nombre: "Grupo C", equipos: [9, 10, 11, 12] },
  { id: "D", nombre: "Grupo D", equipos: [13, 14, 15, 16] },
  { id: "E", nombre: "Grupo E", equipos: [17, 18, 19, 20] },
  { id: "F", nombre: "Grupo F", equipos: [21, 22, 23, 24] },
  { id: "G", nombre: "Grupo G", equipos: [25, 26, 27, 28] },
  { id: "H", nombre: "Grupo H", equipos: [29, 30, 31, 32] },
  { id: "I", nombre: "Grupo I", equipos: [33, 34, 35, 36] },
  { id: "J", nombre: "Grupo J", equipos: [37, 38, 39, 40] },
  { id: "K", nombre: "Grupo K", equipos: [41, 42, 43, 44] },
  { id: "L", nombre: "Grupo L", equipos: [45, 46, 47, 48] }
];

/**
 * Arreglo de partidos de la fase de grupos
 * Cada grupo juega Round Robin: 4 equipos = 6 partidos por grupo
 * Total: 12 grupos × 6 partidos = 72 partidos
 */
export const partidos = generarPartidos();

/**
 * Función auxiliar para generar todos los partidos de fase de grupos
 */
function generarPartidos() {
  const matches = [];
  let id = 1;

  grupos.forEach((grupo) => {
    const equiposGrupo = grupo.equipos;
    
    // Generar Round Robin: cada equipo juega contra los otros 3
    for (let i = 0; i < equiposGrupo.length; i++) {
      for (let j = i + 1; j < equiposGrupo.length; j++) {
        matches.push({
          id: id++,
          grupo: grupo.id,
          equipoLocal: equiposGrupo[i],
          equipoVisitante: equiposGrupo[j],
          golLocal: null,
          golVisitante: null,
          estado: "pendiente" // pendiente | jugado
        });
      }
    }
  });

  return matches;
}

/**
 * Función auxiliar para resetear todos los datos
 * Útil para testing o reinicio de la simulación
 */
export function resetData() {
  // Reiniciar partidos
  partidos.length = 0;
  const nuevosPartidos = generarPartidos();
  partidos.push(...nuevosPartidos);
}
