<template>
  <div class="space-y-6">
    <h1 class="text-4xl font-bold text-world-blue">✅ Clasificados a Ronda de 32</h1>

    <LoadingSpinner v-if="cargando" message="Cargando clasificados..." />

    <div v-else>
      <!-- Resumen -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div class="card bg-world-blue text-white">
          <p class="text-4xl font-bold">{{ desglose.primerosGrupos }}</p>
          <p class="text-lg mt-2">1.º de Grupos</p>
        </div>
        <div class="card bg-gray-400 text-white">
          <p class="text-4xl font-bold">{{ desglose.segundosGrupos }}</p>
          <p class="text-lg mt-2">2.º de Grupos</p>
        </div>
        <div class="card bg-amber-700 text-white">
          <p class="text-4xl font-bold">{{ desglose.mejoresTerceros }}</p>
          <p class="text-lg mt-2">Mejores 3.º</p>
        </div>
      </div>

      <!-- Tabla de clasificados -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-world-blue text-white">
                <th class="table-header text-left">Pos</th>
                <th class="table-header text-left">Equipo</th>
                <th class="table-header text-left">País</th>
                <th class="table-header text-center">Gr</th>
                <th class="table-header text-center">PJ</th>
                <th class="table-header text-center">PG</th>
                <th class="table-header text-center">PE</th>
                <th class="table-header text-center">PP</th>
                <th class="table-header text-center">GF</th>
                <th class="table-header text-center">GC</th>
                <th class="table-header text-center">DG</th>
                <th class="table-header text-center font-bold">Pts</th>
                <th class="table-header text-center">Clasificación</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(equipo, index) in clasificados"
                :key="index"
                :class="[
                  'hover:bg-gray-50',
                  equipo.clasificacion.includes('1.º') ? 'bg-yellow-50' : '',
                  equipo.clasificacion.includes('2.º') ? 'bg-gray-100' : '',
                  equipo.clasificacion.includes('3.º') ? 'bg-amber-50' : ''
                ]"
              >
                <td class="table-cell font-bold text-world-blue">{{ equipo.posicion }}</td>
                <td class="table-cell font-semibold">{{ equipo.equipoNombre }}</td>
                <td class="table-cell text-sm text-gray-600">{{ equipo.pais }}</td>
                <td class="table-cell text-center font-semibold">{{ equipo.grupo }}</td>
                <td class="table-cell text-center">{{ equipo.PJ }}</td>
                <td class="table-cell text-center text-world-green">{{ equipo.PG }}</td>
                <td class="table-cell text-center text-yellow-600">{{ equipo.PE }}</td>
                <td class="table-cell text-center text-world-red">{{ equipo.PP }}</td>
                <td class="table-cell text-center">{{ equipo.GF }}</td>
                <td class="table-cell text-center">{{ equipo.GC }}</td>
                <td class="table-cell text-center font-semibold">{{ equipo.DG }}</td>
                <td class="table-cell text-center font-bold text-lg">{{ equipo.Pts }}</td>
                <td class="table-cell text-center">
                  <span
                    v-if="equipo.clasificacion.includes('1.º')"
                    class="badge badge-gold"
                  >
                    1.º
                  </span>
                  <span
                    v-else-if="equipo.clasificacion.includes('2.º')"
                    class="badge badge-silver"
                  >
                    2.º
                  </span>
                  <span
                    v-else
                    class="badge badge-bronze"
                  >
                    3.º
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div v-if="!cargando && clasificados.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">Simula la fase de grupos primero para ver los clasificados</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { apiService } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const clasificados = ref([])
const desglose = ref({ primerosGrupos: 0, segundosGrupos: 0, mejoresTerceros: 0 })
const cargando = ref(true)

onMounted(async () => {
  try {
    const response = await apiService.getClasificadosRonda32()
    if (response.data) {
      clasificados.value = response.data
      desglose.value = response.desglose
    }
  } catch (error) {
    console.error('Error al cargar clasificados:', error)
  } finally {
    cargando.value = false
  }
})
</script>
