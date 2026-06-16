<template>
  <div class="space-y-6">
    <h1 class="text-4xl font-bold text-world-blue">📊 Tablas de Posiciones</h1>

    <LoadingSpinner v-if="cargando" message="Cargando tablas..." />

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="(tabla, grupoId) in tablas"
        :key="grupoId"
        class="card"
      >
        <h2 class="text-2xl font-bold text-world-gold mb-4">{{ tabla.grupoPosicion }}</h2>

        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-world-blue text-white">
                <th class="table-header text-left">Pos</th>
                <th class="table-header text-left">Equipo</th>
                <th class="table-header text-center">PJ</th>
                <th class="table-header text-center">PG</th>
                <th class="table-header text-center">PE</th>
                <th class="table-header text-center">PP</th>
                <th class="table-header text-center">GF</th>
                <th class="table-header text-center">GC</th>
                <th class="table-header text-center">DG</th>
                <th class="table-header text-center font-bold">Pts</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="equipo in tabla.equipos"
                :key="equipo.equipoId"
                :class="[
                  'hover:bg-gray-50',
                  equipo.posicion === 1 ? 'bg-yellow-50' : '',
                  equipo.posicion === 2 ? 'bg-gray-50' : ''
                ]"
              >
                <td class="table-cell font-bold text-world-blue">{{ equipo.posicion }}</td>
                <td class="table-cell">
                  <div>
                    <p class="font-semibold">{{ equipo.equipoNombre }}</p>
                    <p class="text-xs text-gray-500">{{ equipo.pais }}</p>
                  </div>
                </td>
                <td class="table-cell text-center">{{ equipo.PJ }}</td>
                <td class="table-cell text-center text-world-green font-semibold">{{ equipo.PG }}</td>
                <td class="table-cell text-center text-yellow-600 font-semibold">{{ equipo.PE }}</td>
                <td class="table-cell text-center text-world-red font-semibold">{{ equipo.PP }}</td>
                <td class="table-cell text-center">{{ equipo.GF }}</td>
                <td class="table-cell text-center">{{ equipo.GC }}</td>
                <td class="table-cell text-center font-semibold">{{ equipo.DG }}</td>
                <td class="table-cell text-center font-bold text-world-blue text-lg">{{ equipo.Pts }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div v-if="!cargando && Object.keys(tablas).length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">Simula la fase de grupos primero para ver las tablas</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { apiService } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const tablas = ref({})
const cargando = ref(true)

onMounted(async () => {
  try {
    const response = await apiService.getTablasposiciones()
    if (response.data) {
      tablas.value = response.data
    }
  } catch (error) {
    console.error('Error al cargar tablas:', error)
  } finally {
    cargando.value = false
  }
})
</script>
