<template>
  <div class="space-y-6">
    <h1 class="text-4xl font-bold text-world-blue">🏆 Grupos</h1>

    <LoadingSpinner v-if="cargando" message="Cargando grupos..." />

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="grupo in grupos"
        :key="grupo.id"
        class="card"
      >
        <div class="mb-4">
          <h2 class="text-2xl font-bold text-world-gold">{{ grupo.nombre }}</h2>
        </div>

        <div class="space-y-2">
          <div
            v-for="(equipo, index) in grupo.equipos"
            :key="equipo.id"
            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <p class="font-semibold text-gray-800">{{ equipo.nombre }}</p>
              <p class="text-sm text-gray-500">{{ equipo.pais }}</p>
            </div>
            <span v-if="index === 0" class="badge badge-gold">1.º</span>
            <span v-else-if="index === 1" class="badge badge-silver">2.º</span>
            <span v-else-if="index === 2" class="badge badge-bronze">3.º</span>
            <span v-else class="badge bg-gray-300 text-black">4.º</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!cargando && grupos.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg">No hay grupos disponibles.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { apiService } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const grupos = ref([])
const cargando = ref(true)

onMounted(async () => {
  try {
    const response = await apiService.getGrupos()
    grupos.value = response.data || []
  } catch (error) {
    console.error('Error al cargar grupos:', error)
  } finally {
    cargando.value = false
  }
})
</script>
