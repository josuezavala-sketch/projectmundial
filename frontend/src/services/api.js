/**
 * API Service
 * Cliente HTTP para comunicarse con el backend
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const apiService = {
  /**
   * Equipos
   */
  async getEquipos() {
    const response = await fetch(`${API_URL}/equipos`);
    return response.json();
  },

  async createEquipo(equipo) {
    const response = await fetch(`${API_URL}/equipos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(equipo)
    });
    return response.json();
  },

  async updateEquipo(id, equipo) {
    const response = await fetch(`${API_URL}/equipos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(equipo)
    });
    return response.json();
  },

  async deleteEquipo(id) {
    const response = await fetch(`${API_URL}/equipos/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  /**
   * Grupos
   */
  async getGrupos() {
    const response = await fetch(`${API_URL}/grupos`);
    return response.json();
  },

  async getGrupoById(id) {
    const response = await fetch(`${API_URL}/grupos/${id}`);
    return response.json();
  },

  /**
   * Partidos
   */
  async getPartidos(filtros = {}) {
    let url = `${API_URL}/partidos`;
    if (filtros.estado) {
      url += `?estado=${filtros.estado}`;
    }
    const response = await fetch(url);
    return response.json();
  },

  async getPartidosPorGrupo(grupoId) {
    const response = await fetch(`${API_URL}/partidos/grupo/${grupoId}`);
    return response.json();
  },

  async createPartido(partido) {
    const response = await fetch(`${API_URL}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido)
    });
    return response.json();
  },

  async updatePartido(id, partido) {
    const response = await fetch(`${API_URL}/partidos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido)
    });
    return response.json();
  },

  /**
   * Simulación
   */
  async simularFaseGrupos() {
    const response = await fetch(`${API_URL}/simular-fase-grupos`, {
      method: 'POST'
    });
    return response.json();
  },

  async getTablasposiciones() {
    const response = await fetch(`${API_URL}/tablas-posiciones`);
    return response.json();
  },

  async getClasificadosRonda32() {
    const response = await fetch(`${API_URL}/clasificados-ronda-32`);
    return response.json();
  },

  async resetSimulacion() {
    const response = await fetch(`${API_URL}/reset-simulacion`, {
      method: 'POST'
    });
    return response.json();
  }
};
